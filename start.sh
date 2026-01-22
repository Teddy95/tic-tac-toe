#!/bin/bash
# ============================================
# Tic Tac Toe - Start Script for Linux/macOS
# ============================================

echo ""
echo "========================================"
echo "  Starting Tic Tac Toe Game..."
echo "========================================"
echo ""

# Check if dist folder exists
if [ ! -f "dist/index.html" ]; then
    echo "ERROR: Build files not found!"
    echo "Please run 'npm install' and 'npm run build' first."
    echo ""
    exit 1
fi

# Function to open browser
open_browser() {
    sleep 2
    if command -v xdg-open &> /dev/null; then
        # Linux
        xdg-open http://localhost:8000 &> /dev/null &
    elif command -v open &> /dev/null; then
        # macOS
        open http://localhost:8000 &> /dev/null &
    elif command -v wslview &> /dev/null; then
        # WSL
        wslview http://localhost:8000 &> /dev/null &
    fi
}

# Check for Python 3
if command -v python3 &> /dev/null; then
    echo "Starting server with Python 3..."
    echo ""
    echo "========================================"
    echo "  Game is running at:"
    echo "  http://localhost:8000"
    echo "========================================"
    echo ""
    echo "Opening browser in 2 seconds..."
    echo "Press Ctrl+C to stop the server"
    echo ""
    # Open browser in background
    open_browser &
    cd dist
    python3 -m http.server 8000
    exit 0
fi

# Check for Python (might be Python 3)
if command -v python &> /dev/null; then
    # Check Python version
    PYTHON_VERSION=$(python --version 2>&1 | grep -o "Python 3")
    if [ ! -z "$PYTHON_VERSION" ]; then
        echo "Starting server with Python..."
        echo ""
        echo "========================================"
        echo "  Game is running at:"
        echo "  http://localhost:8000"
        echo "========================================"
        echo ""
        echo "Opening browser in 2 seconds..."
        echo "Press Ctrl+C to stop the server"
        echo ""
        # Open browser in background
        open_browser &
        cd dist
        python -m http.server 8000
        exit 0
    else
        echo "WARNING: Python 2 detected. Python 3 is recommended."
        echo "Attempting to start server anyway..."
        echo ""
        echo "========================================"
        echo "  Game is running at:"
        echo "  http://localhost:8000"
        echo "========================================"
        echo ""
        echo "Opening browser in 2 seconds..."
        echo "Press Ctrl+C to stop the server"
        echo ""
        # Open browser in background
        open_browser &
        cd dist
        python -m SimpleHTTPServer 8000
        exit 0
    fi
fi

# No Python found
echo "ERROR: Python is not installed!"
echo ""
echo "Please install Python:"
echo "  - macOS: brew install python3"
echo "  - Ubuntu/Debian: sudo apt-get install python3"
echo "  - Fedora: sudo dnf install python3"
echo "  - Or download from: https://www.python.org/downloads/"
echo ""
echo "Alternatively, you can:"
echo "  1. Install Node.js and run: npm install && npm run dev"
echo "  2. Open dist/index.html directly in your browser (may have limitations)"
echo ""
exit 1
