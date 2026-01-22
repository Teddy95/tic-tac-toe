@echo off
REM ============================================
REM Tic Tac Toe - Start Script for Windows
REM ============================================
echo.
echo ========================================
echo   Starting Tic Tac Toe Game...
echo ========================================
echo.

REM Check if dist folder exists
if not exist "dist\index.html" (
    echo ERROR: Build files not found!
    echo Please run 'npm install' and 'npm run build' first.
    echo.
    pause
    exit /b 1
)

REM Check for Python 3
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    python --version 2>&1 | findstr /R "Python 3" >nul
    if %ERRORLEVEL% EQU 0 (
        echo Starting server with Python 3...
        echo.
        echo ========================================
        echo   Game is running at:
        echo   http://localhost:8000
        echo ========================================
        echo.
        echo Opening browser in 2 seconds...
        echo Press Ctrl+C to stop the server
        echo.
        REM Open browser after a short delay
        start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:8000"
        cd dist
        python -m http.server 8000
        exit /b 0
    )
)

REM Check for Python (might be Python 3 but command is 'python')
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Starting server with Python...
    echo.
    echo ========================================
    echo   Game is running at:
    echo   http://localhost:8000
    echo ========================================
    echo.
    echo Opening browser in 2 seconds...
    echo Press Ctrl+C to stop the server
    echo.
    REM Open browser after a short delay
    start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:8000"
    cd dist
    python -m http.server 8000
    exit /b 0
)

REM Check for Python 3 explicit command
where python3 >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Starting server with Python 3...
    echo.
    echo ========================================
    echo   Game is running at:
    echo   http://localhost:8000
    echo ========================================
    echo.
    echo Opening browser in 2 seconds...
    echo Press Ctrl+C to stop the server
    echo.
    REM Open browser after a short delay
    start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:8000"
    cd dist
    python3 -m http.server 8000
    exit /b 0
)

REM No Python found
echo ERROR: Python is not installed or not in PATH!
echo.
echo Please install Python from: https://www.python.org/downloads/
echo Make sure to check "Add Python to PATH" during installation.
echo.
echo Alternatively, you can:
echo 1. Install Node.js and run: npm install ^&^& npm run dev
echo 2. Open dist\index.html directly in your browser (may have limitations)
echo.
pause
exit /b 1
