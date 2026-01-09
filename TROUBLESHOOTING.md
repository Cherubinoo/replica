# Troubleshooting - Localhost Access Issues

If you're unable to access the application on localhost, try these steps:

## 1. Install Dependencies
Make sure all dependencies are installed:
```bash
npm install
```

## 2. Start Development Server
```bash
npm run dev
```

The server should start on `http://localhost:3000`

## 3. Check Port Availability
If port 3000 is already in use, Vite will automatically try the next available port. Check the terminal output for the actual URL.

## 4. Try Alternative URLs
- `http://localhost:3000`
- `http://127.0.0.1:3000`
- Check terminal output for the actual port number

## 5. Clear Browser Cache
- Clear browser cache and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## 6. Check Browser Console
Open browser DevTools (F12) and check the Console tab for any errors.

## 7. Check Terminal Output
Look for any error messages in the terminal where you ran `npm run dev`

## 8. Verify Node.js Version
Make sure you have Node.js 16+ installed:
```bash
node --version
```

## 9. Restart Development Server
Stop the server (Ctrl+C) and restart:
```bash
npm run dev
```

## 10. Check Firewall/Antivirus
Sometimes firewall or antivirus software can block localhost connections.

