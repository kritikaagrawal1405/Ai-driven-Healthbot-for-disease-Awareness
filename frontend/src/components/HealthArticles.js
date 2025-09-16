import React, { useState } from "react";
import "./HealthArticles.css";

const HealthArticles = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Articles", icon: "📚" },
    { id: "prevention", name: "Prevention", icon: "🛡️" },
    { id: "symptoms", name: "Symptoms", icon: "🤒" },
    { id: "treatment", name: "Treatment", icon: "💊" },
    { id: "nutrition", name: "Nutrition", icon: "🥗" },
    { id: "mental-health", name: "Mental Health", icon: "🧠" }
  ];

  const articles = [
    {
      id: 1,
      title: "Understanding COVID-19: Prevention and Safety Measures",
      excerpt: "Comprehensive guide to protecting yourself and others from COVID-19 with evidence-based prevention strategies.",
      category: "prevention",
      author: "Dr. Sarah Johnson",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "🦠",
      featured: true,
      tags: ["COVID-19", "Prevention", "Safety"]
    },
    {
      id: 2,
      title: "Diabetes Management: Diet and Lifestyle Changes",
      excerpt: "Learn how to effectively manage diabetes through proper nutrition, exercise, and lifestyle modifications.",
      category: "treatment",
      author: "Dr. Michael Chen",
      date: "2024-01-12",
      readTime: "7 min read",
      image: "🍎",
      featured: false,
      tags: ["Diabetes", "Nutrition", "Management"]
    },
    {
      id: 3,
      title: "Recognizing Early Signs of Heart Disease",
      excerpt: "Important warning signs and symptoms that could indicate heart disease and when to seek medical attention.",
      category: "symptoms",
      author: "Dr. Emily Rodriguez",
      date: "2024-01-10",
      readTime: "4 min read",
      image: "❤️",
      featured: true,
      tags: ["Heart Disease", "Symptoms", "Early Detection"]
    },
    {
      id: 4,
      title: "Mental Health During Stressful Times",
      excerpt: "Strategies for maintaining good mental health and managing stress, anxiety, and depression effectively.",
      category: "mental-health",
      author: "Dr. James Wilson",
      date: "2024-01-08",
      readTime: "6 min read",
      image: "🧘",
      featured: false,
      tags: ["Mental Health", "Stress", "Wellness"]
    },
    {
      id: 5,
      title: "The Importance of Regular Exercise for Health",
      excerpt: "Discover the numerous health benefits of regular physical activity and how to incorporate it into your daily routine.",
      category: "prevention",
      author: "Dr. Lisa Thompson",
      date: "2024-01-05",
      readTime: "5 min read",
      image: "🏃‍♀️",
      featured: false,
      tags: ["Exercise", "Fitness", "Prevention"]
    },
    {
      id: 6,
      title: "Nutritional Guidelines for a Healthy Diet",
      excerpt: "Evidence-based nutritional recommendations to help you maintain a balanced and healthy diet.",
      category: "nutrition",
      author: "Dr. Robert Kim",
      date: "2024-01-03",
      readTime: "8 min read",
      image: "🥗",
      featured: false,
      tags: ["Nutrition", "Diet", "Healthy Eating"]
    },
    {
      id: 7,
      title: "Understanding Hypertension: Causes and Management",
      excerpt: "Comprehensive overview of high blood pressure, its causes, risk factors, and effective management strategies.",
      category: "treatment",
      author: "Dr. Maria Garcia",
      date: "2024-01-01",
      readTime: "6 min read",
      image: "🩸",
      featured: false,
      tags: ["Hypertension", "Blood Pressure", "Management"]
    },
    {
      id: 8,
      title: "Cancer Prevention: Lifestyle Factors That Matter",
      excerpt: "Learn about the lifestyle choices and preventive measures that can significantly reduce your cancer risk.",
      category: "prevention",
      author: "Dr. David Lee",
      date: "2023-12-28",
      readTime: "7 min read",
      image: "🎗️",
      featured: true,
      tags: ["Cancer", "Prevention", "Lifestyle"]
    }
  ];

  const filteredArticles = selectedCategory === "all" 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const featuredArticles = articles.filter(article => article.featured);

  return (
    <section className="health-articles section">
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-title">Health Articles</h1>
            <p className="page-subtitle">
              Stay informed with the latest health news, research, and wellness tips
            </p>
            
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Latest Articles</h2>
          <p className="section-subtitle">
            Browse our curated collection of health articles and wellness guides
          </p>
        </div>

        {/* Featured Articles */}
        <div className="featured-section">
          <h3 className="featured-title">Featured Articles</h3>
          <div className="featured-grid">
            {featuredArticles.map((article) => (
              <article key={article.id} className="featured-card">
                <div className="card-image">
                  <span className="image-icon">{article.image}</span>
                  <div className="card-badge">Featured</div>
                </div>
                <div className="card-content">
                  <div className="card-meta">
                    <span className="category">{categories.find(cat => cat.id === article.category)?.name}</span>
                    <span className="read-time">{article.readTime}</span>
                  </div>
                  <h4 className="card-title">{article.title}</h4>
                  <p className="card-excerpt">{article.excerpt}</p>
                  <div className="card-footer">
                    <div className="author-info">
                      <span className="author">{article.author}</span>
                      <span className="date">{new Date(article.date).toLocaleDateString()}</span>
                    </div>
                    <button className="read-more-btn">Read More →</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <h3 className="filter-title">Browse by Category</h3>
          <div className="category-buttons">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? "active" : ""}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="articles-section">
          <h3 className="articles-title">
            {selectedCategory === "all" ? "All Articles" : categories.find(cat => cat.id === selectedCategory)?.name}
          </h3>
          <div className="articles-grid">
            {filteredArticles.map((article) => (
              <article key={article.id} className="article-card">
                <div className="article-image">
                  <span className="image-icon">{article.image}</span>
                </div>
                <div className="article-content">
                  <div className="article-meta">
                    <span className="category">{categories.find(cat => cat.id === article.category)?.name}</span>
                    <span className="read-time">{article.readTime}</span>
                  </div>
                  <h4 className="article-title">{article.title}</h4>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <div className="article-tags">
                    {article.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="article-footer">
                    <div className="author-info">
                      <span className="author">{article.author}</span>
                      <span className="date">{new Date(article.date).toLocaleDateString()}</span>
                    </div>
                    <button className="read-more-btn">Read More →</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-card">
            <div className="newsletter-content">
              <h3 className="newsletter-title">Stay Updated</h3>
              <p className="newsletter-description">
                Get the latest health articles and expert insights delivered to your inbox
              </p>
              <div className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="newsletter-input"
                />
                <button className="btn btn-primary">Subscribe</button>
              </div>
            </div>
            <div className="newsletter-image">
              <span className="newsletter-icon">📧</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthArticles;
