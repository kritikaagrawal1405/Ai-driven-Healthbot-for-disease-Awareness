import React from "react";
import LocalDiseaseAlerts from "./LocalDiseaseAlerts";
import "./HealthAlerts.css";

const HealthAlerts = ({ onNavigate }) => {
  const handleAskAI = (prompt) => {
    // Navigate to chatbot with the prompt
    if (onNavigate) {
      onNavigate("chatbot");
    }
  };

  const handleOpenMaps = () => {
    // Maps functionality is handled within LocalDiseaseAlerts
    console.log("Opening maps...");
  };

  return (
    <div className="health-alerts-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-title">🚨 Health Alerts</h1>
            <p className="page-subtitle">
              Stay informed about active health alerts and disease outbreaks in your area
            </p>
            
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="section">
        <div className="container">
          <div className="alerts-content">
            <div className="alerts-intro">
              <h2>Local Disease Alerts</h2>
              <p>
                Our AI-powered health surveillance system monitors disease patterns 
                and provides real-time alerts for your location. Stay informed about 
                seasonal diseases, outbreak patterns, and preventive measures.
              </p>
            </div>

            <LocalDiseaseAlerts 
              onAskAI={handleAskAI}
              onOpenMaps={handleOpenMaps}
            />

            <div className="alerts-info">
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-icon">🔄</div>
                  <h3>Real-time Updates</h3>
                  <p>Health alerts are updated every hour based on the latest surveillance data from health authorities.</p>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <h3>Location-based</h3>
                  <p>Alerts are tailored to your specific geographic location and surrounding areas within a 50km radius.</p>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">🏥</div>
                  <h3>Trusted Sources</h3>
                  <p>Data sourced from WHO, CDC, local health departments, and verified medical institutions.</p>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">🤖</div>
                  <h3>AI Analysis</h3>
                  <p>Our AI analyzes patterns, seasonal trends, and risk factors to provide comprehensive insights.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthAlerts;