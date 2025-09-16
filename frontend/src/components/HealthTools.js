import React, { useState, useEffect } from "react";
import "./HealthTools.css";
import healthStorage from "../utils/localStorage";

const HealthTools = () => {
  const [activeTool, setActiveTool] = useState(null);
  const [notificationPermission, setNotificationPermission] = useState(Notification?.permission || 'default');
  const [showNotificationBanner, setShowNotificationBanner] = useState(false);

  // Initialize notifications when component mounts
  useEffect(() => {
    // Check notification permission status
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
      setShowNotificationBanner(Notification.permission === 'default');
    }

    // Request notification permission and initialize existing reminders
    healthStorage.requestNotificationPermission().then((granted) => {
      if (granted) {
        console.log('Notification permission granted');
        healthStorage.initializeNotifications();
        setNotificationPermission('granted');
        setShowNotificationBanner(false);
      } else {
        console.log('Notification permission denied');
        setNotificationPermission('denied');
        setShowNotificationBanner(false);
      }
    });
  }, []);

  const requestNotificationPermission = async () => {
    const granted = await healthStorage.requestNotificationPermission();
    if (granted) {
      setNotificationPermission('granted');
      setShowNotificationBanner(false);
      healthStorage.initializeNotifications();
    } else {
      setNotificationPermission('denied');
      setShowNotificationBanner(false);
    }
  };

  const testNotification = () => {
    try {
      const testReminder = {
        id: 'test',
        medicine_name: 'Test Medicine',
        dosage: '1 tablet',
        frequency: 'Test',
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        sound_enabled: true
      };
      healthStorage.showMedicineNotification(testReminder);
    } catch (error) {
      console.error('Error showing test notification:', error);
      // Show a simple alert as fallback
      alert('Test notification - this would be your medicine reminder!\n\nMedicine: Test Medicine\nDosage: 1 tablet\nTime: ' + new Date().toLocaleTimeString());
    }
  };

  const healthTools = [
    {
      id: "symptom-checker",
      title: "Symptom Checker",
      description: "Get instant analysis of your symptoms and potential conditions",
      icon: "🩺",
      color: "#4facfe",
      features: ["AI-powered analysis", "Condition suggestions", "Severity assessment", "Next steps guidance"]
    },
    {
      id: "bmi-calculator",
      title: "BMI Calculator",
      description: "Calculate your Body Mass Index and get health recommendations",
      icon: "⚖️",
      color: "#9b59b6",
      features: ["Accurate BMI calculation", "Health category", "Weight recommendations", "Health tips"]
    },
    {
      id: "calorie-counter",
      title: "Calorie Counter",
      description: "Track your daily calorie intake and nutritional information",
      icon: "🍎",
      color: "#e74c3c",
      features: ["Food database", "Nutritional analysis", "Daily tracking", "Goal setting"]
    },
    {
      id: "medication-reminder",
      title: "Medication Reminder",
      description: "Set reminders for your medications and track adherence",
      icon: "💊",
      color: "#f39c12",
      features: ["Custom reminders", "Dosage tracking", "Missed dose alerts", "Progress reports"]
    },
    {
      id: "health-tracker",
      title: "Health Tracker",
      description: "Monitor your vital signs and health metrics over time",
      icon: "📊",
      color: "#27ae60",
      features: ["Vital signs tracking", "Trend analysis", "Health reports", "Goal monitoring"]
    },
    {
      id: "emergency-info",
      title: "Emergency Info",
      description: "Quick access to emergency contacts and first aid information",
      icon: "🚨",
      color: "#e74c3c",
      features: ["Emergency contacts", "First aid guides", "Location services", "Quick dial"]
    }
  ];

  const handleToolClick = (toolId) => {
    setActiveTool(activeTool === toolId ? null : toolId);
  };

  const renderToolContent = (tool) => {
    switch (tool.id) {
      case "symptom-checker":
        return <SymptomCheckerContent />;
      case "bmi-calculator":
        return <BMICalculatorContent />;
      case "calorie-counter":
        return <CalorieCounterContent />;
      case "medication-reminder":
        return <MedicationReminderContent />;
      case "health-tracker":
        return <HealthTrackerContent />;
      case "emergency-info":
        return <EmergencyInfoContent />;
      default:
        return null;
    }
  };

  return (
    <section className="health-tools section">
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-title">Health Tools</h1>
            <p className="page-subtitle">
              Comprehensive health tools to help you monitor, track, and improve your wellbeing
            </p>
            
          </div>
        </div>
      </div>
      
      <div className="container">
        {showNotificationBanner && (
          <div className="notification-banner">
            <div className="notification-banner-content">
              <span>🔔</span>
              <span>Enable notifications to receive medicine reminders with sound alerts</span>
            </div>
            <div>
              <button onClick={requestNotificationPermission}>
                Enable Notifications
              </button>
              <button 
                onClick={() => setShowNotificationBanner(false)}
                style={{ marginLeft: '8px', background: 'transparent' }}
              >
                ✕
              </button>
            </div>
          </div>
        )}
        
        {notificationPermission === 'granted' && (
          <div className="notification-test" style={{ marginBottom: '20px', textAlign: 'center' }}>
            <button 
              className="btn btn-secondary"
              onClick={testNotification}
              style={{ fontSize: '0.85rem', padding: '8px 16px' }}
            >
              🔔 Test Notification & Sound
            </button>
          </div>
        )}
        
        <div className="section-header">
          <h2 className="section-title">Available Tools</h2>
          <p className="section-subtitle">
            Choose from our collection of professional health assessment tools
          </p>
        </div>

        <div className="tools-grid">
          {healthTools.map((tool) => (
            <div key={tool.id} className="tool-card">
              <div 
                className="tool-header"
                onClick={() => handleToolClick(tool.id)}
              >
                <div 
                  className="tool-icon"
                  style={{ backgroundColor: tool.color }}
                >
                  {tool.icon}
                </div>
                <div className="tool-info">
                  <h3 className="tool-title">{tool.title}</h3>
                  <p className="tool-description">{tool.description}</p>
                </div>
                <div className={`tool-arrow ${activeTool === tool.id ? "active" : ""}`}>
                  ▼
                </div>
              </div>
              
              {activeTool === tool.id && (
                <div className="tool-content">
                  <div className="tool-features">
                    {tool.features.map((feature, index) => (
                      <div key={index} className="feature-tag">
                        ✓ {feature}
                      </div>
                    ))}
                  </div>
                  {renderToolContent(tool)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Tool Content Components
const SymptomCheckerContent = () => {
  const [symptoms, setSymptoms] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [symptomHistory, setSymptomHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load symptom history on component mount
  useEffect(() => {
    const history = healthStorage.getSymptomHistory();
    setSymptomHistory(history);
  }, []);

  const handleCheck = async () => {
    if (!symptoms.trim()) return;
    
    setLoading(true);
    
    try {
      // Try to get results from API or use local analysis
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: `Analyze these symptoms: ${symptoms}. Provide possible conditions, severity assessment, and recommendations.`,
          category: 'symptoms'
        })
      });
      
      const data = await response.json();
      
      const analysisResults = {
        symptoms: symptoms,
        possibleConditions: ["Common Cold", "Allergies", "Viral Infection"],
        severity: "Low to Moderate",
        recommendations: [
          "Monitor symptoms for 24-48 hours",
          "Stay hydrated and get adequate rest",
          "Consider over-the-counter remedies if appropriate",
          "Consult a healthcare provider if symptoms worsen or persist"
        ],
        aiResponse: data.reply || "Analysis completed using local assessment"
      };
      
      setResults(analysisResults);
      
      // Save to symptom history
      healthStorage.saveSymptomCheck({
        symptoms: symptoms,
        results: analysisResults
      });
      
      setSymptomHistory(healthStorage.getSymptomHistory());
      
    } catch (error) {
      // Fallback to local analysis
      const localResults = {
        symptoms: symptoms,
        possibleConditions: ["Various conditions possible", "Requires professional assessment"],
        severity: "Assessment needed",
        recommendations: [
          "Document all symptoms and their duration",
          "Monitor for changes or worsening",
          "Consult with a healthcare professional for proper diagnosis",
          "Seek immediate care if symptoms are severe"
        ],
        aiResponse: "Local symptom analysis - please consult a healthcare provider for accurate diagnosis"
      };
      
      setResults(localResults);
      
      // Save to symptom history
      healthStorage.saveSymptomCheck({
        symptoms: symptoms,
        results: localResults
      });
      
      setSymptomHistory(healthStorage.getSymptomHistory());
    } finally {
      setLoading(false);
    }
  };

  const deleteSymptomEntry = (id) => {
    healthStorage.deleteSymptomEntry(id);
    setSymptomHistory(healthStorage.getSymptomHistory());
  };

  return (
    <div className="tool-form">
      <div className="form-group">
        <label>Describe your symptoms:</label>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g., headache, fever, cough, fatigue..."
          rows="4"
        />
      </div>
      <button 
        className="btn btn-primary"
        onClick={handleCheck}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Check Symptoms"}
      </button>
      
      {results && (
        <div className="results">
          <h4>Symptom Analysis Results:</h4>
          <div className="result-item">
            <strong>Analyzed Symptoms:</strong>
            <p>{results.symptoms}</p>
          </div>
          <div className="result-item">
            <strong>Possible Conditions:</strong>
            <ul>
              {results.possibleConditions.map((condition, index) => (
                <li key={index}>{condition}</li>
              ))}
            </ul>
          </div>
          <div className="result-item">
            <strong>Severity Assessment:</strong>
            <span className={`health-status ${results.severity.toLowerCase().replace(/\s+/g, '-')}`}>
              {results.severity}
            </span>
          </div>
          <div className="result-item">
            <strong>Recommendations:</strong>
            <ul>
              {results.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>
          {results.aiResponse && (
            <div className="result-item">
              <strong>AI Analysis:</strong>
              <p className="ai-response">{results.aiResponse}</p>
            </div>
          )}
          <div className="disclaimer">
            <strong>⚠️ Important:</strong> This is for informational purposes only. 
            Please consult a healthcare professional for proper medical diagnosis and treatment.
          </div>
        </div>
      )}
      
      {symptomHistory.length > 0 && (
        <div className="symptom-history-section">
          <button 
            className="btn btn-secondary"
            onClick={() => setShowHistory(!showHistory)}
          >
            {showHistory ? 'Hide' : 'Show'} Symptom History ({symptomHistory.length} entries)
          </button>
          
          {showHistory && (
            <div className="symptom-history">
              <h4>Previous Symptom Checks</h4>
              {symptomHistory.slice(0, 5).map(entry => (
                <div key={entry.id} className="history-item">
                  <div className="history-details">
                    <strong>Symptoms:</strong> {entry.symptoms}
                    <br />
                    <small>
                      Checked on: {new Date(entry.timestamp).toLocaleString()}
                    </small>
                  </div>
                  <button 
                    className="btn-remove"
                    onClick={() => deleteSymptomEntry(entry.id)}
                    title="Delete entry"
                  >
                    ×
                  </button>
                </div>
              ))}
              {symptomHistory.length > 5 && (
                <small className="history-note">
                  Showing latest 5 entries. Total: {symptomHistory.length}
                </small>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const BMICalculatorContent = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmiResult, setBmiResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bmiHistory, setBmiHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load BMI history on component mount
  useEffect(() => {
    const history = healthStorage.getBMIResults();
    setBmiHistory(history);
  }, []);

  const calculateBMI = async () => {
    if (!height || !weight) return;
    
    setLoading(true);
    setError("");
    
    try {
      // Try API first
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/tools/bmi`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          height: parseFloat(height),
          weight: parseFloat(weight)
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
      } else {
        setBmiResult(data);
        // Save to local storage
        const bmiData = {
          ...data,
          height: parseFloat(height),
          weight: parseFloat(weight)
        };
        healthStorage.saveBMIResult(bmiData);
        // Refresh history
        setBmiHistory(healthStorage.getBMIResults());
      }
    } catch (err) {
      // Fallback to local calculation if API fails
      try {
        const heightM = parseFloat(height) / 100;
        const weightKg = parseFloat(weight);
        const bmi = weightKg / (heightM * heightM);
        
        let category, color, recommendations;
        
        if (bmi < 18.5) {
          category = "Underweight";
          color = "low";
          recommendations = [
            "Consider consulting a nutritionist for healthy weight gain",
            "Focus on nutrient-dense foods",
            "Include strength training in your exercise routine"
          ];
        } else if (bmi < 25) {
          category = "Normal weight";
          color = "low";
          recommendations = [
            "Maintain your current healthy lifestyle",
            "Continue with balanced diet and regular exercise",
            "Monitor your weight regularly"
          ];
        } else if (bmi < 30) {
          category = "Overweight";
          color = "medium";
          recommendations = [
            "Consider a moderate calorie deficit",
            "Increase physical activity",
            "Focus on whole foods and portion control"
          ];
        } else {
          category = "Obese";
          color = "high";
          recommendations = [
            "Consult a healthcare provider for a weight management plan",
            "Consider working with a nutritionist",
            "Start with low-impact exercises"
          ];
        }
        
        const localResult = {
          bmi: Math.round(bmi * 10) / 10,
          category,
          color,
          recommendations,
          height: parseFloat(height),
          weight: parseFloat(weight)
        };
        
        setBmiResult(localResult);
        healthStorage.saveBMIResult(localResult);
        setBmiHistory(healthStorage.getBMIResults());
        
      } catch (calcError) {
        setError("Failed to calculate BMI. Please check your inputs.");
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteBMIRecord = (id) => {
    healthStorage.deleteBMIResult(id);
    setBmiHistory(healthStorage.getBMIResults());
  };

  return (
    <div className="tool-form">
      <div className="form-row">
        <div className="form-group">
          <label>Height (cm):</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="170"
          />
        </div>
        <div className="form-group">
          <label>Weight (kg):</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="70"
          />
        </div>
      </div>
      <button 
        className="btn btn-primary"
        onClick={calculateBMI}
        disabled={!height || !weight || loading}
      >
        {loading ? "Calculating..." : "Calculate BMI"}
      </button>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      {bmiResult && (
        <div className="results">
          <div className="bmi-result">
            <h4>Your BMI: {bmiResult.bmi}</h4>
            <span className={`health-status ${bmiResult.color}`}>
              {bmiResult.category}
            </span>
          </div>
          <div className="recommendations">
            <h5>Recommendations:</h5>
            <ul>
              {bmiResult.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      
      {bmiHistory.length > 0 && (
        <div className="bmi-history-section">
          <button 
            className="btn btn-secondary"
            onClick={() => setShowHistory(!showHistory)}
          >
            {showHistory ? 'Hide' : 'Show'} BMI History ({bmiHistory.length} records)
          </button>
          
          {showHistory && (
            <div className="bmi-history">
              <h4>BMI History</h4>
              {bmiHistory.slice(0, 10).map(record => (
                <div key={record.id} className="history-item">
                  <div className="history-details">
                    <strong>BMI: {record.bmi}</strong> - {record.category}
                    <br />
                    <small>
                      Height: {record.height}cm, Weight: {record.weight}kg
                      <br />
                      {new Date(record.date).toLocaleDateString()}
                    </small>
                  </div>
                  <button 
                    className="btn-remove"
                    onClick={() => deleteBMIRecord(record.id)}
                    title="Delete record"
                  >
                    ×
                  </button>
                </div>
              ))}
              {bmiHistory.length > 10 && (
                <small className="history-note">
                  Showing latest 10 records. Total: {bmiHistory.length}
                </small>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const CalorieCounterContent = () => {
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [foodItems, setFoodItems] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dailyGoal, setDailyGoal] = useState(2000);

  // Load today's calorie data on component mount
  useEffect(() => {
    const todayData = healthStorage.getTodayCalories();
    setFoodItems(todayData.items || []);
    setTotalCalories(todayData.totalCalories || 0);
    
    const userPrefs = healthStorage.getUserPreferences();
    setDailyGoal(userPrefs.defaultCalorieGoal || 2000);
  }, []);

  const addFoodItem = async () => {
    if (!food.trim()) return;
    
    setLoading(true);
    setError("");
    
    try {
      // Try API first
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/tools/calorie-counter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          food: food.trim(),
          quantity: parseFloat(quantity)
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
      } else {
        const newItem = {
          ...data,
          id: Date.now()
        };
        
        // Save to local storage
        healthStorage.saveCalorieEntry(newItem);
        
        // Update UI
        setFoodItems(prev => [...prev, newItem]);
        setTotalCalories(prev => prev + data.total_calories);
        setFood("");
        setQuantity(1);
      }
    } catch (err) {
      // Fallback to local food database if API fails
      const localFoodDatabase = {
        "apple": 52, "banana": 89, "orange": 47, "grapes": 62,
        "chicken breast": 165, "salmon": 208, "beef": 250,
        "rice": 130, "pasta": 131, "bread": 265,
        "milk": 42, "cheese": 113, "yogurt": 59,
        "eggs": 155, "nuts": 607, "avocado": 160,
        "oatmeal": 68, "potato": 77, "broccoli": 25,
        "spinach": 23, "tomato": 18, "cucumber": 16,
        "carrot": 41, "onion": 40, "garlic": 149
      };
      
      const foodKey = Object.keys(localFoodDatabase).find(key => 
        food.toLowerCase().includes(key) || key.includes(food.toLowerCase())
      );
      
      if (foodKey) {
        const caloriesPer100g = localFoodDatabase[foodKey];
        const totalCaloriesForItem = (caloriesPer100g * quantity);
        
        const localItem = {
          id: Date.now(),
          food: foodKey.charAt(0).toUpperCase() + foodKey.slice(1),
          quantity: quantity,
          calories_per_100g: caloriesPer100g,
          total_calories: Math.round(totalCaloriesForItem * 10) / 10
        };
        
        // Save to local storage
        healthStorage.saveCalorieEntry(localItem);
        
        // Update UI
        setFoodItems(prev => [...prev, localItem]);
        setTotalCalories(prev => prev + localItem.total_calories);
        setFood("");
        setQuantity(1);
      } else {
        setError(`Food '${food}' not found in database. Try: apple, banana, chicken breast, rice, etc.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const removeFoodItem = (id) => {
    const item = foodItems.find(item => item.id === id);
    if (item) {
      // Remove from local storage
      healthStorage.deleteCalorieEntry(id);
      
      // Update UI
      setFoodItems(prev => prev.filter(item => item.id !== id));
      setTotalCalories(prev => prev - item.total_calories);
    }
  };

  const updateDailyGoal = (newGoal) => {
    setDailyGoal(newGoal);
    healthStorage.saveUserPreferences({ defaultCalorieGoal: newGoal });
  };

  return (
    <div className="tool-form">
      <div className="form-row">
        <div className="form-group">
          <label>Add food item:</label>
          <input
            type="text"
            value={food}
            onChange={(e) => setFood(e.target.value)}
            placeholder="e.g., Apple, Chicken breast, Rice..."
          />
        </div>
        <div className="form-group">
          <label>Quantity (100g):</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="0.1"
            step="0.1"
          />
        </div>
      </div>
      <button 
        className="btn btn-primary"
        onClick={addFoodItem}
        disabled={!food.trim() || loading}
      >
        {loading ? "Adding..." : "Add Food"}
      </button>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      {foodItems.length > 0 && (
        <div className="food-items">
          <h4>Today's Food Items</h4>
          {foodItems.map(item => (
            <div key={item.id} className="food-item">
              <span>{item.food} ({item.quantity * 100}g) - {item.total_calories} cal</span>
              <button 
                className="btn-remove"
                onClick={() => removeFoodItem(item.id)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      
      <div className="calorie-summary">
        <div className="goal-setting">
          <label>Daily Calorie Goal:</label>
          <input 
            type="number" 
            value={dailyGoal} 
            onChange={(e) => updateDailyGoal(parseInt(e.target.value) || 2000)}
            min="1000" 
            max="5000"
            step="50"
          />
        </div>
        <h4>Today's Intake</h4>
        <div className="calorie-bar">
          <div 
            className="calorie-progress" 
            style={{width: `${Math.min((totalCalories / dailyGoal) * 100, 100)}%`}}
          ></div>
        </div>
        <p>{totalCalories.toFixed(1)} / {dailyGoal} calories</p>
        <p className="calorie-status">
          {totalCalories < dailyGoal * 0.8 ? "Keep eating!" : 
           totalCalories < dailyGoal * 1.2 ? "Good balance!" : 
           "Consider reducing intake"}
        </p>
        <small className="calorie-note">
          Data is automatically saved and persists between sessions
        </small>
      </div>
    </div>
  );
};

const MedicationReminderContent = () => {
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("Once daily");
  const [time, setTime] = useState("");
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Load existing reminders on component mount
  useEffect(() => {
    const existingReminders = healthStorage.getMedicineReminders();
    setReminders(existingReminders);
  }, []);

  const addReminder = async () => {
    if (!medicineName || !dosage || !time) {
      setError("Please fill in all required fields");
      return;
    }
    
    setLoading(true);
    setError("");
    setSuccess("");
    
    try {
      // Try API first
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/tools/medicine-reminder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          medicine_name: medicineName,
          dosage: dosage,
          frequency: frequency,
          time: time
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
      } else {
        // Save to local storage
        const reminderData = {
          medicine_name: medicineName,
          dosage: dosage,
          frequency: frequency,
          time: time,
          notifications_enabled: notificationsEnabled,
          sound_enabled: soundEnabled
        };
        
        healthStorage.saveMedicineReminder(reminderData);
        setReminders(healthStorage.getMedicineReminders());
        setSuccess("Reminder added successfully!");
        setMedicineName("");
        setDosage("");
        setTime("");
      }
    } catch (err) {
      // Fallback to local storage only
      const reminderData = {
        medicine_name: medicineName,
        dosage: dosage,
        frequency: frequency,
        time: time,
        notifications_enabled: notificationsEnabled,
        sound_enabled: soundEnabled
      };
      
      healthStorage.saveMedicineReminder(reminderData);
      setReminders(healthStorage.getMedicineReminders());
      setSuccess("Reminder saved locally!");
      setMedicineName("");
      setDosage("");
      setTime("");
    } finally {
      setLoading(false);
    }
  };

  const deleteReminder = (id) => {
    healthStorage.deleteMedicineReminder(id);
    setReminders(healthStorage.getMedicineReminders());
  };

  const markAsTaken = (id) => {
    healthStorage.markMedicineTaken(id);
    setReminders(healthStorage.getMedicineReminders());
    setSuccess("Marked as taken!");
    setTimeout(() => setSuccess(""), 2000);
  };

  const toggleReminderActive = (id, active) => {
    healthStorage.updateMedicineReminder(id, { active: !active });
    setReminders(healthStorage.getMedicineReminders());
  };

  return (
    <div className="tool-form">
      <div className="form-group">
        <label>Medication name:</label>
        <input 
          type="text" 
          value={medicineName}
          onChange={(e) => setMedicineName(e.target.value)}
          placeholder="e.g., Aspirin, Metformin..." 
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Dosage:</label>
          <input 
            type="text" 
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            placeholder="e.g., 100mg" 
          />
        </div>
        <div className="form-group">
          <label>Frequency:</label>
          <select 
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option>Once daily</option>
            <option>Twice daily</option>
            <option>Three times daily</option>
            <option>As needed</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Time:</label>
        <input 
          type="time" 
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>
      
      <div className="notification-settings">
        <h5>Notification Settings</h5>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
            />
            Enable popup notifications
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              disabled={!notificationsEnabled}
            />
            Enable notification sound
          </label>
        </div>
        <small className="notification-note">
          Notifications will appear at the scheduled time with optional sound alerts.
        </small>
      </div>
      <button 
        className="btn btn-primary"
        onClick={addReminder}
        disabled={loading}
      >
        {loading ? "Adding..." : "Set Reminder"}
      </button>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      {success && (
        <div className="success-message">
          {success}
        </div>
      )}
      
      {reminders.length > 0 && (
        <div className="reminders-list">
          <h4>Your Reminders ({reminders.length})</h4>
          {reminders.map(reminder => (
            <div key={reminder.id} className={`reminder-item ${!reminder.active ? 'inactive' : ''}`}>
              <div className="reminder-content">
                <strong>{reminder.medicine_name}</strong> - {reminder.dosage}
                <br />
                <small>{reminder.frequency} at {reminder.time}</small>
                {reminder.last_taken && (
                  <>
                    <br />
                    <small className="last-taken">
                      Last taken: {new Date(reminder.last_taken).toLocaleString()}
                    </small>
                  </>
                )}
              </div>
              <div className="reminder-actions">
                <button 
                  className="btn btn-small btn-success"
                  onClick={() => markAsTaken(reminder.id)}
                  title="Mark as taken"
                >
                  ✓
                </button>
                <button 
                  className={`btn btn-small ${reminder.active ? 'btn-warning' : 'btn-secondary'}`}
                  onClick={() => toggleReminderActive(reminder.id, reminder.active)}
                  title={reminder.active ? 'Disable reminder' : 'Enable reminder'}
                >
                  {reminder.active ? '⏸' : '▶'}
                </button>
                <button 
                  className="btn btn-small btn-danger"
                  onClick={() => deleteReminder(reminder.id)}
                  title="Delete reminder"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          <small className="reminders-note">
            Reminders are saved locally and persist between sessions
          </small>
        </div>
      )}
    </div>
  );
};

const HealthTrackerContent = () => {
  const [metricType, setMetricType] = useState("Blood Pressure");
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");
  const [notes, setNotes] = useState("");
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showAllMetrics, setShowAllMetrics] = useState(false);

  const metricTypes = [
    { value: "Blood Pressure", unit: "mmHg", placeholder: "120/80" },
    { value: "Heart Rate", unit: "bpm", placeholder: "72" },
    { value: "Temperature", unit: "°C", placeholder: "36.5" },
    { value: "Weight", unit: "kg", placeholder: "70" },
    { value: "Blood Sugar", unit: "mg/dL", placeholder: "100" },
    { value: "Steps", unit: "steps", placeholder: "8000" }
  ];

  // Load existing metrics on component mount
  useEffect(() => {
    const existingMetrics = healthStorage.getHealthMetrics();
    setMetrics(existingMetrics);
  }, []);

  const handleMetricTypeChange = (selectedType) => {
    setMetricType(selectedType);
    const metric = metricTypes.find(m => m.value === selectedType);
    if (metric) {
      setUnit(metric.unit);
    }
  };

  const addMetric = async () => {
    if (!value || !metricType) {
      setError("Please fill in all required fields");
      return;
    }
    
    // Handle blood pressure special case (allow slash notation)
    let processedValue = value;
    if (metricType === "Blood Pressure" && typeof value === 'string' && value.includes('/')) {
      // Validate blood pressure format (e.g., "120/80")
      const bpPattern = /^\d{1,3}\/\d{1,3}$/;
      if (!bpPattern.test(value.trim())) {
        setError("Blood pressure should be in format: 120/80");
        return;
      }
      processedValue = value.trim();
    } else if (metricType === "Blood Pressure") {
      setError("Blood pressure should be in format: 120/80 (e.g., 120/80)");
      return;
    }
    
    setLoading(true);
    setError("");
    setSuccess("");
    
    try {
      // Try API first
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/tools/health-tracker`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          metric_type: metricType,
          value: processedValue,
          unit: unit,
          notes: notes
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
      } else {
        // Save to local storage
        const metricData = {
          metric_type: metricType,
          value: processedValue,
          unit: unit,
          notes: notes
        };
        
        healthStorage.saveHealthMetric(metricData);
        setMetrics(healthStorage.getHealthMetrics());
        setSuccess("Health metric recorded successfully!");
        setValue("");
        setNotes("");
      }
    } catch (err) {
      // Fallback to local storage only
      const metricData = {
        metric_type: metricType,
        value: processedValue,
        unit: unit,
        notes: notes
      };
      
      healthStorage.saveHealthMetric(metricData);
      setMetrics(healthStorage.getHealthMetrics());
      setSuccess("Health metric saved locally!");
      setValue("");
      setNotes("");
    } finally {
      setLoading(false);
    }
  };

  const deleteMetric = (id) => {
    healthStorage.deleteHealthMetric(id);
    setMetrics(healthStorage.getHealthMetrics());
  };

  const getMetricsByType = (type) => {
    return metrics.filter(metric => metric.metric_type === type);
  };

  return (
    <div className="tool-form">
      <div className="form-group">
        <label>Metric Type:</label>
        <select 
          value={metricType}
          onChange={(e) => handleMetricTypeChange(e.target.value)}
        >
          {metricTypes.map(metric => (
            <option key={metric.value} value={metric.value}>
              {metric.value}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Value:</label>
          <input 
            type={metricType === "Blood Pressure" ? "text" : "number"}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={metricTypes.find(m => m.value === metricType)?.placeholder || ""}
            step={metricType === "Blood Pressure" ? undefined : "0.1"}
          />
          {metricType === "Blood Pressure" && (
            <small className="input-help">
              Enter as: systolic/diastolic (e.g., 120/80)
            </small>
          )}
        </div>
        <div className="form-group">
          <label>Unit:</label>
          <input 
            type="text" 
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="Unit"
          />
        </div>
      </div>
      
      <div className="form-group">
        <label>Notes (optional):</label>
        <textarea 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any additional notes..."
          rows="3"
        />
      </div>
      
      <button 
        className="btn btn-primary"
        onClick={addMetric}
        disabled={loading}
      >
        {loading ? "Recording..." : "Record Data"}
      </button>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      {success && (
        <div className="success-message">
          {success}
        </div>
      )}
      
      {metrics.length > 0 && (
        <div className="metrics-list">
          <div className="metrics-header">
            <h4>Your Health Metrics ({metrics.length} total)</h4>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowAllMetrics(!showAllMetrics)}
            >
              {showAllMetrics ? 'Show Recent' : 'Show All'}
            </button>
          </div>
          
          {(showAllMetrics ? metrics : metrics.slice(0, 5)).map(metric => (
            <div key={metric.id} className="metric-item">
              <div className="metric-content">
                <strong>{metric.metric_type}:</strong> {metric.value} {metric.unit}
                {metric.notes && <div className="metric-notes">{metric.notes}</div>}
                <div className="metric-time">
                  {new Date(metric.timestamp).toLocaleString()}
                </div>
              </div>
              <button 
                className="btn-remove"
                onClick={() => deleteMetric(metric.id)}
                title="Delete metric"
              >
                ×
              </button>
            </div>
          ))}
          
          {!showAllMetrics && metrics.length > 5 && (
            <small className="metrics-note">
              Showing 5 most recent. Click "Show All" to see all {metrics.length} records.
            </small>
          )}
          
          <small className="metrics-note">
            All data is saved locally and persists between sessions
          </small>
        </div>
      )}
    </div>
  );
};

const EmergencyInfoContent = () => {
  return (
    <div className="emergency-info">
      <div className="emergency-contacts">
        <h4>Emergency Contacts</h4>
        <div className="contact-list">
          <div className="contact-item">
            <span className="contact-name">Emergency Services</span>
            <span className="contact-number">911</span>
          </div>
          <div className="contact-item">
            <span className="contact-name">Poison Control</span>
            <span className="contact-number">1-800-222-1222</span>
          </div>
          <div className="contact-item">
            <span className="contact-name">Mental Health Crisis</span>
            <span className="contact-number">988</span>
          </div>
        </div>
      </div>
      
      <div className="first-aid-tips">
        <h4>Quick First Aid</h4>
        <ul>
          <li>CPR: 30 compressions, 2 breaths</li>
          <li>Choking: Heimlich maneuver</li>
          <li>Bleeding: Apply direct pressure</li>
          <li>Burns: Cool with water, don't use ice</li>
        </ul>
      </div>
    </div>
  );
};

export default HealthTools;
