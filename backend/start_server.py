#!/usr/bin/env python3
"""
Server startup script for the AI HealthBot backend.
This script ensures the correct Python path and starts the uvicorn server.
"""

import os
import sys
import subprocess
from pathlib import Path

def main():
    # Get the backend directory
    backend_dir = Path(__file__).parent.absolute()
    
    # Add backend directory to Python path
    sys.path.insert(0, str(backend_dir))
    
    # Change to backend directory
    os.chdir(backend_dir)
    
    print(f"🚀 Starting AI HealthBot server from: {backend_dir}")
    print(f"🔧 Python path includes: {backend_dir}")
    
    # Test import first
    try:
        from app.main import app
        print("✅ Successfully imported app.main")
    except ImportError as e:
        print(f"❌ Failed to import app.main: {e}")
        return 1
    
    # Start uvicorn server
    try:
        import uvicorn
        print("🌐 Starting uvicorn server on http://127.0.0.1:8000")
        uvicorn.run(
            "app.main:app",
            host="127.0.0.1",
            port=8000,
            reload=True,
            reload_dirs=[str(backend_dir)]
        )
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        return 1
    
    return 0

if __name__ == "__main__":
    sys.exit(main())