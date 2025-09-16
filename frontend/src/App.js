import React, { useState } from "react";
import ChatBot from "./components/ChatBot";
import MedicalAnalysis from "./components/MedicalAnalysis";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HealthTools from "./components/HealthTools";
import HealthArticles from "./components/HealthArticles";
import HealthAlerts from "./components/HealthAlerts";
import DiseaseAwareness from "./components/DiseaseAwareness";
import HealthStats from "./components/HealthStats";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const renderContent = () => {
    switch (activeSection) {
      case "chatbot":
        return <ChatBot onNavigateToMedicalAnalysis={() => setActiveSection("medical-analysis")} />;
      case "medical-analysis":
        return <MedicalAnalysis />;
      case "tools":
        return <HealthTools />;
      case "articles":
        return <HealthArticles />;
      case "alerts":
        return <HealthAlerts onNavigate={setActiveSection} />;
      case "awareness":
        return <DiseaseAwareness />;
      case "stats":
        return <HealthStats />;
      default:
        return <Hero 
          onGetStarted={() => setActiveSection("chatbot")} 
          onNavigate={setActiveSection}
        />;
    }
  };

  return (
    <div className="app">
      <Header 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        onChatbotClick={() => setActiveSection("chatbot")}
      />
      <main className="main-content">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
