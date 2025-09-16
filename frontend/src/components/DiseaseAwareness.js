import React, { useState } from "react";
import "./DiseaseAwareness.css";

const DiseaseAwareness = () => {
  const [selectedDisease, setSelectedDisease] = useState(null);

  const diseases = [
    {
      id: "covid-19",
      name: "COVID-19",
      description: "Coronavirus disease 2019",
      icon: "🦠",
      severity: "high",
      prevalence: "Global Pandemic",
      symptoms: ["Fever", "Cough", "Shortness of breath", "Loss of taste/smell", "Fatigue"],
      prevention: ["Vaccination", "Mask wearing", "Social distancing", "Hand hygiene", "Ventilation"],
      riskFactors: ["Age 65+", "Underlying conditions", "Immunocompromised", "Unvaccinated"],
      awarenessLevel: 95,
      color: "#e74c3c"
    },
    {
      id: "diabetes",
      name: "Diabetes",
      description: "Chronic metabolic disorder",
      icon: "🩸",
      severity: "high",
      prevalence: "10.5% of adults globally",
      symptoms: ["Increased thirst", "Frequent urination", "Fatigue", "Blurred vision", "Slow healing"],
      prevention: ["Healthy diet", "Regular exercise", "Weight management", "Regular checkups"],
      riskFactors: ["Family history", "Obesity", "Age 45+", "Physical inactivity", "High blood pressure"],
      awarenessLevel: 78,
      color: "#9b59b6"
    },
    {
      id: "heart-disease",
      name: "Heart Disease",
      description: "Cardiovascular conditions",
      icon: "❤️",
      severity: "high",
      prevalence: "Leading cause of death globally",
      symptoms: ["Chest pain", "Shortness of breath", "Fatigue", "Irregular heartbeat", "Swelling"],
      prevention: ["Healthy diet", "Regular exercise", "No smoking", "Manage stress", "Regular checkups"],
      riskFactors: ["High blood pressure", "High cholesterol", "Smoking", "Diabetes", "Family history"],
      awarenessLevel: 85,
      color: "#e74c3c"
    },
    {
      id: "cancer",
      name: "Cancer",
      description: "Uncontrolled cell growth",
      icon: "🎗️",
      severity: "high",
      prevalence: "1 in 3 people will develop cancer",
      symptoms: ["Unexplained weight loss", "Fatigue", "Lumps", "Changes in skin", "Persistent cough"],
      prevention: ["No smoking", "Limit alcohol", "Healthy diet", "Regular exercise", "Screening"],
      riskFactors: ["Age", "Family history", "Tobacco use", "Exposure to carcinogens", "Obesity"],
      awarenessLevel: 88,
      color: "#f39c12"
    },
    {
      id: "mental-health",
      name: "Mental Health",
      description: "Psychological wellbeing disorders",
      icon: "🧠",
      severity: "medium",
      prevalence: "1 in 4 people affected",
      symptoms: ["Persistent sadness", "Anxiety", "Mood changes", "Sleep problems", "Social withdrawal"],
      prevention: ["Stress management", "Regular exercise", "Social connections", "Professional help", "Healthy lifestyle"],
      riskFactors: ["Family history", "Trauma", "Chronic illness", "Substance abuse", "Social isolation"],
      awarenessLevel: 65,
      color: "#3498db"
    },
    {
      id: "hypertension",
      name: "Hypertension",
      description: "High blood pressure",
      icon: "🩸",
      severity: "high",
      prevalence: "1.3 billion people globally",
      symptoms: ["Headaches", "Shortness of breath", "Nosebleeds", "Dizziness", "Chest pain"],
      prevention: ["Low sodium diet", "Regular exercise", "Weight management", "Limit alcohol", "Stress management"],
      riskFactors: ["Age", "Family history", "Obesity", "High sodium diet", "Lack of exercise"],
      awarenessLevel: 72,
      color: "#e67e22"
    }
  ];

  const awarenessStats = [
    { label: "Diseases Tracked", value: "50+", icon: "📊" },
    { label: "Awareness Campaigns", value: "200+", icon: "📢" },
    { label: "People Reached", value: "1M+", icon: "👥" },
    { label: "Prevention Tips", value: "500+", icon: "💡" }
  ];

  const preventionTips = [
    {
      category: "General Prevention",
      tips: [
        "Get regular health checkups",
        "Maintain a healthy weight",
        "Exercise regularly",
        "Eat a balanced diet",
        "Get adequate sleep",
        "Manage stress effectively"
      ]
    },
    {
      category: "Vaccination",
      tips: [
        "Stay up to date with vaccinations",
        "Get annual flu shots",
        "Follow COVID-19 guidelines",
        "Consult your doctor about travel vaccines",
        "Keep vaccination records"
      ]
    },
    {
      category: "Lifestyle",
      tips: [
        "Avoid tobacco products",
        "Limit alcohol consumption",
        "Practice safe sex",
        "Wear sunscreen daily",
        "Practice good hygiene",
        "Stay hydrated"
      ]
    }
  ];

  const handleDiseaseClick = (diseaseId) => {
    setSelectedDisease(selectedDisease === diseaseId ? null : diseaseId);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "low": return "#27ae60";
      case "medium": return "#f39c12";
      case "high": return "#e74c3c";
      default: return "#95a5a6";
    }
  };

  return (
    <section className="disease-awareness section">
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-title">Disease Awareness</h1>
            <p className="page-subtitle">
              Learn about common diseases, their symptoms, prevention, and treatment options
            </p>
            
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Disease Information</h2>
          <p className="section-subtitle">
            Explore detailed information about various diseases and health conditions
          </p>
        </div>

        {/* Awareness Stats */}
        <div className="awareness-stats">
          {awarenessStats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Disease Cards */}
        <div className="diseases-section">
          <h3 className="diseases-title">Common Diseases & Conditions</h3>
          <div className="diseases-grid">
            {diseases.map((disease) => (
              <div key={disease.id} className="disease-card">
                <div 
                  className="disease-header"
                  onClick={() => handleDiseaseClick(disease.id)}
                >
                  <div 
                    className="disease-icon"
                    style={{ backgroundColor: disease.color }}
                  >
                    {disease.icon}
                  </div>
                  <div className="disease-info">
                    <h4 className="disease-name">{disease.name}</h4>
                    <p className="disease-description">{disease.description}</p>
                    <div className="disease-meta">
                      <span 
                        className="severity-badge"
                        style={{ backgroundColor: getSeverityColor(disease.severity) }}
                      >
                        {disease.severity.toUpperCase()}
                      </span>
                      <span className="prevalence">{disease.prevalence}</span>
                    </div>
                  </div>
                  <div className={`disease-arrow ${selectedDisease === disease.id ? "active" : ""}`}>
                    ▼
                  </div>
                </div>

                {selectedDisease === disease.id && (
                  <div className="disease-details">
                    <div className="details-grid">
                      <div className="detail-section">
                        <h5 className="detail-title">Symptoms</h5>
                        <ul className="detail-list">
                          {disease.symptoms.map((symptom, index) => (
                            <li key={index}>{symptom}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="detail-section">
                        <h5 className="detail-title">Prevention</h5>
                        <ul className="detail-list">
                          {disease.prevention.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="detail-section">
                        <h5 className="detail-title">Risk Factors</h5>
                        <ul className="detail-list">
                          {disease.riskFactors.map((factor, index) => (
                            <li key={index}>{factor}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="detail-section">
                        <h5 className="detail-title">Awareness Level</h5>
                        <div className="awareness-meter">
                          <div className="meter-bar">
                            <div 
                              className="meter-fill"
                              style={{ 
                                width: `${disease.awarenessLevel}%`,
                                backgroundColor: disease.color
                              }}
                            ></div>
                          </div>
                          <span className="meter-label">{disease.awarenessLevel}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Prevention Tips */}
        <div className="prevention-section">
          <h3 className="prevention-title">Prevention Tips</h3>
          <div className="prevention-grid">
            {preventionTips.map((category, index) => (
              <div key={index} className="prevention-card">
                <h4 className="prevention-category">{category.category}</h4>
                <ul className="prevention-list">
                  {category.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="prevention-tip">
                      <span className="tip-icon">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="awareness-cta">
          <div className="cta-content">
            <h3 className="cta-title">Stay Informed, Stay Healthy</h3>
            <p className="cta-description">
              Knowledge is your best defense against disease. Use our AI chatbot to get personalized health information and stay updated with the latest prevention strategies.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary btn-large">
                <span className="btn-icon">🤖</span>
                Ask AI Assistant
              </button>
              <button className="btn btn-secondary btn-large">
                <span className="btn-icon">📚</span>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiseaseAwareness;
