#!/usr/bin/env python3
"""
Frontend startup script for the AI HealthBot React application.
"""

import os
import subprocess
from pathlib import Path

def main():
    # Get the frontend directory
    backend_dir = Path(__file__).parent.absolute()
    frontend_dir = backend_dir.parent / "frontend"
    
    print(f"🚀 Starting AI HealthBot React frontend from: {frontend_dir}")
    
    # Check if frontend directory exists
    if not frontend_dir.exists():
        print(f"❌ Frontend directory not found: {frontend_dir}")
        return 1
    
    # Change to frontend directory
    os.chdir(frontend_dir)
    print(f"📁 Changed directory to: {os.getcwd()}")
    
    # Check if package.json exists
    if not (frontend_dir / "package.json").exists():
        print("❌ package.json not found in frontend directory")
        return 1
    
    # Install dependencies first
    try:
        print("🔧 Installing/updating dependencies...")
        result = subprocess.run(["npm", "install"], check=True, capture_output=True, text=True)
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"⚠️ Warning: npm install had issues: {e}")
        print("Continuing anyway...")
    except FileNotFoundError:
        print("❌ npm not found. Please install Node.js and npm")
        return 1
    
    # Start npm dev server
    try:
        print("🌐 Starting React development server...")
        print("Frontend will be available at: http://localhost:3000")
        print("Backend API is running at: http://127.0.0.1:8000")
        print("")
        subprocess.run(["npm", "start"], check=True)
    except subprocess.CalledProcessError as e:
        print(f"❌ Error starting frontend: {e}")
        return 1
    except KeyboardInterrupt:
        print("\n👋 Frontend stopped by user")
    except FileNotFoundError:
        print("❌ npm not found. Please install Node.js and npm")
        return 1
    
    return 0

if __name__ == "__main__":
    import sys
    sys.exit(main())