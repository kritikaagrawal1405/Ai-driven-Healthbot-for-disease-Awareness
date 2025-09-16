import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "Health Tools": [
      { name: "Symptom Checker", href: "#tools" },
      { name: "BMI Calculator", href: "#tools" },
      { name: "Health Tracker", href: "#tools" },
      { name: "Medication Reminder", href: "#tools" }
    ],
    "Resources": [
      { name: "Health Articles", href: "#articles" },
      { name: "Disease Awareness", href: "#awareness" },
      { name: "Health Statistics", href: "#stats" },
      { name: "Emergency Info", href: "#tools" }
    ],
    "Support": [
      { name: "Help Center", href: "#help" },
      { name: "Contact Us", href: "#contact" },
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" }
    ],
    "About": [
      { name: "Our Mission", href: "#about" },
      { name: "Team", href: "#team" },
      { name: "Careers", href: "#careers" },
      { name: "Press", href: "#press" }
    ]
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", href: "#" },
    { name: "Twitter", icon: "🐦", href: "#" },
    { name: "LinkedIn", icon: "💼", href: "#" },
    { name: "Instagram", icon: "📷", href: "#" },
    { name: "YouTube", icon: "📺", href: "#" }
  ];

  const emergencyContacts = [
    { name: "Emergency Services", number: "911" },
    { name: "Poison Control", number: "1-800-222-1222" },
    { name: "Mental Health Crisis", number: "988" },
    { name: "Suicide Prevention", number: "1-800-273-8255" }
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">🏥</div>
              <div className="logo-text">
                <h3 className="logo-title">HealthBot</h3>
                <p className="logo-subtitle">AI Health Assistant</p>
              </div>
            </div>
            <p className="footer-description">
              Your trusted AI-powered health companion providing reliable health information, 
              disease awareness, and personalized health insights 24/7.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  aria-label={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-column">
                <h4 className="footer-column-title">{category}</h4>
                <ul className="footer-link-list">
                  {links.map((link, index) => (
                    <li key={index} className="footer-link-item">
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="footer-emergency">
          <h4 className="emergency-title">🚨 Emergency Contacts</h4>
          <div className="emergency-grid">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="emergency-item">
                <span className="emergency-name">{contact.name}</span>
                <a href={`tel:${contact.number}`} className="emergency-number">
                  {contact.number}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <div className="newsletter-content">
            <h4 className="newsletter-title">Stay Updated</h4>
            <p className="newsletter-description">
              Get the latest health tips, disease awareness updates, and platform news delivered to your inbox.
            </p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-copyright">
              <p>&copy; {currentYear} HealthBot AI. All rights reserved.</p>
              <p className="disclaimer">
                This platform provides general health information and is not a substitute for professional medical advice. 
                Always consult with a healthcare provider for medical concerns.
              </p>
            </div>
            <div className="footer-legal">
              <a href="#privacy" className="legal-link">Privacy Policy</a>
              <a href="#terms" className="legal-link">Terms of Service</a>
              <a href="#cookies" className="legal-link">Cookie Policy</a>
            </div>
          </div>
        </div>

        {/* Health Disclaimer */}
        <div className="footer-disclaimer">
          <div className="disclaimer-content">
            <h5 className="disclaimer-title">⚠️ Important Health Disclaimer</h5>
            <p className="disclaimer-text">
              The information provided by HealthBot AI is for educational purposes only and should not be considered 
              as medical advice, diagnosis, or treatment. Always seek the advice of qualified health providers with 
              questions you may have regarding a medical condition. In case of a medical emergency, call 911 immediately.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;