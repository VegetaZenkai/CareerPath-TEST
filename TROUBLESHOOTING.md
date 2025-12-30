# Troubleshooting Guide

## If you can't see anything:

### 1. Check the URL
Make sure you're going to: **http://localhost:5173**

NOT `file:///` or opening `index.html` directly.

### 2. Check Browser Console
Press `F12` or `Right-click → Inspect` to open Developer Tools, then:
- Go to the **Console** tab
- Look for any red error messages
- Share any errors you see

### 3. What you should see:
- A **black/dark background** (this is normal!)
- A **3D animated background** (may take a few seconds to load)
- White text and glass-morphism cards
- A sidebar on the left with navigation icons

### 4. If it's completely blank:
- Check if the dev server is running (you should see output in terminal)
- Try refreshing the page (Ctrl+R or F5)
- Try a hard refresh (Ctrl+Shift+R or Ctrl+F5)
- Check if JavaScript is enabled in your browser

### 5. Common Issues:

**Port already in use:**
- If port 5173 is busy, Vite will use the next available port
- Check the terminal output for the actual URL

**CORS errors:**
- The 3D background iframe might be blocked
- This won't break the site, just the background animation

**Module not found errors:**
- Make sure all files are saved
- Try stopping the server (Ctrl+C) and running `npm run dev` again


