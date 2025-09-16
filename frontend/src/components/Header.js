import React, { useState, useEffect } from "react";
import "./Header.css";

const Header = ({ activeSection, onSectionChange, onChatbotClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "chatbot", label: "AI Chatbot", icon: "🤖" },
    { id: "medical-analysis", label: "Medical Analysis", icon: "🔍" },
    { id: "tools", label: "Health Tools", icon: "🛠️" },
    { id: "articles", label: "Articles", icon: "📚" },
    { id: "alerts", label: "Health Alerts", icon: "🚨" },
    { id: "awareness", label: "Disease Awareness", icon: "⚠️" },
    { id: "stats", label: "Health Stats", icon: "📊" }
  ];

  const handleMenuClick = (sectionId) => {
    onSectionChange(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo" onClick={() => handleMenuClick("home")}>
            <div className="logo-icon">🏥</div>
            <div className="logo-text">
              <span className="logo-title">HealthBot</span>
              <span className="logo-subtitle">AI Health Assistant</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              {menuItems.map((item) => (
                <li key={item.id} className="nav-item">
                  <button
                    className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                    onClick={() => handleMenuClick(item.id)}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-label">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA Button removed as per request */}

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`nav-mobile ${isMobileMenuOpen ? "open" : ""}`}>
          <ul className="nav-mobile-list">
            {menuItems.map((item) => (
              <li key={item.id} className="nav-mobile-item">
                <button
                  className={`nav-mobile-link ${activeSection === item.id ? "active" : ""}`}
                  onClick={() => handleMenuClick(item.id)}
                >
                  <span className="nav-mobile-icon">{item.icon}</span>
                  <span className="nav-mobile-label">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
