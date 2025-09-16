# Gemini AI Setup

## Getting Your API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## Setting Up the Environment

### Option 1: Environment Variable (Recommended)
```bash
export GEMINI_API_KEY="your_api_key_here"
```

### Option 2: .env File
Create a `.env` file in the backend directory:
```
GEMINI_API_KEY=your_api_key_here
```

### Option 3: Direct in Code (Not Recommended for Production)
You can temporarily set the API key directly in `main.py`:
```python
GEMINI_API_KEY = "your_api_key_here"
```

## Testing the Setup

1. Start the backend server
2. Send a chat message
3. Check the response for `"ai_provider": "gemini"` to confirm it's working

## Fallback Behavior

If no API key is provided, the system will automatically fall back to the local health database responses.
