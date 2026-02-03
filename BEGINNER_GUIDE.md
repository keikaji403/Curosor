# Beginner's Guide: Running Your Minimal Hub App

This guide will walk you through every step to get your app running, even if you've never used Node.js or Terminal before.

---

## Step 1: Install Node.js (If You Haven't Already)

Node.js is a program that lets you run JavaScript on your computer. You need it to run your Next.js app.

### How to Install Node.js:

1. **Open your web browser** (Chrome, Safari, Firefox, etc.)

2. **Go to:** https://nodejs.org/

3. **Download the LTS version** (it will say something like "LTS" or "Recommended")
   - LTS means "Long Term Support" - it's the stable version
   - The website will automatically detect you're on Mac and show you the Mac installer

4. **Click the download button** - it will download a file like `node-v20.x.x.pkg`

5. **Open the downloaded file** - it should be in your Downloads folder

6. **Follow the installation wizard:**
   - Click "Continue" through the steps
   - Enter your Mac password when asked
   - Wait for it to finish installing
   - Click "Close" when done

7. **IMPORTANT: Restart your Terminal** (or close and reopen it)
   - This is necessary for your computer to recognize Node.js

### Verify Node.js is Installed:

1. **Open Terminal** (you can find it in Applications > Utilities, or search for "Terminal" with Cmd+Space)

2. **Type this command and press Enter:**
   ```bash
   node --version
   ```

3. **You should see something like:** `v20.x.x` or `v24.x.x`
   - If you see a version number, Node.js is installed! ✅
   - If you see "command not found", go back and reinstall Node.js

4. **Also check npm (Node Package Manager):**
   ```bash
   npm --version
   ```
   - You should see something like: `10.x.x`
   - npm comes with Node.js automatically

---

## Step 2: Navigate to Your Project Folder

Your project files are in: `/Users/01053929/Curosor`

### In Terminal:

1. **Copy and paste this command, then press Enter:**
   ```bash
   cd /Users/01053929/Curosor
   ```

2. **Verify you're in the right place:**
   ```bash
   ls
   ```
   - You should see files like `package.json`, `app`, `components`, etc.
   - If you see "No such file or directory", check the path

**What does `cd` mean?** It stands for "change directory" - it moves you to a different folder.

**What does `ls` mean?** It means "list" - it shows you what files are in the current folder.

---

## Step 3: Install Dependencies

Dependencies are code libraries your app needs to work (like React, Next.js, etc.).

### In Terminal (make sure you're in the project folder):

1. **Type this command and press Enter:**
   ```bash
   npm install
   ```

2. **Wait for it to finish** - this might take 1-2 minutes
   - You'll see lots of text scrolling by
   - It's downloading all the packages your app needs
   - When it's done, you'll see something like "added 500 packages"

3. **What you might see:**
   - ✅ Success: "added 500 packages" or similar
   - ❌ Error: If you see errors, make sure you're in the right folder (`/Users/01053929/Curosor`)

**What does `npm install` do?** It reads your `package.json` file and downloads all the code libraries your app needs.

---

## Step 4: Start the Development Server

The development server runs your app locally so you can see it in your browser.

### In Terminal (still in the project folder):

1. **Type this command and press Enter:**
   ```bash
   npm run dev
   ```

2. **Wait a few seconds** - you'll see text like:
   ```
   ▲ Next.js 14.x.x
   - Local:        http://localhost:3000
   - Ready in 2.3s
   ```

3. **Keep Terminal open!** 
   - Don't close Terminal while the app is running
   - The app is running in this window
   - To stop it later, press `Ctrl + C` (hold Control and press C)

**What does `npm run dev` do?** It starts a web server on your computer that runs your app.

---

## Step 5: Open the App in Your Browser

Now you can see your app!

1. **Open your web browser** (Chrome, Safari, Firefox, etc.)

2. **Go to this address:**
   ```
   http://localhost:3000
   ```
   - Type it in the address bar at the top
   - Or copy and paste it

3. **You should see:**
   - The Minimal Hub app
   - Two tabs at the top: "Docs" and "Prototypes"
   - Instructions if you don't have any docs/prototypes yet

**What is `localhost`?** It means "this computer" - it's running on your Mac, not the internet.

**What is `3000`?** It's the port number - think of it like a channel number.

---

## Step 6: Using the App

### Creating Your First Doc:

1. **Click the "Docs" tab** (if not already selected)

2. **Click the "+ New Doc" button** in the sidebar

3. **Start typing markdown:**
   ```markdown
   # My First Document
   
   This is a **bold** statement.
   
   - Item 1
   - Item 2
   ```

4. **Click "Preview"** to see how it looks rendered

5. **Click "Edit"** to go back to editing

6. **Changes save automatically** - you don't need to click save!

### Creating Your First Prototype:

1. **Click the "Prototypes" tab**

2. **Click the "+ New Prototype" button** in the sidebar

3. **You'll see example code** - try editing it:
   ```jsx
   export default function Component() {
     const [count, setCount] = React.useState(0);
     
     return (
       <div className="p-8">
         <h1 className="text-3xl font-bold">Count: {count}</h1>
         <button 
           className="px-4 py-2 bg-blue-600 text-white rounded"
           onClick={() => setCount(count + 1)}
         >
           Click me
         </button>
       </div>
     );
   }
   ```

4. **Click "View Route"** to see your prototype live

5. **Copy the URL** from your browser address bar to share it

---

## Common Issues & Solutions

### Issue: "command not found: node"
**Solution:** Node.js isn't installed or Terminal needs to be restarted
- Reinstall Node.js from nodejs.org
- Restart Terminal after installing

### Issue: "npm install" takes forever or fails
**Solution:** Check your internet connection
- Make sure you're connected to WiFi/internet
- Try again - sometimes it just needs a retry

### Issue: "Port 3000 is already in use"
**Solution:** Something else is using port 3000
- Stop the other app, or
- Run: `npm run dev -- -p 3001` (uses port 3001 instead)

### Issue: App doesn't load in browser
**Solution:** Make sure the dev server is running
- Check Terminal - you should see "Ready" message
- Make sure you're going to `http://localhost:3000`
- Try refreshing the page

### Issue: Changes don't appear
**Solution:** Next.js auto-refreshes, but sometimes you need to:
- Refresh the browser page (Cmd+R)
- Check Terminal for errors

---

## Stopping the App

When you're done working:

1. **Go back to Terminal**

2. **Press `Ctrl + C`** (hold Control, press C)
   - This stops the development server

3. **You'll see:** "Terminated" or similar

4. **Now you can close Terminal** if you want

---

## Starting Again Later

When you want to work on your app again:

1. **Open Terminal**

2. **Navigate to your project:**
   ```bash
   cd /Users/01053929/Curosor
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Open browser to:** `http://localhost:3000`

**Note:** You only need to run `npm install` once (unless you add new dependencies).

---

## Quick Reference Commands

Here are the commands you'll use most:

```bash
# Navigate to project folder
cd /Users/01053929/Curosor

# Install dependencies (first time only)
npm install

# Start the app
npm run dev

# Stop the app (press Ctrl+C)
```

---

## What's Next?

Once your app is running:

1. **Explore the Docs feature** - Create some markdown documents
2. **Try the Prototypes feature** - Build some React components
3. **Read the instructions** - They appear when you first open the app
4. **Experiment!** - Try different markdown syntax and React components

---

## Need Help?

If you get stuck:

1. **Check Terminal for error messages** - They usually tell you what's wrong
2. **Make sure you're in the right folder** - Use `pwd` to see where you are
3. **Verify Node.js is installed** - Use `node --version`
4. **Check the error message** - Google it or ask for help with the specific error

Good luck! You've got this! 🚀
