# Setup Instructions

## Step 1: Install Node.js

If you don't have Node.js installed:

1. **Download Node.js:**
   - Go to https://nodejs.org/
   - Download the **LTS version** (recommended, currently v20+)
   - Choose the macOS installer (.pkg file)

2. **Install:**
   - Open the downloaded `.pkg` file
   - Follow the installation wizard
   - **Important:** Restart your terminal after installation

3. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers (e.g., v20.x.x and 10.x.x)

## Step 2: Install Project Dependencies

Once Node.js is installed, navigate to the project directory and install dependencies:

```bash
cd /Users/01053929/Curosor
npm install
```

This will download all required packages (Next.js, React, etc.). This may take 1-2 minutes.

## Step 3: Run the Development Server

Start the app:

```bash
npm run dev
```

You should see output like:
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

## Step 4: Open in Browser

Open your web browser and go to:
**http://localhost:3000**

You should see the Minimal Hub app with "Docs" and "Prototypes" tabs!

## Troubleshooting

### "command not found: node" or "command not found: npm"
- Node.js is not installed or not in your PATH
- Make sure you restarted your terminal after installing Node.js
- Try installing Node.js again from nodejs.org

### "npm install" fails
- Make sure you have internet connection
- Try deleting `node_modules` folder and `package-lock.json` (if exists), then run `npm install` again

### Port 3000 already in use
- Another app is using port 3000
- Stop that app, or run: `npm run dev -- -p 3001` to use port 3001 instead

### App doesn't load in browser
- Make sure the dev server is running (you should see "Ready" message)
- Try refreshing the page
- Check the terminal for any error messages

## Quick Reference

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```
