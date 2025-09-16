import React, { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

function ChatBot({ onNavigateToMedicalAnalysis }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("english");
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const { transcript, listening, resetTranscript } = useSpeechRecognition();

  if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
    return (
      <div className="chatbot-container">
        <div className="error-message">
          ⚠️ Your browser does not support speech recognition. Please use Chrome or Edge.
        </div>
      </div>
    );
  }

  // Live typing while speaking
  useEffect(() => {
    if (listening) {
      setInput(transcript);
    }
  }, [transcript, listening]);

  // Text-to-speech function (only speaks if enabled)
  const speak = (text) => {
    if (!voiceEnabled) return;
    
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.95;
    utter.pitch = 1;
    utter.lang = language === "hindi" ? "hi-IN" : "en-US";
    synth.cancel();
    synth.speak(utter);
  };

  // Stop speaking immediately
  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
  };

  // Format message text for better display
  const formatMessageText = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold text
      .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic text
      .replace(/\n\n/g, '<br/><br/>') // Double line breaks
      .replace(/\n/g, '<br/>') // Single line breaks
      .replace(/• /g, '• ') // Bullet points
      .replace(/\d+\. /g, (match) => `<strong>${match}</strong>`) // Numbered lists
      .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'); // Links
  };

  // Send message to backend
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: input,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input, language }),
      });
      const data = await res.json();

      const botReply = data.reply || "Sorry, I couldn't process that.";
      
      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: botReply,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, botMessage]);
      
      // Only speak if voice is enabled
      if (voiceEnabled) {
        speak(botReply);
      }
    } catch (err) {
      console.error("Chat API error:", err);
      setMessages((prev) => [
        ...prev,
        { 
          id: Date.now() + 1, 
          sender: "bot", 
          text: "⚠️ Server error. Please try again later.", 
          timestamp: new Date().toLocaleTimeString() 
        },
      ]);
    }

    setInput("");
    resetTranscript();
    setLoading(false);
  };

  // Mic control
  const toggleMic = () => {
    if (listening) {
      SpeechRecognition.stopListening();
      stopSpeaking();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({
        continuous: true,
        interimResults: true,
        language: language === "hindi" ? "hi-IN" : "en-US",
      });
    }
  };

  return (
    <div className="chatbot-container">
      {/* Welcome Message */}
      {messages.length === 0 && (
        <div className="welcome-section">
          <h2>🤖 AI Health Assistant</h2>
          <p>Ask me anything about health, symptoms, conditions, and wellness!</p>
        </div>
      )}
      
      {/* Messages */}
      <div className="messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div className="message-content">
              <div 
                className="message-text"
                dangerouslySetInnerHTML={{ __html: formatMessageText(msg.text) }}
              />
              <div className="message-time">{msg.timestamp}</div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="message bot">
            <div className="message-content">
              <div className="message-text">🤔 Thinking...</div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="chat-input">
        <div className="input-controls">
          <label className="voice-toggle">
            <input 
              type="checkbox" 
              checked={voiceEnabled} 
              onChange={(e) => {
                setVoiceEnabled(e.target.checked);
                if (!e.target.checked) stopSpeaking();
              }}
            />
            🔊 Voice
          </label>
          
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="english">🇺🇸 English</option>
            <option value="hindi">🇮🇳 हिन्दी</option>
          </select>
        </div>
        
        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={listening ? "🎤 Listening..." : "Ask about health..."}
            disabled={loading}
            className="input-field"
          />
          
          <button
            onClick={toggleMic}
            className={`voice-btn ${listening ? 'recording' : ''}`}
            disabled={loading}
          >
            {listening ? '🛑' : '🎤'}
          </button>
          
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="send-button"
          >
            {loading ? '⏳' : '📤'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBot;