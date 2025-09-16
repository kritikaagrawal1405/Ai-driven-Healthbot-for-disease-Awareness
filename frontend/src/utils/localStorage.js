// Local Storage Utility for Health Tools
// This utility provides comprehensive local storage functionality for all health tools data

class HealthToolsStorage {
  constructor() {
    this.storagePrefix = 'healthtools_';
    this.keys = {
      BMI_RESULTS: 'bmi_results',
      CALORIE_TRACKING: 'calorie_tracking',
      MEDICINE_REMINDERS: 'medicine_reminders',
      HEALTH_METRICS: 'health_metrics',
      SYMPTOM_HISTORY: 'symptom_history',
      USER_PREFERENCES: 'user_preferences'
    };
  }

  // Generic storage methods
  setItem(key, data) {
    try {
      const storageKey = this.storagePrefix + key;
      const serializedData = JSON.stringify({
        data: data,
        timestamp: new Date().toISOString(),
        version: '1.0'
      });
      localStorage.setItem(storageKey, serializedData);
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  }

  getItem(key) {
    try {
      const storageKey = this.storagePrefix + key;
      const storedData = localStorage.getItem(storageKey);
      if (!storedData) return null;
      
      const parsed = JSON.parse(storedData);
      return parsed.data;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  removeItem(key) {
    try {
      const storageKey = this.storagePrefix + key;
      localStorage.removeItem(storageKey);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }

  clearAll() {
    try {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(this.storagePrefix)) {
          localStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }

  // BMI Calculator Storage
  saveBMIResult(bmiData) {
    const existingResults = this.getBMIResults() || [];
    const newResult = {
      id: Date.now(),
      ...bmiData,
      date: new Date().toISOString()
    };
    existingResults.unshift(newResult); // Add to beginning
    
    // Keep only last 50 results
    if (existingResults.length > 50) {
      existingResults.splice(50);
    }
    
    return this.setItem(this.keys.BMI_RESULTS, existingResults);
  }

  getBMIResults() {
    return this.getItem(this.keys.BMI_RESULTS) || [];
  }

  deleteBMIResult(id) {
    const results = this.getBMIResults();
    const filteredResults = results.filter(result => result.id !== id);
    return this.setItem(this.keys.BMI_RESULTS, filteredResults);
  }

  // Calorie Counter Storage
  saveCalorieEntry(calorieData) {
    const today = new Date().toDateString();
    const existingData = this.getCalorieTracking() || {};
    
    if (!existingData[today]) {
      existingData[today] = {
        items: [],
        totalCalories: 0,
        date: today
      };
    }
    
    const newItem = {
      id: Date.now(),
      ...calorieData,
      timestamp: new Date().toISOString()
    };
    
    existingData[today].items.push(newItem);
    existingData[today].totalCalories += calorieData.total_calories || 0;
    
    return this.setItem(this.keys.CALORIE_TRACKING, existingData);
  }

  getCalorieTracking(date = null) {
    const data = this.getItem(this.keys.CALORIE_TRACKING) || {};
    if (date) {
      return data[date] || { items: [], totalCalories: 0, date };
    }
    return data;
  }

  getTodayCalories() {
    const today = new Date().toDateString();
    return this.getCalorieTracking(today);
  }

  deleteCalorieEntry(itemId, date = null) {
    const targetDate = date || new Date().toDateString();
    const data = this.getCalorieTracking();
    
    if (data[targetDate]) {
      const itemToRemove = data[targetDate].items.find(item => item.id === itemId);
      if (itemToRemove) {
        data[targetDate].items = data[targetDate].items.filter(item => item.id !== itemId);
        data[targetDate].totalCalories -= itemToRemove.total_calories || 0;
        data[targetDate].totalCalories = Math.max(0, data[targetDate].totalCalories); // Ensure non-negative
      }
    }
    
    return this.setItem(this.keys.CALORIE_TRACKING, data);
  }

  // Medicine Reminders Storage
  saveMedicineReminder(reminderData) {
    const existingReminders = this.getMedicineReminders() || [];
    const newReminder = {
      id: Date.now(),
      ...reminderData,
      active: true,
      created_at: new Date().toISOString(),
      last_taken: null,
      missed_doses: 0,
      notifications_enabled: true,
      sound_enabled: true
    };
    
    existingReminders.push(newReminder);
    
    // Schedule notification for this reminder
    this.scheduleReminderNotifications(newReminder);
    
    return this.setItem(this.keys.MEDICINE_REMINDERS, existingReminders);
  }

  getMedicineReminders() {
    return this.getItem(this.keys.MEDICINE_REMINDERS) || [];
  }

  updateMedicineReminder(id, updates) {
    const reminders = this.getMedicineReminders();
    const index = reminders.findIndex(reminder => reminder.id === id);
    
    if (index !== -1) {
      reminders[index] = { ...reminders[index], ...updates };
      return this.setItem(this.keys.MEDICINE_REMINDERS, reminders);
    }
    return false;
  }

  deleteMedicineReminder(id) {
    // Clear any scheduled notifications
    this.clearReminderNotifications(id);
    
    const reminders = this.getMedicineReminders();
    const filteredReminders = reminders.filter(reminder => reminder.id !== id);
    return this.setItem(this.keys.MEDICINE_REMINDERS, filteredReminders);
  }

  markMedicineTaken(id) {
    return this.updateMedicineReminder(id, {
      last_taken: new Date().toISOString()
    });
  }

  // Notification Management
  requestNotificationPermission() {
    return new Promise((resolve) => {
      if (!('Notification' in window)) {
        console.log('This browser does not support notifications');
        resolve(false);
        return;
      }

      if (Notification.permission === 'granted') {
        resolve(true);
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then((permission) => {
          resolve(permission === 'granted');
        });
      } else {
        resolve(false);
      }
    });
  }

  async scheduleReminderNotifications(reminder) {
    if (!reminder.active || !reminder.notifications_enabled) return;

    const hasPermission = await this.requestNotificationPermission();
    if (!hasPermission) {
      console.log('Notification permission denied');
      return;
    }

    // Clear any existing intervals for this reminder
    this.clearReminderNotifications(reminder.id);

    // Calculate next notification time
    const now = new Date();
    const [hours, minutes] = reminder.time.split(':').map(Number);
    
    let nextNotification = new Date();
    nextNotification.setHours(hours, minutes, 0, 0);
    
    // If the time has passed today, schedule for tomorrow
    if (nextNotification <= now) {
      nextNotification.setDate(nextNotification.getDate() + 1);
    }

    const timeUntilNotification = nextNotification.getTime() - now.getTime();

    // Schedule the notification
    const timeoutId = setTimeout(() => {
      this.showMedicineNotification(reminder);
      
      // Schedule recurring notifications based on frequency
      this.scheduleRecurringNotifications(reminder);
    }, timeUntilNotification);

    // Store the timeout ID for later clearing
    this.storeNotificationTimeout(reminder.id, timeoutId);
  }

  scheduleRecurringNotifications(reminder) {
    if (!reminder.active || !reminder.notifications_enabled) return;

    let intervalMs;
    
    switch (reminder.frequency.toLowerCase()) {
      case 'once daily':
        intervalMs = 24 * 60 * 60 * 1000; // 24 hours
        break;
      case 'twice daily':
        intervalMs = 12 * 60 * 60 * 1000; // 12 hours
        break;
      case 'three times daily':
        intervalMs = 8 * 60 * 60 * 1000; // 8 hours
        break;
      case 'as needed':
        return; // No recurring for "as needed"
      default:
        intervalMs = 24 * 60 * 60 * 1000; // Default to daily
    }

    const intervalId = setInterval(() => {
      if (this.isReminderActive(reminder.id)) {
        this.showMedicineNotification(reminder);
      } else {
        clearInterval(intervalId);
      }
    }, intervalMs);

    this.storeNotificationInterval(reminder.id, intervalId);
  }

  showMedicineNotification(reminder) {
    try {
      // Create notification sound
      if (reminder.sound_enabled) {
        this.playNotificationSound();
      }

      // Show browser notification (without actions for compatibility)
      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          const notification = new Notification(`💊 Medicine Reminder`, {
            body: `Time to take ${reminder.medicine_name} (${reminder.dosage})`,
            icon: '/favicon.ico',
            badge: '/favicon.ico',
            tag: `medicine-${reminder.id}`,
            requireInteraction: true
          });

          // Handle notification clicks
          notification.onclick = () => {
            window.focus();
            this.markMedicineTaken(reminder.id);
            notification.close();
            this.stopNotificationSound();
          };

          // Auto-close after 30 seconds
          setTimeout(() => {
            try {
              notification.close();
            } catch (e) {
              // Notification might already be closed
            }
          }, 30000);
        } catch (notificationError) {
          console.log('Browser notification failed:', notificationError);
        }
      }

      // Always show in-app alert as primary interface
      this.showInAppAlert(reminder);
    } catch (error) {
      console.error('Error in showMedicineNotification:', error);
      // Fallback to simple alert
      alert(`💊 Medicine Reminder\n\nTime to take ${reminder.medicine_name} (${reminder.dosage})`);
    }
  }

  showInAppAlert(reminder) {
    // Create custom alert modal
    const alertDiv = document.createElement('div');
    alertDiv.className = 'medicine-alert-modal';
    alertDiv.innerHTML = `
      <div class="medicine-alert-content">
        <div class="medicine-alert-header">
          <h3>💊 Medicine Reminder</h3>
        </div>
        <div class="medicine-alert-body">
          <p><strong>Medicine:</strong> ${reminder.medicine_name}</p>
          <p><strong>Dosage:</strong> ${reminder.dosage}</p>
          <p><strong>Time:</strong> ${reminder.time}</p>
          <p><strong>Frequency:</strong> ${reminder.frequency}</p>
        </div>
        <div class="medicine-alert-actions">
          <button class="alert-btn alert-btn-primary" data-action="taken">✓ Mark as Taken</button>
          <button class="alert-btn alert-btn-secondary" data-action="snooze">⏰ Snooze 10 min</button>
          <button class="alert-btn alert-btn-danger" data-action="dismiss">✕ Dismiss</button>
        </div>
      </div>
    `;

    // Add event listeners for buttons
    const handleAction = (event) => {
      const action = event.target.getAttribute('data-action');
      
      switch (action) {
        case 'taken':
          this.markMedicineTaken(reminder.id);
          break;
        case 'snooze':
          this.snoozeReminder(reminder.id);
          break;
        case 'dismiss':
          // Just dismiss, no action needed
          break;
      }
      
      // Remove the alert and stop sound
      alertDiv.remove();
      this.stopNotificationSound();
    };
    
    // Add click listeners to all buttons
    alertDiv.addEventListener('click', (event) => {
      if (event.target.classList.contains('alert-btn')) {
        handleAction(event);
      }
    });

    // Add styles if not already added
    if (!document.getElementById('medicine-alert-styles')) {
      const styles = document.createElement('style');
      styles.id = 'medicine-alert-styles';
      styles.textContent = `
        .medicine-alert-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 10000;
          animation: fadeIn 0.3s ease;
        }
        .medicine-alert-content {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          max-width: 400px;
          width: 90%;
          overflow: hidden;
          animation: slideIn 0.3s ease;
        }
        .medicine-alert-header {
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          color: white;
          padding: 20px;
          text-align: center;
        }
        .medicine-alert-header h3 {
          margin: 0;
          font-size: 1.4rem;
          text-shadow: 0 1px 2px rgba(0,0,0,0.1);
        }
        .medicine-alert-body {
          padding: 20px;
          background: #f8f9fa;
        }
        .medicine-alert-body p {
          margin: 8px 0;
          color: #333;
        }
        .medicine-alert-actions {
          padding: 15px 20px 20px;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          background: white;
        }
        .alert-btn {
          flex: 1;
          padding: 12px 15px;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 100px;
          font-size: 0.9rem;
        }
        .alert-btn-primary {
          background: #28a745;
          color: white;
        }
        .alert-btn-primary:hover {
          background: #218838;
          transform: translateY(-1px);
        }
        .alert-btn-secondary {
          background: #ffc107;
          color: #212529;
        }
        .alert-btn-secondary:hover {
          background: #e0a800;
          transform: translateY(-1px);
        }
        .alert-btn-danger {
          background: #dc3545;
          color: white;
        }
        .alert-btn-danger:hover {
          background: #c82333;
          transform: translateY(-1px);
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateY(-50px) scale(0.9); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
      `;
      document.head.appendChild(styles);
    }

    document.body.appendChild(alertDiv);

    // Auto-dismiss after 60 seconds
    setTimeout(() => {
      if (document.body.contains(alertDiv)) {
        alertDiv.remove();
        this.stopNotificationSound();
      }
    }, 60000);
  }

  playNotificationSound(loop = true) {
    // Stop any existing sound
    this.stopNotificationSound();

    // Create audio context for better browser support
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create a simple beep sound
      const playBeep = () => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
      };
      
      // Play initial beep
      playBeep();
      
      // Store reference for stopping
      this.currentAudioContext = audioContext;
      
      if (loop) {
        this.notificationSoundInterval = setInterval(() => {
          try {
            playBeep();
          } catch (error) {
            console.log('Audio playback error:', error);
            this.stopNotificationSound();
          }
        }, 3000); // Beep every 3 seconds
      }
    } catch (error) {
      console.log('Audio context not supported, using fallback');
      // Fallback notification
      if (loop) {
        this.notificationSoundInterval = setInterval(() => {
          console.log('🔔 Medicine reminder beep!');
        }, 3000);
      }
    }
  }

  stopNotificationSound() {
    if (this.notificationSoundInterval) {
      clearInterval(this.notificationSoundInterval);
      this.notificationSoundInterval = null;
    }
    if (this.currentAudioContext) {
      try {
        this.currentAudioContext.close();
      } catch (error) {
        console.log('Error closing audio context:', error);
      }
      this.currentAudioContext = null;
    }
  }

  snoozeReminder(id, minutes = 10) {
    const reminder = this.getMedicineReminders().find(r => r.id === id);
    if (!reminder) return;

    // Schedule notification after snooze period
    setTimeout(() => {
      if (this.isReminderActive(id)) {
        this.showMedicineNotification(reminder);
      }
    }, minutes * 60 * 1000);
  }

  isReminderActive(id) {
    const reminder = this.getMedicineReminders().find(r => r.id === id);
    return reminder && reminder.active;
  }

  storeNotificationTimeout(reminderId, timeoutId) {
    const timeouts = JSON.parse(localStorage.getItem('reminder_timeouts') || '{}');
    timeouts[reminderId] = timeoutId;
    localStorage.setItem('reminder_timeouts', JSON.stringify(timeouts));
  }

  storeNotificationInterval(reminderId, intervalId) {
    const intervals = JSON.parse(localStorage.getItem('reminder_intervals') || '{}');
    intervals[reminderId] = intervalId;
    localStorage.setItem('reminder_intervals', JSON.stringify(intervals));
  }

  clearReminderNotifications(reminderId) {
    // Clear timeouts
    const timeouts = JSON.parse(localStorage.getItem('reminder_timeouts') || '{}');
    if (timeouts[reminderId]) {
      clearTimeout(timeouts[reminderId]);
      delete timeouts[reminderId];
      localStorage.setItem('reminder_timeouts', JSON.stringify(timeouts));
    }

    // Clear intervals
    const intervals = JSON.parse(localStorage.getItem('reminder_intervals') || '{}');
    if (intervals[reminderId]) {
      clearInterval(intervals[reminderId]);
      delete intervals[reminderId];
      localStorage.setItem('reminder_intervals', JSON.stringify(intervals));
    }
  }

  // Initialize notifications for existing reminders
  initializeNotifications() {
    const reminders = this.getMedicineReminders();
    reminders.forEach(reminder => {
      if (reminder.active && reminder.notifications_enabled !== false) {
        this.scheduleReminderNotifications(reminder);
      }
    });
  }

  // Health Metrics Storage
  saveHealthMetric(metricData) {
    const existingMetrics = this.getHealthMetrics() || [];
    const newMetric = {
      id: Date.now(),
      ...metricData,
      timestamp: new Date().toISOString()
    };
    
    existingMetrics.unshift(newMetric); // Add to beginning
    
    // Keep only last 200 entries
    if (existingMetrics.length > 200) {
      existingMetrics.splice(200);
    }
    
    return this.setItem(this.keys.HEALTH_METRICS, existingMetrics);
  }

  getHealthMetrics(metricType = null) {
    const metrics = this.getItem(this.keys.HEALTH_METRICS) || [];
    if (metricType) {
      return metrics.filter(metric => metric.metric_type === metricType);
    }
    return metrics;
  }

  deleteHealthMetric(id) {
    const metrics = this.getHealthMetrics();
    const filteredMetrics = metrics.filter(metric => metric.id !== id);
    return this.setItem(this.keys.HEALTH_METRICS, filteredMetrics);
  }

  // Symptom History Storage
  saveSymptomCheck(symptomData) {
    const existingHistory = this.getSymptomHistory() || [];
    const newEntry = {
      id: Date.now(),
      ...symptomData,
      timestamp: new Date().toISOString()
    };
    
    existingHistory.unshift(newEntry); // Add to beginning
    
    // Keep only last 100 symptom checks
    if (existingHistory.length > 100) {
      existingHistory.splice(100);
    }
    
    return this.setItem(this.keys.SYMPTOM_HISTORY, existingHistory);
  }

  getSymptomHistory() {
    return this.getItem(this.keys.SYMPTOM_HISTORY) || [];
  }

  deleteSymptomEntry(id) {
    const history = this.getSymptomHistory();
    const filteredHistory = history.filter(entry => entry.id !== id);
    return this.setItem(this.keys.SYMPTOM_HISTORY, filteredHistory);
  }

  // User Preferences Storage
  saveUserPreferences(preferences) {
    const existingPrefs = this.getUserPreferences() || {};
    const updatedPrefs = { ...existingPrefs, ...preferences };
    return this.setItem(this.keys.USER_PREFERENCES, updatedPrefs);
  }

  getUserPreferences() {
    return this.getItem(this.keys.USER_PREFERENCES) || {
      defaultCalorieGoal: 2000,
      preferredUnits: 'metric',
      reminderNotifications: true,
      dataRetentionDays: 90
    };
  }

  // Data Export/Import functionality
  exportAllData() {
    const allData = {};
    Object.values(this.keys).forEach(key => {
      allData[key] = this.getItem(key);
    });
    
    return {
      exportDate: new Date().toISOString(),
      version: '1.0',
      data: allData
    };
  }

  importData(exportedData) {
    try {
      if (!exportedData.data) {
        throw new Error('Invalid export format');
      }
      
      Object.entries(exportedData.data).forEach(([key, value]) => {
        if (Object.values(this.keys).includes(key)) {
          this.setItem(key, value);
        }
      });
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }

  // Data Statistics
  getDataStatistics() {
    const stats = {
      bmiRecords: this.getBMIResults().length,
      calorieTrackingDays: Object.keys(this.getCalorieTracking()).length,
      activeReminders: this.getMedicineReminders().filter(r => r.active).length,
      healthMetrics: this.getHealthMetrics().length,
      symptomChecks: this.getSymptomHistory().length,
      totalStorageSize: this.getStorageSize()
    };
    
    return stats;
  }

  getStorageSize() {
    try {
      let totalSize = 0;
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(this.storagePrefix)) {
          totalSize += localStorage.getItem(key).length;
        }
      });
      return totalSize;
    } catch (error) {
      return 0;
    }
  }

  // Data cleanup methods
  cleanupOldData(retentionDays = 90) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
    
    // Clean BMI results
    const bmiResults = this.getBMIResults().filter(
      result => new Date(result.date) > cutoffDate
    );
    this.setItem(this.keys.BMI_RESULTS, bmiResults);
    
    // Clean calorie tracking
    const calorieData = this.getCalorieTracking();
    Object.keys(calorieData).forEach(date => {
      if (new Date(date) < cutoffDate) {
        delete calorieData[date];
      }
    });
    this.setItem(this.keys.CALORIE_TRACKING, calorieData);
    
    // Clean health metrics
    const healthMetrics = this.getHealthMetrics().filter(
      metric => new Date(metric.timestamp) > cutoffDate
    );
    this.setItem(this.keys.HEALTH_METRICS, healthMetrics);
    
    // Clean symptom history
    const symptomHistory = this.getSymptomHistory().filter(
      entry => new Date(entry.timestamp) > cutoffDate
    );
    this.setItem(this.keys.SYMPTOM_HISTORY, symptomHistory);
    
    return true;
  }
}

// Create and export singleton instance
const healthStorage = new HealthToolsStorage();

export default healthStorage;

// Helper functions for easy imports
export const {
  saveBMIResult,
  getBMIResults,
  deleteBMIResult,
  saveCalorieEntry,
  getCalorieTracking,
  getTodayCalories,
  deleteCalorieEntry,
  saveMedicineReminder,
  getMedicineReminders,
  updateMedicineReminder,
  deleteMedicineReminder,
  markMedicineTaken,
  saveHealthMetric,
  getHealthMetrics,
  deleteHealthMetric,
  saveSymptomCheck,
  getSymptomHistory,
  deleteSymptomEntry,
  saveUserPreferences,
  getUserPreferences,
  exportAllData,
  importData,
  getDataStatistics,
  cleanupOldData,
  requestNotificationPermission,
  scheduleReminderNotifications,
  showMedicineNotification,
  playNotificationSound,
  stopNotificationSound,
  snoozeReminder,
  initializeNotifications
} = healthStorage;