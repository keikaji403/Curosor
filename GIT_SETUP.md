# How to Create a Git Repository

## Option 1: Create a Local Git Repository (On Your Computer)

### Step 1: Navigate to Your Project

```bash
cd /Users/01053929/Curosor
```

### Step 2: Initialize Git

```bash
git init
```

This creates a new Git repository in your project folder.

### Step 3: Add All Files

```bash
git add .
```

This stages all your files for the first commit.

### Step 4: Create Your First Commit

```bash
git commit -m "Initial commit: Minimal Hub app"
```

This saves your first version of the code.

---

## Option 2: Create a Repository on GitHub (Online)

### Step 1: Create Local Repository (Same as Option 1)

```bash
cd /Users/01053929/Curosor
git init
git add .
git commit -m "Initial commit: Minimal Hub app"
```

### Step 2: Create Repository on GitHub

1. **Go to GitHub.com** and sign in (or create an account)
2. **Click the "+" icon** in the top right
3. **Click "New repository"**
4. **Fill in:**
   - Repository name: `minimal-hub` (or whatever you want)
   - Description: "Docs and Prototypes Web App"
   - Choose Public or Private
   - **DON'T** check "Initialize with README" (you already have files)
5. **Click "Create repository"**

### Step 3: Connect Your Local Repository to GitHub

GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/minimal-hub.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Quick Reference: Common Git Commands

```bash
# Check status
git status

# Add files
git add .                    # Add all files
git add filename.js          # Add specific file

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull from GitHub
git pull

# See history
git log
```

---

## Your Project Already Has a .gitignore

Your project includes a `.gitignore` file that excludes:
- `node_modules/` (dependencies - don't need to commit)
- `.next/` (build files)
- Other temporary files

This is good! You don't want to commit these files.

---

## Need Help?

- **Git basics:** https://git-scm.com/doc
- **GitHub guide:** https://guides.github.com
