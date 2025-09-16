import React, { useState, useEffect } from "react";
import "./HealthStats.css";

const HealthStats = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [isLoading, setIsLoading] = useState(true);

  const periods = [
    { id: "daily", label: "Daily", icon: "📅" },
    { id: "weekly", label: "Weekly", icon: "📊" },
    { id: "monthly", label: "Monthly", icon: "📈" },
    { id: "yearly", label: "Yearly", icon: "🗓️" }
  ];

  const healthMetrics = [
    {
      id: "queries",
      title: "Health Queries",
      value: 12547,
      change: "+12.5%",
      trend: "up",
      icon: "💬",
      color: "#4facfe",
      description: "Total health-related questions asked"
    },
    {
      id: "users",
      title: "Active Users",
      value: 3421,
      change: "+8.3%",
      trend: "up",
      icon: "👥",
      color: "#9b59b6",
      description: "Users actively using the platform"
    },
    {
      id: "conditions",
      title: "Conditions Analyzed",
      value: 892,
      change: "+15.2%",
      trend: "up",
      icon: "🩺",
      color: "#e74c3c",
      description: "Different health conditions identified"
    },
    {
      id: "prevention",
      title: "Prevention Tips",
      value: 2341,
      change: "+6.7%",
      trend: "up",
      icon: "🛡️",
      color: "#27ae60",
      description: "Prevention strategies provided"
    },
    {
      id: "accuracy",
      title: "Accuracy Rate",
      value: 94.2,
      change: "+2.1%",
      trend: "up",
      icon: "🎯",
      color: "#f39c12",
      description: "AI response accuracy percentage"
    },
    {
      id: "satisfaction",
      title: "User Satisfaction",
      value: 4.8,
      change: "+0.3%",
      trend: "up",
      icon: "⭐",
      color: "#e67e22",
      description: "Average user satisfaction rating"
    }
  ];

  const diseaseStats = [
    {
      name: "COVID-19",
      cases: 125000,
      trend: "down",
      change: "-5.2%",
      color: "#e74c3c"
    },
    {
      name: "Diabetes",
      cases: 89000,
      trend: "up",
      change: "+3.1%",
      color: "#9b59b6"
    },
    {
      name: "Heart Disease",
      cases: 67000,
      trend: "down",
      change: "-2.8%",
      color: "#e74c3c"
    },
    {
      name: "Hypertension",
      cases: 156000,
      trend: "up",
      change: "+1.5%",
      color: "#e67e22"
    },
    {
      name: "Mental Health",
      cases: 78000,
      trend: "up",
      change: "+7.3%",
      color: "#3498db"
    }
  ];

  const topSearches = [
    { term: "COVID-19 symptoms", count: 2341, trend: "down" },
    { term: "Diabetes management", count: 1892, trend: "up" },
    { term: "Blood pressure", count: 1654, trend: "up" },
    { term: "Mental health", count: 1432, trend: "up" },
    { term: "Exercise benefits", count: 1287, trend: "up" },
    { term: "Healthy diet", count: 1156, trend: "up" },
    { term: "Sleep problems", count: 987, trend: "up" },
    { term: "Headache causes", count: 876, trend: "down" }
  ];

  const regionalStats = [
    { region: "North America", users: 45.2, queries: 38.7, color: "#4facfe" },
    { region: "Europe", users: 28.5, queries: 31.2, color: "#9b59b6" },
    { region: "Asia", users: 18.3, queries: 22.1, color: "#e74c3c" },
    { region: "Others", users: 8.0, queries: 8.0, color: "#27ae60" }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [selectedPeriod]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
  };

  const getTrendIcon = (trend) => {
    return trend === "up" ? "📈" : "📉";
  };

  const getTrendColor = (trend) => {
    return trend === "up" ? "#27ae60" : "#e74c3c";
  };

  if (isLoading) {
    return (
      <section className="health-stats section">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading health statistics...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="health-stats section">
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-title">Health Statistics</h1>
            <p className="page-subtitle">
              Explore comprehensive health data, trends, and insights from around the world
            </p>
            <div className="page-breadcrumb">
              <span>Home</span>
              <span>→</span>
              <span>Health Statistics</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Live Dashboard</h2>
          <p className="section-subtitle">
            Real-time insights into health trends, user engagement, and disease awareness
          </p>
        </div>

        {/* Period Selector */}
        <div className="period-selector">
          <h3 className="selector-title">View Statistics</h3>
          <div className="period-buttons">
            {periods.map((period) => (
              <button
                key={period.id}
                className={`period-btn ${selectedPeriod === period.id ? "active" : ""}`}
                onClick={() => setSelectedPeriod(period.id)}
              >
                <span className="period-icon">{period.icon}</span>
                <span className="period-label">{period.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-section">
          <h3 className="metrics-title">Key Performance Indicators</h3>
          <div className="metrics-grid">
            {healthMetrics.map((metric) => (
              <div key={metric.id} className="metric-card">
                <div className="metric-header">
                  <div 
                    className="metric-icon"
                    style={{ backgroundColor: metric.color }}
                  >
                    {metric.icon}
                  </div>
                  <div className="metric-trend">
                    <span 
                      className="trend-icon"
                      style={{ color: getTrendColor(metric.trend) }}
                    >
                      {getTrendIcon(metric.trend)}
                    </span>
                    <span 
                      className="trend-value"
                      style={{ color: getTrendColor(metric.trend) }}
                    >
                      {metric.change}
                    </span>
                  </div>
                </div>
                <div className="metric-content">
                  <div className="metric-value">
                    {typeof metric.value === 'number' && metric.value < 10 
                      ? metric.value.toFixed(1) 
                      : formatNumber(metric.value)
                    }
                    {metric.id === 'satisfaction' && <span className="metric-unit">/5</span>}
                    {metric.id === 'accuracy' && <span className="metric-unit">%</span>}
                  </div>
                  <div className="metric-title">{metric.title}</div>
                  <div className="metric-description">{metric.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disease Statistics */}
        <div className="disease-stats-section">
          <h3 className="disease-stats-title">Disease Awareness Trends</h3>
          <div className="disease-stats-grid">
            {diseaseStats.map((disease, index) => (
              <div key={index} className="disease-stat-card">
                <div className="disease-stat-header">
                  <h4 className="disease-name">{disease.name}</h4>
                  <div className="disease-trend">
                    <span 
                      className="trend-icon"
                      style={{ color: getTrendColor(disease.trend) }}
                    >
                      {getTrendIcon(disease.trend)}
                    </span>
                    <span 
                      className="trend-value"
                      style={{ color: getTrendColor(disease.trend) }}
                    >
                      {disease.change}
                    </span>
                  </div>
                </div>
                <div className="disease-stat-content">
                  <div className="disease-cases">{formatNumber(disease.cases)}</div>
                  <div className="disease-label">Cases Tracked</div>
                  <div 
                    className="disease-bar"
                    style={{ 
                      backgroundColor: disease.color,
                      width: `${(disease.cases / 200000) * 100}%`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Searches */}
        <div className="searches-section">
          <h3 className="searches-title">Top Health Searches</h3>
          <div className="searches-grid">
            <div className="searches-list">
              {topSearches.map((search, index) => (
                <div key={index} className="search-item">
                  <div className="search-rank">#{index + 1}</div>
                  <div className="search-info">
                    <div className="search-term">{search.term}</div>
                    <div className="search-count">{formatNumber(search.count)} searches</div>
                  </div>
                  <div className="search-trend">
                    <span 
                      className="trend-icon"
                      style={{ color: getTrendColor(search.trend) }}
                    >
                      {getTrendIcon(search.trend)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regional Distribution */}
        <div className="regional-section">
          <h3 className="regional-title">Global Distribution</h3>
          <div className="regional-grid">
            {regionalStats.map((region, index) => (
              <div key={index} className="regional-card">
                <div className="regional-header">
                  <h4 className="regional-name">{region.region}</h4>
                  <div 
                    className="regional-color"
                    style={{ backgroundColor: region.color }}
                  ></div>
                </div>
                <div className="regional-stats">
                  <div className="regional-stat">
                    <div className="stat-label">Users</div>
                    <div className="stat-value">{region.users}%</div>
                    <div 
                      className="stat-bar"
                      style={{ 
                        backgroundColor: region.color,
                        width: `${region.users}%`
                      }}
                    ></div>
                  </div>
                  <div className="regional-stat">
                    <div className="stat-label">Queries</div>
                    <div className="stat-value">{region.queries}%</div>
                    <div 
                      className="stat-bar"
                      style={{ 
                        backgroundColor: region.color,
                        width: `${region.queries}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="stats-summary">
          <div className="summary-card">
            <h3 className="summary-title">Platform Impact</h3>
            <p className="summary-description">
              Our AI-driven health platform has helped over 3,400 users make informed health decisions, 
              with 94.2% accuracy in providing reliable health information. The platform continues to grow, 
              with a 12.5% increase in health queries this month.
            </p>
            <div className="summary-highlights">
              <div className="highlight">
                <span className="highlight-number">94.2%</span>
                <span className="highlight-label">Accuracy Rate</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">3.4K+</span>
                <span className="highlight-label">Active Users</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">12.5K+</span>
                <span className="highlight-label">Health Queries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthStats;