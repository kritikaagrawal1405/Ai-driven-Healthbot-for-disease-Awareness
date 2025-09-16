import React, { useState } from "react";
import "./MedicalAnalysis.css";

export default function MedicalAnalysis() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisType, setAnalysisType] = useState("general");
  const [language, setLanguage] = useState("english");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:8000";
  const browserApiUrl = apiUrl.replace("http://backend:", "http://localhost:");

  const handleFileSelect = (file) => {
    if (file) {
      setSelectedFile(file);
      setError(null);
      setAnalysisResult(null);
      
      // Auto-detect analysis type based on filename
      const fileName = file.name.toLowerCase();
      if (fileName.includes('xray') || fileName.includes('x-ray')) {
        setAnalysisType('xray');
      } else if (fileName.includes('ct') || fileName.includes('ct-scan')) {
        setAnalysisType('ct_scan');
      } else if (fileName.includes('mri')) {
        setAnalysisType('mri');
      }
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const analyzeFile = async () => {
    if (!selectedFile) {
      setError("Please select a file to analyze");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('analysis_type', analysisType);
      formData.append('language', language);

      let endpoint = '';
      if (selectedFile.type.startsWith('image/')) {
        endpoint = '/analyze/medical-image';
      } else if (selectedFile.type === 'application/pdf') {
        endpoint = '/analyze/medical-report';
      } else {
        throw new Error('Unsupported file type');
      }

      const response = await fetch(`${browserApiUrl}${endpoint}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Analysis failed');
      }

      const result = await response.json();
      setAnalysisResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearAnalysis = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
    setError(null);
    setAnalysisType("general");
  };

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) {
      return '🖼️';
    } else if (fileType === 'application/pdf') {
      return '📄';
    }
    return '📁';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="medical-analysis-container">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-title">Medical Image & Report Analysis</h1>
            <p className="page-subtitle">
              Upload X-rays, CT scans, MRI images, or medical reports for AI-powered analysis
            </p>
            <div className="page-breadcrumb">
              <span>Home</span>
              <span>→</span>
              <span>Medical Analysis</span>
            </div>
          </div>
        </div>
      </div>

      <div className="analysis-wrapper">
        {/* Upload Section */}
        <div className="upload-section">
          <div className="upload-header">
            <h3>📁 Upload Medical File</h3>
            <p>Supported formats: JPEG, PNG, WebP (images) and PDF (reports)</p>
          </div>

          <div
            className={`upload-area ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="upload-content">
              <div className="upload-icon">📤</div>
              <h4>Drag & Drop your file here</h4>
              <p>or</p>
              <label htmlFor="file-input" className="upload-button">
                Choose File
              </label>
              <input
                id="file-input"
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileInput}
                style={{ display: 'none' }}
              />
            </div>
          </div>

          {/* File Info */}
          {selectedFile && (
            <div className="file-info">
              <div className="file-details">
                <span className="file-icon">{getFileIcon(selectedFile.type)}</span>
                <div className="file-meta">
                  <h4>{selectedFile.name}</h4>
                  <p>{formatFileSize(selectedFile.size)} • {selectedFile.type}</p>
                </div>
                <button className="remove-file" onClick={clearAnalysis}>
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Analysis Options */}
          {selectedFile && selectedFile.type.startsWith('image/') && (
            <div className="analysis-options">
              <div className="option-group">
                <label htmlFor="analysis-type">Analysis Type:</label>
                <select
                  id="analysis-type"
                  value={analysisType}
                  onChange={(e) => setAnalysisType(e.target.value)}
                >
                  <option value="general">General Medical Image</option>
                  <option value="xray">X-Ray</option>
                  <option value="ct_scan">CT Scan</option>
                  <option value="mri">MRI</option>
                </select>
              </div>
            </div>
          )}

          <div className="language-option">
            <label htmlFor="language-select">Language:</label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="english">English</option>
              <option value="hindi">हिन्दी (Hindi)</option>
            </select>
          </div>

          {/* Analyze Button */}
          <button
            className={`analyze-button ${isAnalyzing ? 'analyzing' : ''}`}
            onClick={analyzeFile}
            disabled={!selectedFile || isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <span className="spinner"></span>
                Analyzing...
              </>
            ) : (
              <>
                🔍 Analyze Medical File
              </>
            )}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-message">
            <h4>❌ Error</h4>
            <p>{error}</p>
          </div>
        )}

        {/* Analysis Results */}
        {analysisResult && (
          <div className="analysis-results">
            <div className="results-header">
              <h3>🔍 Analysis Results</h3>
              <div className="results-meta">
                <span className="file-name">{analysisResult.file_name}</span>
                <span className="analysis-type">{analysisResult.analysis_type}</span>
                <span className="ai-provider">Powered by {analysisResult.ai_provider}</span>
              </div>
            </div>

            <div className="analysis-content">
              <div 
                className="analysis-text"
                dangerouslySetInnerHTML={{
                  __html: analysisResult.analysis.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                }}
              />
            </div>

            <div className="disclaimer">
              <p>{analysisResult.disclaimer}</p>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="help-section">
          <h4>💡 How it works</h4>
          <div className="help-steps">
            <div className="step">
              <span className="step-number">1</span>
              <p>Upload your medical image (X-ray, CT scan, MRI) or PDF report</p>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <p>Select the appropriate analysis type for images</p>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <p>Choose your preferred language for the analysis</p>
            </div>
            <div className="step">
              <span className="step-number">4</span>
              <p>Get AI-powered analysis with findings and recommendations</p>
            </div>
          </div>
          
          <div className="important-notes">
            <h5>⚠️ Important Notes:</h5>
            <ul>
              <li>This analysis is for informational purposes only</li>
              <li>Always consult with qualified healthcare professionals</li>
              <li>Do not use this as a substitute for professional medical diagnosis</li>
              <li>For urgent medical concerns, contact emergency services immediately</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
