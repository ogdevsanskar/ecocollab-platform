#!/usr/bin/env python3
"""
Robust ML server startup script for EcoCollab
"""
import uvicorn
import signal
import sys
import os
from pathlib import Path

def signal_handler(sig, frame):
    print('\n🛑 Gracefully shutting down ML server...')
    sys.exit(0)

def main():
    # Set up signal handlers
    signal.signal(signal.SIGINT, signal_handler)
    signal.signal(signal.SIGTERM, signal_handler)
    
    # Set working directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    print("🚀 Starting EcoCollab ML Server (Demo Mode)")
    print("📊 Using intelligent feature-based predictions")
    print("🎯 Server will be available at http://localhost:8080")
    print("📖 API docs at http://localhost:8080/docs")
    print("⚡ Press Ctrl+C to stop the server")
    print("-" * 50)
    
    try:
        # Start the server with proper configuration
        uvicorn.run(
            "main_demo:app",
            host="0.0.0.0",
            port=8080,
            reload=False,
            log_level="info",
            access_log=True,
        )
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"\n❌ Server error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
