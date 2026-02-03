# Complete Step-by-Step Guide: Finding Your Folder and Running the App

This guide will walk you through EVERY single step, including how to find your folder.

---

## PART 1: Finding Your Project Folder

### Step 1.1: Open Finder (Your File Manager)

1. **Look at the bottom of your screen** - you'll see a row of icons (this is called the "Dock")
2. **Find the blue and white face icon** - that's Finder
3. **Click on it** - Finder will open (it's like Windows Explorer if you've used Windows)

**OR** you can press `Command + Space` (hold Command key, press Space), type "Finder", and press Enter.

### Step 1.2: Navigate to Your User Folder

Your project is in: `/Users/01053929/Curosor`

Let's find it step by step:

1. **In Finder, look at the left sidebar**
   - You should see "Favorites" section at the top
   - Look for your username folder (it might say "01053929" or your Mac username)

2. **Click on your username folder** (or "01053929")
   - This opens `/Users/01053929/`

3. **Look for a folder called "Curosor"** (note: it might be spelled "Cursor" - check both)
   - If you see it, double-click to open it
   - You should see files like: `package.json`, `app`, `components`, `README.md`

**Can't find it?** Let's use Terminal to find it (see Part 2).

---

## PART 2: Using Terminal to Find and Navigate to Your Folder

### Step 2.1: Open Terminal

**Method 1: Using Spotlight Search**
1. Press `Command + Space` (hold Command, press Space)
2. Type: `Terminal`
3. Press Enter
4. A black or white window will open - that's Terminal!

**Method 2: Using Finder**
1. Open Finder
2. Click "Applications" in the left sidebar
3. Open the "Utilities" folder
4. Find "Terminal" (it has a black icon with `>_` symbol)
5. Double-click to open it

### Step 2.2: Understanding Terminal

When Terminal opens, you'll see something like:
```
Last login: Mon Jan 26 10:30:45 on ttys000
yourname@yourmac ~ %
```

This is called the "command prompt". The `~` means you're in your home folder.

### Step 2.3: Check Where You Are

1. **Type this command** (type exactly as shown, then press Enter):
   ```bash
   pwd
   ```

2. **What you'll see:**
   - Something like: `/Users/01053929` or `/Users/yourname`
   - This tells you your current location

**What does `pwd` mean?** "Print Working Directory" - it shows where you are.

### Step 2.4: List Files in Current Folder

1. **Type this command and press Enter:**
   ```bash
   ls
   ```

2. **What you'll see:**
   - A list of folders and files in your current location
   - Look for "Curosor" or "Cursor" in the list

**What does `ls` mean?** "List" - it shows what's in the current folder.

### Step 2.5: Navigate to Your Project Folder

**Option A: If you see "Curosor" in the list:**

1. **Type this command and press Enter:**
   ```bash
   cd Curosor
   ```

2. **Verify you're in the right place:**
   ```bash
   pwd
   ```
   - Should show: `/Users/01053929/Curosor`

3. **List files to confirm:**
   ```bash
   ls
   ```
   - You should see: `package.json`, `app`, `components`, `README.md`, etc.

**Option B: If you don't see "Curosor" in the list:**

Let's search for it:

1. **Type this command and press Enter:**
   ```bash
   find ~ -name "Curosor" -type d 2>/dev/null
   ```
   - This searches your home folder for a folder named "Curosor"
   - Wait a few seconds - it might take a moment

2. **If it finds something**, it will show the path, like:
   ```
   /Users/01053929/Curosor
   ```

3. **Then navigate to it:**
   ```bash
   cd /Users/01053929/Curosor
   ```

**Option C: If you still can't find it, let's check the exact path:**

1. **Type this command:**
   ```bash
   ls -la ~ | grep -i cursor
   ```
   - This looks for anything with "cursor" in the name (case-insensitive)

2. **Or check if it's in a different location:**
   ```bash
   ls -la /Users/01053929/
   ```
   - This lists everything in that folder

### Step 2.6: Verify You're in the Right Folder

Once you've navigated to the folder, verify:

1. **Check your location:**
   ```bash
   pwd
   ```
   - Should show: `/Users/01053929/Curosor`

2. **List files:**
   ```bash
   ls
   ```
   - You MUST see these files/folders:
     - `package.json` ✅
     - `app` (folder) ✅
     - `components` (folder) ✅
     - `README.md` ✅
     - `lib` (folder) ✅

**If you see these files, you're in the right place!** ✅

**If you DON'T see these files, you're in the wrong folder.** Try:
- Go back: `cd ..` (goes up one folder)
- Try again: `cd Curosor` or `cd /Users/01053929/Curosor`

---

## PART 3: Installing Node.js (If Not Already Installed)

### Step 3.1: Check if Node.js is Installed

1. **In Terminal, type:**
   ```bash
   node --version
   ```
   - Press Enter

2. **What you'll see:**
   - ✅ **If installed:** `v20.x.x` or `v24.x.x` (some version number)
   - ❌ **If NOT installed:** `command not found: node`

### Step 3.2: Install Node.js (If Needed)

**If you got "command not found":**

1. **Open your web browser** (Safari, Chrome, Firefox)

2. **Go to:** https://nodejs.org/

3. **You'll see two big green buttons:**
   - One says "LTS" (Long Term Support) - **CLICK THIS ONE**
   - One says "Current" - ignore this one

4. **It will download a file** - look at the bottom of your browser or in Downloads folder
   - File name will be like: `node-v20.x.x.pkg`

5. **Open the downloaded file:**
   - Click it in your browser's download bar, OR
   - Go to Downloads folder and double-click it

6. **Installation window opens:**
   - Click "Continue" button
   - Click "Continue" again
   - Click "Agree" (to accept terms)
   - Click "Install" (you'll need to enter your Mac password)
   - Wait for installation (takes 1-2 minutes)
   - Click "Close" when done

7. **IMPORTANT: Close Terminal completely and reopen it**
   - Press `Command + Q` to quit Terminal
   - Open Terminal again (Command + Space, type "Terminal")

8. **Verify installation:**
   ```bash
   node --version
   ```
   - Should now show a version number ✅

---

## PART 4: Installing Project Dependencies

### Step 4.1: Make Sure You're in the Right Folder

1. **In Terminal, type:**
   ```bash
   pwd
   ```
   - Should show: `/Users/01053929/Curosor`

2. **If not, navigate there:**
   ```bash
   cd /Users/01053929/Curosor
   ```

### Step 4.2: Install Dependencies

1. **Type this command:**
   ```bash
   npm install
   ```

2. **Press Enter**

3. **What happens:**
   - You'll see lots of text scrolling by
   - It's downloading packages (this is normal!)
   - It might take 1-2 minutes
   - You'll see lines like:
     ```
     added 500 packages, and audited 501 packages in 45s
     ```

4. **When it's done:**
   - You'll see your command prompt again (the `%` or `$` symbol)
   - No errors = success! ✅

**If you see errors:**
- Make sure you're in the right folder (`pwd` should show `/Users/01053929/Curosor`)
- Make sure you have internet connection
- Try running `npm install` again

---

## PART 5: Starting the App

### Step 5.1: Start the Development Server

1. **Make sure you're in the project folder:**
   ```bash
   pwd
   ```
   - Should show: `/Users/01053929/Curosor`

2. **Type this command:**
   ```bash
   npm run dev
   ```

3. **Press Enter**

4. **What you'll see:**
   ```
   ▲ Next.js 14.x.x
   - Local:        http://localhost:3000
   - Ready in 2.3s
   ```

5. **IMPORTANT: Keep Terminal open!**
   - The app is running in Terminal
   - Don't close Terminal while using the app
   - To stop it later: Press `Ctrl + C` (hold Control, press C)

### Step 5.2: Open the App in Your Browser

1. **Open your web browser** (Safari, Chrome, Firefox, etc.)

2. **Click in the address bar** (at the top where URLs go)

3. **Type exactly:**
   ```
   http://localhost:3000
   ```

4. **Press Enter**

5. **You should see:**
   - The Minimal Hub app
   - Two tabs: "Docs" and "Prototypes"
   - Instructions if it's your first time

**If you see an error:**
- Make sure Terminal is still running `npm run dev`
- Make sure you typed `http://localhost:3000` correctly
- Try refreshing the page (Command + R)

---

## PART 6: Using the App

### Creating Your First Doc:

1. **Click the "Docs" tab** (at the top)

2. **Click "+ New Doc"** (blue button in the left sidebar)

3. **A new document opens** - start typing!

4. **Try this markdown:**
   ```markdown
   # My First Document
   
   This is **bold** text.
   
   - Item one
   - Item two
   ```

5. **Click "Preview"** to see how it looks

6. **Click "Edit"** to go back to editing

### Creating Your First Prototype:

1. **Click the "Prototypes" tab** (at the top)

2. **Click "+ New Prototype"** (blue button in the left sidebar)

3. **You'll see example code** - you can edit it or leave it as is

4. **Click "View Route"** (green button at the top)

5. **A new tab opens** showing your prototype!

6. **Copy the URL** from the address bar to share it

---

## Troubleshooting: "Folder Not Found"

### If you can't find the Curosor folder:

**Option 1: Check if it's named differently**
```bash
ls ~ | grep -i cur
```
- This shows anything with "cur" in the name

**Option 2: Search your entire Mac**
```bash
find /Users -name "*urosor*" -type d 2>/dev/null
```
- This searches for folders with "urosor" in the name
- Might take a minute

**Option 3: Check if you're in the right user folder**
```bash
whoami
```
- Shows your username
- Then check: `ls /Users/01053929/`

**Option 4: The folder might be on Desktop**
```bash
ls ~/Desktop
```
- Check if "Curosor" is on your Desktop

**Option 5: Check Documents folder**
```bash
ls ~/Documents
```

---

## Quick Reference: All Commands in Order

Here are ALL the commands you need, in order:

```bash
# 1. Check where you are
pwd

# 2. List files in current folder
ls

# 3. Navigate to project folder
cd /Users/01053929/Curosor

# 4. Verify you're in the right place
pwd
ls

# 5. Check if Node.js is installed
node --version

# 6. Install dependencies (first time only)
npm install

# 7. Start the app
npm run dev

# 8. Then open http://localhost:3000 in your browser
```

---

## Visual Guide: What Terminal Looks Like

When you open Terminal, you'll see something like this:

```
Last login: Mon Jan 26 10:30:45 on ttys000
yourname@yourmac ~ %
```

The `~` means you're in your home folder (`/Users/yourname`).

After typing `cd /Users/01053929/Curosor`, you'll see:

```
yourname@yourmac Curosor %
```

The `Curosor` means you're now in the Curosor folder.

After typing `ls`, you'll see:

```
app              components       lib
BEGINNER_GUIDE.md  HOW_IT_WORKS.md  package.json
README.md        SETUP.md        tsconfig.json
```

These are your project files!

---

## Still Stuck?

If you're still having trouble:

1. **Tell me what you see when you type `pwd`**
2. **Tell me what you see when you type `ls`**
3. **Tell me any error messages you see**

I can help you figure out exactly where your folder is!
