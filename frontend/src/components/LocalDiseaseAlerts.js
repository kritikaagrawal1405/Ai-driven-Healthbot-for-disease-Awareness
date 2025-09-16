import React, { useEffect, useState } from "react";
import "./LocalDiseaseAlerts.css";

const LocalDiseaseAlerts = ({ onAskAI, onOpenMaps }) => {
  const [coords, setCoords] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [enhancedAlerts, setEnhancedAlerts] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported.");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ latitude, longitude });
      },
      () => {
        setError("Location permission denied.");
        setLoading(false);
      }
    );
  }, []);

  useEffect(() => {
    const fetchAlerts = async () => {
      if (!coords) return;
      try {
        const url = `http://localhost:8000/local-diseases?lat=${coords.latitude}&lon=${coords.longitude}&radius_km=50`;
        const res = await fetch(url);
        const data = await res.json();
        
        // Use enhanced alerts if available, fallback to regular alerts
        if (data.enhanced_alerts && data.enhanced_alerts.length > 0) {
          setEnhancedAlerts(data.enhanced_alerts);
          setAlerts(data.alerts || []);
        } else {
          setAlerts(data.alerts || []);
        }
        
        setMetadata(data.metadata || null);
      } catch (e) {
        console.error("Failed to fetch local diseases:", e);
        setError("Failed to fetch local disease alerts.");
      } finally {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, [coords]);

  if (loading) {
    return (
      <div className="local-alerts card">
        <div className="loading-state">
          <span>🔄 Loading health alerts for your area...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="local-alerts card">
        <div className="error-state">
          <span>⚠️ {error}</span>
        </div>
      </div>
    );
  }

  const displayAlerts = enhancedAlerts.length > 0 ? enhancedAlerts : alerts;

  if (!displayAlerts.length) {
    return (
      <div className="local-alerts card">
        <div className="no-alerts-state">
          <h3>✅ All Clear in Your Area</h3>
          <p>No significant health alerts reported in your vicinity.</p>
          <p>Stay healthy and keep following preventive measures!</p>
        </div>
      </div>
    );
  }

  const severityChip = (sev) => {
    const map = { low: "low", medium: "medium", high: "high" };
    return <span className={`health-status ${map[sev] || "low"}`}>{sev}</span>;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "increasing": return "📈";
      case "decreasing": return "📉";
      case "stable": return "➡️";
      default: return "📊";
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "vector_borne": return "🦟";
      case "infectious": return "🦠";
      case "chronic": return "❤️";
      case "environmental": return "🌡️";
      default: return "🏥";
    }
  };

  const openMaps = () => {
    if (!coords) return;
    const { latitude, longitude } = coords;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=hospital%20near%20${latitude},${longitude}`;
    window.open(mapsUrl, "_blank");
    if (onOpenMaps) onOpenMaps();
  };

  const askAIAbout = (condition, symptoms, prevention) => {
    const prompt = `Tell me about ${condition}. The symptoms include: ${symptoms}. How can I protect myself? Prevention: ${prevention}. What should I do if I suspect I have this condition?`;
    if (onAskAI) onAskAI(prompt);
  };

  const formatLastUpdated = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="local-alerts card">
      <div className="alerts-header">
        <h3 className="alerts-title">🚨 Active Health Alerts Near You</h3>
        {metadata && (
          <div className="metadata-info">
            <small>Last updated: {formatLastUpdated(metadata.last_updated)}</small>
          </div>
        )}
      </div>
      
      <ul className="alerts-list">
        {displayAlerts.map((alert, idx) => {
          const isEnhanced = enhancedAlerts.length > 0;
          const condition = alert.likely_condition;
          const reports = alert.reports;
          const severity = alert.severity;
          const symptoms = isEnhanced ? (alert.symptoms || []).join(", ") : alert.symptom;
          const prevention = isEnhanced ? alert.prevention : "Consult healthcare provider";
          const description = isEnhanced ? alert.description : null;
          const trend = isEnhanced ? alert.trend : null;
          const category = isEnhanced ? alert.category : null;
          
          return (
            <li key={idx} className="alert-item">
              <div className="alert-main">
                <div className="alert-title-section">
                  {isEnhanced && category && (
                    <span className="category-icon">{getCategoryIcon(category)}</span>
                  )}
                  <span className="alert-name">{condition}</span>
                  {isEnhanced && trend && (
                    <span className="trend-icon" title={`Trend: ${trend}`}>
                      {getTrendIcon(trend)}
                    </span>
                  )}
                </div>
                {severityChip(severity)}
              </div>
              
              {description && (
                <div className="alert-description">
                  <p>{description}</p>
                </div>
              )}
              
              <div className="alert-meta">
                <span><strong>{reports}</strong> reported cases</span>
                <span>•</span>
                <span><strong>{alert.share}%</strong> of local reports</span>
                {isEnhanced && alert.last_updated && (
                  <>
                    <span>•</span>
                    <span>Updated: {alert.last_updated.split(' ')[1]}</span>
                  </>
                )}
              </div>
              
              {isEnhanced && symptoms && (
                <div className="symptoms-section">
                  <strong>Common symptoms:</strong> {symptoms}
                </div>
              )}
              
              {isEnhanced && prevention && (
                <div className="prevention-section">
                  <strong>Prevention:</strong> {prevention}
                </div>
              )}
              
              <div className="alert-actions">
                <button 
                  className="btn btn-outline" 
                  onClick={() => askAIAbout(condition, symptoms, prevention)}
                >
                  🤖 Ask AI About This
                </button>
                <button className="btn btn-primary" onClick={openMaps}>
                  📍 Find Nearby Hospitals
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      
      {metadata && (
        <div className="data-sources">
          <small>
            <strong>Data sources:</strong> {metadata.data_sources?.join(", ") || "Health surveillance"} • 
            <strong>Reliability:</strong> {metadata.reliability || "High"} • 
            <strong>Updates:</strong> {metadata.update_frequency || "Daily"}
          </small>
        </div>
      )}
    </div>
  );
};

export default LocalDiseaseAlerts;


