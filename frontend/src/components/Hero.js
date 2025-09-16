import React, { useState, useEffect } from "react";
import "./Hero.css";

const Hero = ({ onGetStarted, onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [symptomEvents, setSymptomEvents] = useState([]);
  const [currentSymptom, setCurrentSymptom] = useState("");



  const heroSlides = [
    {
      title: "AI-Driven Public Health Assistant",
      subtitle: "Get instant, reliable health information and disease awareness through our advanced AI chatbot",
      image: "🤖",
      features: ["24/7 Health Support", "Disease Awareness", "Symptom Analysis", "Health Education"]
    },
    {
      title: "Medical Image & Report Analysis",
      subtitle: "Upload X-rays, CT scans, MRI images, or medical reports for AI-powered analysis and insights",
      image: "🔍",
      features: ["X-Ray Analysis", "CT Scan Review", "MRI Interpretation", "Report Analysis"]
    },
    {
      title: "Comprehensive Health Tools",
      subtitle: "Access a wide range of health tools and resources to monitor and improve your wellbeing",
      image: "🛠️",
      features: ["Symptom Checker", "Health Calculators", "Disease Database", "Emergency Info"]
    },
    {
      title: "Evidence-Based Information",
      subtitle: "Trusted health information backed by medical research and updated regularly",
      image: "📚",
      features: ["Medical Articles", "Research Updates", "Health Statistics", "Prevention Tips"]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);
  
  const handleLocationClick = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        // Prepare symptom info
        const latestSymptom = currentSymptom || "unknown";
        const mapLabel = encodeURIComponent(`Symptom: ${latestSymptom}`);

        // Google Maps URL with marker and label (InfoWindow)
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}&query_place_id=${mapLabel}`;
        
        // Open Google Maps
        window.open(mapsUrl, "_blank");

        // Send symptom event to backend
        fetch("http://localhost:8000/symptom-event", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ symptom: latestSymptom, latitude, longitude }),
        })
        .then(() => fetch("http://localhost:8000/symptom-events"))
        .then(res => res.json())
        .then(data => setSymptomEvents(data.events))
        .catch(err => console.error("❌ Error:", err));

      },
      (error) => {
        alert("Unable to fetch location. Please allow location access.");
      }
    );
  } else {
    alert("Geolocation not supported.");
  }
};




  const currentHero = heroSlides[currentSlide];

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-pattern"></div>
        <div className="hero-gradient"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-icon">🏥</span>
              <span className="badge-text">AI Health Assistant</span>
            </div>
            
            <h1 className="hero-title fade-in">
              {currentHero.title}
            </h1>
            
            <p className="hero-subtitle fade-in">
              {currentHero.subtitle}
            </p>
            
            <div className="hero-features fade-in">
              {currentHero.features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="hero-actions fade-in">
              <button 
                className="btn btn-primary btn-large"
                onClick={onGetStarted}
              >
                <span className="btn-icon">💬</span>
                Start AI Chat
              </button>
              
              <button 
                className="btn btn-secondary btn-large"
                onClick={() => onNavigate("medical-analysis")}
              >
                <span className="btn-icon">🔍</span>
                Medical Analysis
              </button>
            </div>

            
            <div className="hero-stats fade-in">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Health Queries</span>
              </div>
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Diseases Covered</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Available</span>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-image-container">
              <div className="hero-image">
                {currentHero.image}
              </div>
              <div className="hero-particles">
                <div className="particle particle-1"></div>
                <div className="particle particle-2"></div>
                <div className="particle particle-3"></div>
                <div className="particle particle-4"></div>
                <div className="particle particle-5"></div>
              </div>
            </div>
            
            <div className="hero-cards">
              <div className="hero-card card-1">
                <div className="card-icon">🩺</div>
                <div className="card-content">
                  <h4>Health Check</h4>
                  <p>Quick assessment</p>
                </div>
              </div>
              
              <div className="hero-card card-2">
                <div className="card-icon">📊</div>
                <div className="card-content">
                  <h4>Health Stats</h4>
                  <p>Track progress</p>
                </div>
              </div>
              
              <div className="hero-card card-3">
                <div className="card-icon">⚠️</div>
                <div className="card-content">
                  <h4>Alerts</h4>
                  <p>Stay informed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="hero-indicators">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${currentSlide === index ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
        
        {/* Quick Navigation Cards */}
        <div className="quick-navigation">
          <h3 className="nav-title">Quick Access</h3>
          <div className="nav-cards">
            <div className="nav-card" onClick={() => onNavigate && onNavigate("chatbot")}>
              <div className="nav-card-icon">🤖</div>
              <div className="nav-card-content">
                <h4>AI Chatbot</h4>
                <p>Get instant health advice</p>
              </div>
              <div className="nav-card-arrow">→</div>
            </div>
            
            <div className="nav-card" onClick={() => onNavigate && onNavigate("tools")}>
              <div className="nav-card-icon">🛠️</div>
              <div className="nav-card-content">
                <h4>Health Tools</h4>
                <p>Useful health calculators</p>
              </div>
              <div className="nav-card-arrow">→</div>
            </div>
            
            <div className="nav-card" onClick={() => onNavigate && onNavigate("articles")}>
              <div className="nav-card-icon">📚</div>
              <div className="nav-card-content">
                <h4>Health Articles</h4>
                <p>Read latest health news</p>
              </div>
              <div className="nav-card-arrow">→</div>
            </div>
            
            <div className="nav-card" onClick={() => onNavigate && onNavigate("alerts")}>
              <div className="nav-card-icon">🚨</div>
              <div className="nav-card-content">
                <h4>Health Alerts</h4>
                <p>Active disease alerts</p>
              </div>
              <div className="nav-card-arrow">→</div>
            </div>
            
            <div className="nav-card" onClick={() => onNavigate && onNavigate("awareness")}>
              <div className="nav-card-icon">⚠️</div>
              <div className="nav-card-content">
                <h4>Disease Awareness</h4>
                <p>Learn about diseases</p>
              </div>
              <div className="nav-card-arrow">→</div>
            </div>
            
            <div className="nav-card" onClick={() => onNavigate && onNavigate("stats")}>
              <div className="nav-card-icon">📊</div>
              <div className="nav-card-content">
                <h4>Health Statistics</h4>
                <p>View health data</p>
              </div>
              <div className="nav-card-arrow">→</div>
            </div>
          </div>
        </div>
      </div>
      
 <button className="floating-location-btn" onClick={handleLocationClick}>
  📍
</button>






    </section>
  );
};

export default Hero;
