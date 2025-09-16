# AI HealthBot API

This is an API-based health information system that provides structured access to health conditions, symptoms, and treatments through a modern web interface.

## Features
- **API-First Architecture**: RESTful API endpoints for health data
- **Structured Health Database**: Comprehensive information about conditions, symptoms, and treatments
- **Interactive Frontend**: React-based chat interface with quick access buttons
- **Real-time API Status**: Live monitoring of API connectivity
- **Responsive Design**: Works on desktop and mobile devices

## API Endpoints

### Health Data
- `GET /conditions` - List all available health conditions
- `GET /conditions/{name}` - Get detailed information about a specific condition
- `GET /symptoms` - List all available symptoms
- `GET /symptoms/{name}` - Get detailed information about a specific symptom
- `GET /treatments` - List all available treatments
- `GET /treatments/{name}` - Get detailed information about a specific treatment

### Search & Utility
- `POST /search` - Search across all health data
- `GET /health` - API health check
- `POST /chat` - Legacy chat endpoint (backward compatibility)

### Categories
- `GET /conditions/category/{category}` - Get conditions by category (respiratory, cardiovascular, etc.)

## Structure
- frontend: React PWA frontend with API integration
- backend: FastAPI backend with structured health database
- model: Sample ML model container
- deploy: Docker Compose + Helm charts

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 16+ (for local development)
- Python 3.9+ (for local development)

### Environment Setup
1. Create a `.env` file in the `deploy` directory:
   ```bash
   cd deploy
   echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
   ```

### Running the Application

1. **Using Docker Compose (Recommended):**
   ```bash
   cd deploy
   docker-compose up --build
   ```
   - Frontend will be available at: http://localhost:3000
   - Backend API will be available at: http://localhost:8000

2. **Deploy with Helm:**
   ```bash
   helm install ai-healthbot ./helm
   ```

### Local Development
1. **Backend:**
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```
