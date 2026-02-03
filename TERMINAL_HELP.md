# Terminal Help: When Commands Don't Work

## Problem: "Nothing happens when I type pwd"

### Step 1: Make Sure You Press Enter

When you type a command in Terminal, you MUST press Enter for it to run.

1. **Type:** `pwd`
2. **Press the Enter key** (also called Return key - it's the big key on the right side of your keyboard)
3. **Then** you'll see the output

### Step 2: What You Should See

After typing `pwd` and pressing Enter, you should see something like:

```
/Users/01053929
```

or

```
/Users/yourname
```

This is your current location.

### Step 3: If Still Nothing Happens

**Check 1: Are you in Terminal?**

- Terminal is a black or white window
- It should have text like: `yourname@yourmac ~ %` or `yourname@yourmac ~ $`
- If you don't see this, you might be typing in the wrong place

**Check 2: Is Terminal frozen?**

- Try typing something random like `test` and press Enter
- If nothing happens, Terminal might be frozen
- Close Terminal (Command + Q) and open it again

**Check 3: Is the cursor blinking?**

- You should see a blinking cursor (like `|` or `_`) where you type
- If you don't see a blinking cursor, click in the Terminal window

### Step 4: Try These Commands to Test Terminal

Type each one and press Enter:

```bash
echo hello
```

You should see: `hello`

```bash
date
```

You should see today's date

```bash
whoami
```

You should see your username

If these don't work, Terminal might not be working properly.

---

## Visual Guide: What Terminal Should Look Like

When Terminal opens, you should see:

```
Last login: Mon Jan 26 10:30:45 on ttys000
yourname@yourmac ~ %
```

The `%` or `$` at the end is called the "prompt" - it means Terminal is ready for commands.

When you type `pwd` and press Enter:

```
yourname@yourmac ~ % pwd
/Users/01053929
yourname@yourmac ~ %
```

Notice:
- You type `pwd` and press Enter
- Terminal shows `/Users/01053929` (the output)
- Then shows the prompt again (`%`) - ready for the next command

---

## Common Mistakes

1. **Not pressing Enter** - Commands don't run until you press Enter
2. **Typing in wrong window** - Make sure you're in Terminal, not a text editor
3. **Typo** - Make sure you typed `pwd` exactly (lowercase, no spaces)
4. **Terminal is frozen** - Close and reopen Terminal

---

## Still Not Working?

Try this step by step:

1. **Close Terminal completely**
   - Press `Command + Q` (hold Command, press Q)

2. **Open Terminal again**
   - Press `Command + Space`
   - Type "Terminal"
   - Press Enter

3. **Wait for the prompt**
   - You should see: `yourname@yourmac ~ %`

4. **Type exactly:** `pwd`
   - Make sure it's lowercase
   - No extra spaces

5. **Press Enter** (the big key on the right)

6. **You should see:** `/Users/01053929` or similar

If this still doesn't work, tell me:
- What do you see in Terminal? (Copy/paste the text)
- Is there a blinking cursor?
- What happens when you press Enter?
