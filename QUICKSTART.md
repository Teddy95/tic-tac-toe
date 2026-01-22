# 🚀 Quick Start Guide

**Want to play Tic Tac Toe right now? Follow these simple steps!**

## For Windows Users

1. Make sure you have Python installed:
   - Open Command Prompt (press `Windows + R`, type `cmd`, press Enter)
   - Type: `python --version`
   - If you see a version number (like "Python 3.x.x"), you're good to go!
   - If not, download Python from: https://www.python.org/downloads/
     - **Important:** Check "Add Python to PATH" during installation!

2. Navigate to the game folder:
   ```cmd
   cd path\to\tic-tac-toe
   ```

3. Double-click `start.bat` or run:
   ```cmd
   start.bat
   ```

4. Your browser will automatically open to `http://localhost:8000`

5. Enjoy playing! Press `Ctrl+C` in the terminal to stop the game.

---

## For macOS / Linux Users

1. Make sure you have Python installed:
   - Open Terminal
   - Type: `python3 --version`
   - Most systems have Python pre-installed
   - If not:
     - **macOS**: `brew install python3`
     - **Ubuntu/Debian**: `sudo apt-get install python3`
     - **Fedora**: `sudo dnf install python3`

2. Navigate to the game folder:
   ```bash
   cd path/to/tic-tac-toe
   ```

3. Run the start script:
   ```bash
   ./start.sh
   ```

4. Open your browser to `http://localhost:8000`

5. Enjoy playing! Press `Ctrl+C` in the terminal to stop the game.

---

## 🎮 How to Play

1. **The game starts with Player X**
2. **Click any empty cell** to place your mark
3. **Take turns** - X and O alternate
4. **Win by getting 3 in a row** (horizontal, vertical, or diagonal)
5. **Click "New Game"** to play again (keeps your score)
6. **Click "Reset Scores"** to start fresh

---

## 🌐 Change Language

Click the flag button (🇩🇪/🇬🇧) at the top to switch between German and English!

---

## ❓ Troubleshooting

### "Python is not recognized"
- You need to install Python: https://www.python.org/downloads/
- Make sure to check "Add Python to PATH" during installation

### "Build files not found"
- You need to build the project first:
  ```bash
  npm install
  npm run build
  ```

### Port 8000 is already in use
- Change the port in the start script, or stop the other application using port 8000

### The game doesn't load
- Make sure your firewall allows local connections
- Try opening `http://localhost:8000` manually in your browser

---

## 💻 For Developers

If you want to modify the game or run it in development mode, check out the full [README.md](README.md) for detailed instructions.

---

**Have fun playing! 🎉**
