# Code Analyzer - Troubleshooting Guide for Non-Technical Users

## 🆘 Common Errors & Solutions

This guide helps you fix problems without needing technical knowledge. Find your error below and follow the steps!

---

## ❌ ERROR 1: "Cannot connect to LLM"

### 🔴 What You See
- Message says "Cannot connect to LLM"
- Red error box appears
- "⚠️ Cannot connect to LLM. Please:"

### 🤔 Why This Happens
- Ollama or LM Studio is not running
- Computer went to sleep
- Wrong endpoint address in settings

### ✅ How to Fix

**Option A: Using Ollama (Recommended)**

1. **Open Ollama App**
   - On Windows: Click Ollama icon in system tray (bottom right)
   - On Mac: Click Ollama in menu bar (top right)
   - On Linux: Open terminal and run `ollama run mistral`

2. **Wait for it to start** (give it 10-20 seconds)

3. **Go back to Firefox and click "Test Connection" in Settings**

4. **You should see ✅ Connected!**

**Option B: Using LM Studio**

1. **Open LM Studio app**

2. **Look for "Local Server"** tab at the bottom

3. **Make sure you see "Server is running on http://localhost:1234"**

4. **In Code Analyzer settings:**
   - Change Endpoint to: `http://localhost:1234`
   - Click "Test Connection"

5. **You should see ✅ Connected!**

**Option C: Wrong Endpoint Address**

If you changed the endpoint and now it doesn't work:

1. Click ⚙️ Settings button
2. Look at "LLM Endpoint" field
3. Check if it looks like:
   - `http://localhost:11434` (Ollama default)
   - OR `http://localhost:1234` (LM Studio default)
4. If different, correct it
5. Click "Test Connection"

### 💡 Prevention Tips
- Keep Ollama/LM Studio running while using the extension
- Don't put your computer to sleep
- Write down your endpoint address

---

## ❌ ERROR 2: "Model not found"

### 🔴 What You See
- Error message mentions "model"
- Message says something like "mistral not found"
- Connection test fails

### 🤔 Why This Happens
- Model is not downloaded yet
- Model name in settings is wrong or misspelled
- Using a model that doesn't exist

### ✅ How to Fix

**For Ollama Users:**

1. **Open Command Prompt/Terminal**
   - Windows: Press Windows key + R, type `cmd`, press Enter
   - Mac: Open Terminal (in Applications > Utilities)
   - Linux: Open Terminal

2. **Paste this command:**
   ```
   ollama pull mistral
   ```

3. **Wait for download** (might take 5-30 minutes depending on internet)

4. **You'll see "success" message when done**

5. **Go back to Firefox and test connection**

**For LM Studio Users:**

1. **Open LM Studio**

2. **Click "Search models" on the left**

3. **Search for "mistral"**

4. **Click the blue download button next to Mistral**

5. **Wait for download to complete**

6. **In Code Analyzer settings, make sure Model is: `mistral`**

7. **Click "Test Connection"**

**Alternative Models (Faster/Slower):**

If mistral is too slow:
- Try: `neural-chat` (faster, good quality)
- Or: `orca-mini` (very fast, basic)

If mistral not working:
- Try: `llama2` (slower, high quality)

---

## ❌ ERROR 3: "Code is too long"

### 🔴 What You See
- Error message: "Code is too long (max 50KB)"
- Can't analyze your code

### 🤔 Why This Happens
- You're trying to analyze too much code at once
- Entire file instead of a function

### ✅ How to Fix

**Easy Solution:**

1. **Copy only a smaller part of the code**
   - Instead of entire file, copy a function
   - Instead of whole function, copy one section
   - Aim for less than 100 lines

2. **Highlight the smaller section**

3. **Click "Analyze Code"**

4. **Should work now!**

**Example:**
- ❌ Bad: Copy entire 500-line file
- ✅ Good: Copy one 30-line function
- ✅ Good: Copy one 50-line code block

### 💡 Prevention Tips
- Analyze smaller code chunks
- Focus on specific functions or methods
- Break large tasks into smaller analyses

---

## ❌ ERROR 4: "Analyze Code button doesn't appear"

### 🔴 What You See
- You highlight code but purple button doesn't show up
- Can't click "Analyze Code"

### 🤔 Why This Happens
- Code highlighting didn't work properly
- You didn't select any code
- Browser tab not supported

### ✅ How to Fix

**Step 1: Make Sure You Selected Code**

1. **Click on code on the webpage**

2. **Drag your mouse to select/highlight the code**
   - Text should turn blue or gray (highlighted)
   - Make sure you can see it's selected

3. **Let go of mouse**

4. **Button should appear in bottom right**

**Step 2: If Still No Button**

1. **Try a different browser tab** with code

2. **Make sure it's actual code** (not just any text)

3. **Try copying code into sidebar** instead:
   - Click extension icon in toolbar
   - Paste code directly in text box
   - Click an analysis button

**Step 3: Reload Browser**

1. **Press F5 to refresh webpage**

2. **Try selecting code again**

### 💡 Tips
- Button appears in bottom right corner
- It has a purple/blue color
- Look for "🔍 Analyze Code" text

---

## ❌ ERROR 5: "Sidebar doesn't open"

### 🔴 What You See
- You click "Analyze Code" but nothing happens
- Sidebar doesn't appear
- No results showing

### 🤔 Why This Happens
- Firefox sidebar feature is disabled
- Browser needs restart
- Extension not loaded properly

### ✅ How to Fix

**Option A: Open Sidebar Manually**

1. **Click extension icon in toolbar** (looks like "CA" in purple)

2. **Sidebar should appear on right side**

3. **Paste your code in the text box**

4. **Click an analysis button**

**Option B: Reload Extension**

1. **Go to `about:debugging#/runtime/this-firefox`** in address bar

2. **Find "Code Analyzer" in the list**

3. **Click the reload button** (curved arrow)

4. **Try again**

**Option C: Restart Firefox**

1. **Close Firefox completely** (not just minimize)

2. **Wait 5 seconds**

3. **Open Firefox again**

4. **Try the extension again**

---

## ❌ ERROR 6: "Analysis is very slow"

### 🔴 What You See
- Loading spinner keeps spinning
- Takes 1-2 minutes for results
- Waiting is frustrating

### 🤔 Why This Happens
- Local LLM is naturally slow (normal!)
- Computer doesn't have enough power
- Model is very large
- Other programs using CPU

### ✅ How to Fix

**Quick Fix:**

1. **Close other applications**
   - Chrome, VS Code, games, videos
   - Free up CPU power
   - Try analysis again

**Better Fix:**

1. **Use a faster model**
   - Current: Maybe using `llama2`
   - Try: `neural-chat` (faster)
   - Or: `mistral` (medium speed)

2. **Change in settings:**
   - Click ⚙️ Settings
   - Change Model to: `neural-chat`
   - Or: `mistral`
   - Click "Test Connection"

3. **Download the faster model:**
   - See ERROR 2 above for download steps

**If Nothing Helps:**

1. **Increase timeout** in settings:
   - Click ⚙️ Settings
   - Find "Timeout (ms)"
   - Change to: `60000` (1 minute)
   - Click "Save Config"

2. **Be patient** - local LLM is slower than cloud services

### 💡 Speed Comparison
- Very Fast: `orca-mini` (10-20 seconds)
- Fast: `neural-chat`, `mistral` (20-40 seconds)
- Medium: `llama2` (40-90 seconds)
- Slow: Large models (90+ seconds)

---

## ❌ ERROR 7: "Getting blank or weird results"

### 🔴 What You See
- Results are empty
- Random text appears
- Results don't make sense

### 🤔 Why This Happens
- LLM didn't understand the code
- Code language not recognized
- Model quality issue
- Connection interrupted

### ✅ How to Fix

**Option A: Try Different Code**

1. **Select a different code snippet**

2. **Try analyzing it**

3. **See if results make sense**

**Option B: Use A Better Model**

1. **Change to a higher-quality model:**
   - Click ⚙️ Settings
   - Change Model to: `llama2`
   - Click "Save Config"

2. **Download the model** (See ERROR 2)

3. **Try analysis again**

**Option C: Restart Everything**

1. **Close Code Analyzer sidebar**

2. **Close Ollama/LM Studio**

3. **Wait 10 seconds**

4. **Open Ollama/LM Studio again**

5. **Open Code Analyzer again**

6. **Try the analysis**

---

## ❌ ERROR 8: "Extension icon doesn't appear in toolbar"

### 🔴 What You See
- Can't find the extension in Firefox toolbar
- Can't click anything to open it

### 🤔 Why This Happens
- Extension didn't load properly
- Firefox was updated
- Installation was incomplete

### ✅ How to Fix

**Option A: Pin Extension to Toolbar**

1. **Click the Firefox menu** (≡ symbol, top right)

2. **Look for "Add-ons"**

3. **Click "Extensions"** on the left

4. **Find "Code Analyzer"**

5. **Click the pin icon** next to it

6. **Icon should appear in toolbar**

**Option B: Reload Extension**

1. **Go to `about:debugging#/runtime/this-firefox`**

2. **Find "Code Analyzer"**

3. **Click "Reload" button**

4. **Icon should reappear**

**Option C: Reinstall Extension**

1. **Go to `about:debugging#/runtime/this-firefox`**

2. **Find "Code Analyzer"**

3. **Click "Remove" button**

4. **Click "Load Temporary Add-on"**

5. **Select the `manifest.json` file again**

---

## ❌ ERROR 9: "Settings won't save"

### 🔴 What You See
- You change settings but they revert
- "Save Config" button doesn't work
- Settings lost after closing

### 🤔 Why This Happens
- Browser cache issue
- Storage permission problem
- Extension not properly installed

### ✅ How to Fix

**Option A: Clear Browser Cache**

1. **Press Ctrl + Shift + Delete** (Windows/Linux)
   OR **Cmd + Shift + Delete** (Mac)

2. **Make sure "Cookies and site data" is checked**

3. **Click "Clear data"**

4. **Go back to Code Analyzer**

5. **Try saving settings again**

**Option B: Try Again More Slowly**

1. **Click ⚙️ Settings**

2. **Fill in all fields:**
   - Endpoint: `http://localhost:11434`
   - Model: `mistral`
   - Timeout: `30000`

3. **Wait 2 seconds before clicking Save**

4. **Click "Save Config"**

5. **Wait 2 seconds**

6. **Refresh the sidebar** (F5)

**Option C: Reload Extension**

1. **Go to `about:debugging#/runtime/this-firefox`**

2. **Click reload button for Code Analyzer**

3. **Try settings again**

---

## ❌ ERROR 10: "Permission denied" or "Not allowed"

### 🔴 What You See
- Error about permissions
- Can't access settings
- Blocked message appears

### 🤔 Why This Happens
- Firefox privacy settings too strict
- Extension needs more permissions
- Security restrictions

### ✅ How to Fix

**Allow Extension Permissions:**

1. **Click Firefox menu** (≡ top right)

2. **Click "Add-ons"**

3. **Click "Extensions"**

4. **Find "Code Analyzer"**

5. **Click on it**

6. **Check "Permissions"** tab

7. **Make sure all necessary permissions are allowed:**
   - ✅ Access your data for all websites
   - ✅ Read browser history

8. **If needed, grant permissions**

---

## ⚡ QUICK FIX CHECKLIST

Try these in order:

- [ ] **Is LLM running?** (Ollama/LM Studio)
- [ ] **Is Firefox updated?** (Help → About)
- [ ] **Did you select code?** (highlight before analyzing)
- [ ] **Test connection works?** (Settings → Test Connection)
- [ ] **Try a smaller code sample?** (less than 100 lines)
- [ ] **Restart Firefox?** (close and reopen)
- [ ] **Restart LLM?** (close and reopen Ollama/LM Studio)
- [ ] **Reload extension?** (`about:debugging` → Reload)
- [ ] **Clear browser cache?** (Ctrl+Shift+Delete)
- [ ] **Reinstall extension?** (Load again from manifest.json)

---

## 🎯 COMMON MISUNDERSTANDINGS

### ❌ "Why is analysis so slow?"
**Answer:** Local LLM runs on your computer, not in cloud. It's like using your own brain instead of calling someone else. Your computer does the thinking, which takes time. This is normal! Cloud services are fast but less private.

### ❌ "Why can't it understand some code?"
**Answer:** LLM models have limits. Very unusual code, new languages, or mixed-language code might confuse them. This is like trying to explain something in a language you don't know well. Try a better model or simpler code examples.

### ❌ "Will my code be sent somewhere?"
**Answer:** NO! Everything stays on your computer. We never send your code anywhere. That's the whole point - it's private and works offline!

### ❌ "Why does it need my computer's power?"
**Answer:** The analysis happens on your computer. No servers or internet required. You're running a small AI on your machine, which uses CPU power. This is normal.

### ❌ "Can I use this without installing Ollama?"
**Answer:** No. You need Ollama or LM Studio to provide the AI model. Think of it like: Code Analyzer = helper, Ollama = brain. You need both.

---

## 🆘 STILL HAVING PROBLEMS?

### If You're Still Stuck:

1. **Write down exactly what happened:**
   - What did you do?
   - What error message did you see?
   - When did it happen?

2. **Check browser console** (Press F12):
   - Click "Console" tab
   - Look for red error messages
   - Write them down

3. **Check the documentation:**
   - `README.md` - Full documentation
   - `SETUP.md` - Detailed setup
   - `DEPLOYMENT.md` - Deployment help

4. **Try the recommended model:**
   - Download: `neural-chat`
   - It works best for code analysis

5. **Restart everything:**
   - Close Code Analyzer
   - Close Ollama/LM Studio
   - Restart Firefox
   - Start over from beginning

---

## 📞 GETTING HELP

### Resources:

- **Firefox Help:** https://support.mozilla.org/
- **Ollama Help:** https://ollama.ai/
- **LM Studio Help:** https://lmstudio.ai/
- **Extension Documentation:** See README.md and SETUP.md

### What to Include When Asking for Help:

- Your operating system (Windows/Mac/Linux)
- Which LLM you're using (Ollama/LM Studio)
- The exact error message
- What you were trying to do
- Steps you've already tried

---

## ✅ SUCCESS CHECKLIST

You're good to go when you can:

- [✓] Start Ollama or LM Studio
- [✓] Extension appears in Firefox toolbar
- [✓] Test Connection shows ✅ Connected
- [✓] Select code on a webpage
- [✓] "Analyze Code" button appears
- [✓] Sidebar opens
- [✓] Get results for different analysis types
- [✓] Copy results to clipboard

---

## 🎉 YOU'RE ALL SET!

If you got through this guide and everything works, you're ready to use Code Analyzer! Enjoy analyzing and understanding code! 🚀

---

**Remember:** Most problems are solved by:
1. **Making sure LLM is running**
2. **Testing connection**
3. **Restarting Firefox**
4. **Restarting LLM**
5. **Trying a different model**

Start with these and most issues go away! 💪
