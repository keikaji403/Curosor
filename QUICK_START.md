# Quick Start Guide - Copy These Commands

## Step 1: Press Enter After Typing `pwd`

You've typed `pwd` - now **press Enter** (the big key on the right side of your keyboard).

You should see something like: `/Users/01053929`

---

## Step 2: Navigate to Your Project Folder

After you see the output from `pwd`, type this command and press Enter:

```bash
cd /Users/01053929/Curosor
```

**Important:** Type it exactly as shown, then press Enter.

---

## Step 3: Verify You're in the Right Place

Type this and press Enter:

```bash
pwd
```

You should see: `/Users/01053929/Curosor`

Then type this and press Enter:

```bash
ls
```

You should see files like: `package.json`, `app`, `components`, `README.md`

---

## Step 4: Install Dependencies (First Time Only)

Type this and press Enter:

```bash
npm install
```

Wait 1-2 minutes. You'll see lots of text scrolling. When it's done, you'll see your prompt again.

---

## Step 5: Start the App

Type this and press Enter:

```bash
npm run dev
```

Wait a few seconds. You should see:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
- Ready in 2.3s
```

---

## Step 6: Open in Browser

1. Open your web browser (Safari, Chrome, etc.)
2. Type in the address bar: `http://localhost:3000`
3. Press Enter
4. You should see your app!

---

## All Commands in Order (Copy One at a Time)

```bash
cd /Users/01053929/Curosor
```

```bash
pwd
```

```bash
ls
```

```bash
npm install
```

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.
