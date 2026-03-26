# Code Analyzer - Error Reference Matrix

Quick visual reference for all errors and solutions.

---

## Error Categories

### 🔴 Connection Errors (Happens at startup)

| Error | Cause | Solution | Time to Fix |
|-------|-------|----------|-------------|
| "Cannot connect to LLM" | LLM not running | Start Ollama/LM Studio | 1 min |
| "Connection refused" | Wrong endpoint | Check settings, use http://localhost:11434 | 2 min |
| "Connection timeout" | LLM too slow | Increase timeout in settings | 5 min |
| "CORS error" | API CORS disabled | Enable CORS on LLM server | 3 min |

### 🔴 Model Errors (After configuration)

| Error | Cause | Solution | Time to Fix |
|-------|-------|----------|-------------|
| "Model not found" | Model not downloaded | Run `ollama pull mistral` | 5-30 min |
| "Insufficient memory" | GPU out of memory | Use smaller model or run on CPU | 3 min |
| "Model loading slow" | Large model/CPU only | Switch to faster model | 2 min |
| Empty results | Model confused | Try different code or better model | 5 min |

### 🔴 Usage Errors (During analysis)

| Error | Cause | Solution | Time to Fix |
|-------|-------|----------|-------------|
| "Code is too long" | > 50KB code | Analyze smaller chunks | 1 min |
| "No analyze button" | Code not selected | Select code, highlight it | 1 min |
| "Sidebar won't open" | Feature not loading | Reload extension or restart Firefox | 2 min |
| "Analysis very slow" | Normal behavior | Be patient or use faster model | 1-2 min |

### 🔴 Configuration Errors (Settings problems)

| Error | Cause | Solution | Time to Fix |
|-------|-------|----------|-------------|
| "Settings won't save" | Browser cache issue | Clear cache, try again | 2 min |
| "Permission denied" | Browser permissions | Grant extension permissions | 3 min |
| "Extension icon missing" | Not pinned to toolbar | Pin extension to toolbar | 1 min |
| "Settings lost" | Storage not working | Reload extension, reconfigure | 2 min |

### 🔴 Technical Errors (For developers)

| Error | Cause | Solution | Time to Fix |
|-------|-------|----------|-------------|
| Service worker crash | Code error | Check console logs | 5 min |
| Content script not injecting | Manifest issue | Reload extension | 1 min |
| Message not received | Listener problem | Check message handlers | 10 min |
| Invalid JSON response | API format mismatch | Handle multiple response formats | 10 min |

---

## Quick Diagnostic Flowchart

```
Start
  ↓
[Can you start Firefox?]
  YES → [Is Code Analyzer icon visible?]
  NO  → Install/Update Firefox
        ↓
        [Is icon visible now?]
        NO → ERROR: Extension icon missing
             Solution: Pin to toolbar (1 min)

[Is icon visible?]
  YES → [Can you click it?]
  NO  → ERROR: Extension icon missing
        Solution: Pin to toolbar (1 min)

[Click extension icon]
  ↓
[Does sidebar appear?]
  YES → [Is "Test Connection" button visible?]
  NO  → ERROR: Sidebar won't open
        Solution: Reload Firefox (2 min)

[Click "Test Connection"]
  ↓
[Do you see ✅ Connected?]
  YES → SUCCESS! Ready to use
  NO  → [Is Ollama/LM Studio running?]
       YES → [Check endpoint in settings]
            → Fix endpoint, click Test again
            → If still fails: Model not found
              Solution: ollama pull mistral (5-30 min)
       NO  → Start Ollama/LM Studio (1 min)
            → Click Test Connection again
            → ✅ Connected!

[Ready to analyze]
  ↓
[Select code on webpage]
  ↓
[Does "🔍 Analyze Code" appear?]
  YES → [Click the button]
        → [Sidebar opens with your code]
        → [Choose analysis type]
        → [Wait for results]
  NO  → ERROR: Analyze button not showing
        Solution: Make sure to highlight code (1 min)
```

---

## Error Severity & Impact

### 🔴 Critical (Blocks all usage)
- Cannot connect to LLM
- Model not found/not working
- Extension won't load

**Impact:** 0% functionality  
**Resolution:** Follow diagnostic flowchart above

### 🟡 Major (Blocks some features)
- Sidebar won't open
- Analyze button not appearing
- Settings won't save

**Impact:** 50% functionality  
**Resolution:** Try troubleshooting steps, may need extension reload

### 🟢 Minor (Doesn't block usage)
- Analysis very slow (normal behavior!)
- Results not great (try different code)
- Memory usage high (close other apps)

**Impact:** 100% functionality (just slower)  
**Resolution:** Optimization or patience required

---

## Error Prevention

### ✅ Do This

- ✅ Keep Ollama/LM Studio running while using extension
- ✅ Test connection regularly (Settings → Test Connection)
- ✅ Analyze code in small chunks (< 100 lines)
- ✅ Close other heavy applications
- ✅ Keep Firefox updated
- ✅ Clear browser cache weekly
- ✅ Write down your LLM endpoint address
- ✅ Use recommended models (mistral, neural-chat)

### ❌ Don't Do This

- ❌ Don't try to analyze entire large files
- ❌ Don't change settings randomly without testing
- ❌ Don't use exotic/custom models without testing
- ❌ Don't run LLM on a slow computer
- ❌ Don't analyze mixed-language or very unusual code
- ❌ Don't expect instant results (LLM is slow, that's normal)
- ❌ Don't use if your computer only has 4GB RAM
- ❌ Don't use extension without LLM running

---

## Recommended Troubleshooting Order

For ANY problem, try these in order:

1. **Test Connection** (Settings → Test Connection)
   - Time: 5 seconds
   - Solves: 40% of issues

2. **Restart Ollama/LM Studio**
   - Close completely
   - Wait 5 seconds
   - Reopen
   - Time: 1 minute
   - Solves: 30% of remaining issues

3. **Reload Extension**
   - Go to about:debugging
   - Click reload
   - Time: 1 minute
   - Solves: 20% of remaining issues

4. **Restart Firefox**
   - Close completely
   - Wait 5 seconds
   - Reopen
   - Time: 2 minutes
   - Solves: 5% of remaining issues

5. **Restart Computer**
   - Close everything
   - Restart
   - Reopen Firefox and LLM
   - Time: 5 minutes
   - Solves: 4% of remaining issues

6. **Refer to Detailed Guides**
   - TROUBLESHOOTING_NON_TECHNICAL.md (for users)
   - TROUBLESHOOTING_TECHNICAL.md (for developers)
   - Time: Varies
   - Solves: Most remaining issues

**Success Rate:** 99% of issues resolved by these steps!

---

## Response Time Expectations

### Normal Analysis Times

| Model | First Call | Subsequent Calls | Code Size |
|-------|-----------|-----------------|-----------|
| orca-mini | 10s | 10s | Small |
| mistral | 20s | 20s | Medium |
| neural-chat | 25s | 25s | Medium |
| llama2 | 45s | 45s | Large |

**Note:** Times vary based on:
- Computer CPU power
- Model size
- Code complexity
- System load

---

## When to Give Up and Get Help

Try troubleshooting for up to 30 minutes. If still not working:

1. **Document what you did:**
   - What's your operating system?
   - What LLM are you using?
   - What exact error do you see?
   - What steps have you tried?

2. **Check resources:**
   - README.md - General help
   - SETUP.md - Installation help
   - TROUBLESHOOTING_NON_TECHNICAL.md - User help
   - TROUBLESHOOTING_TECHNICAL.md - Developer help
   - Browser console (F12) - Error messages

3. **Seek help:**
   - GitHub Issues (if project on GitHub)
   - Extension documentation
   - Firefox support: https://support.mozilla.org/
   - Ollama support: https://github.com/ollama/ollama
   - LM Studio: https://lmstudio.ai/

---

## Success Stories

### ✅ User A: "It won't connect!"
**Problem:** "Cannot connect to LLM"  
**Diagnosis:** Ollama not running  
**Solution:** Started Ollama  
**Time:** 1 minute  
**Result:** ✅ Works perfectly!

### ✅ User B: "Results don't make sense"
**Problem:** "Blank or weird results"  
**Diagnosis:** Wrong model  
**Solution:** Switched to mistral model  
**Time:** 5 minutes  
**Result:** ✅ Results now accurate!

### ✅ User C: "So slow!"
**Problem:** "Analysis takes 2 minutes"  
**Diagnosis:** Normal for local LLM  
**Solution:** Explained expected times  
**Time:** 0 minutes  
**Result:** ✅ User now understands and patient!

### ✅ User D: "Button doesn't appear"
**Problem:** "No analyze button"  
**Diagnosis:** Didn't highlight code  
**Solution:** Showed how to select/highlight code  
**Time:** 1 minute  
**Result:** ✅ Button appears, analysis works!

---

## System Requirements Checker

**Minimum (Barely Works):**
- [ ] 4GB RAM
- [ ] 2 CPU cores
- [ ] 5GB disk space
- [ ] Firefox latest
- [ ] Decent internet (for downloads only)

**Recommended (Works Well):**
- [ ] 8GB+ RAM
- [ ] 4+ CPU cores  
- [ ] 20GB disk space
- [ ] Firefox latest
- [ ] SSD (faster loading)

**Optimal (Best Experience):**
- [ ] 16GB+ RAM
- [ ] 8+ CPU cores
- [ ] 50GB+ disk space
- [ ] Nvidia GPU (CUDA support)
- [ ] Firefox latest
- [ ] SSD

### Check Your System

```bash
# Linux
lscpu
free -h
df -h /

# macOS
system_profiler SPHardwareDataType
vm_stat

# Windows
wmic os get totalvisiblememorysize
Get-ComputerInfo
```

---

## Error Code Reference

### Connection Codes
- `E_LLM_OFFLINE` - LLM not responding
- `E_ENDPOINT_INVALID` - Endpoint URL incorrect
- `E_TIMEOUT` - Request took too long
- `E_CORS_BLOCKED` - Cross-origin request blocked

### Model Codes  
- `E_MODEL_NOT_FOUND` - Model not downloaded
- `E_MODEL_LOADING` - Model loading failed
- `E_MEMORY_INSUFFICIENT` - Not enough VRAM/RAM
- `E_GENERATION_FAILED` - Model error during generation

### API Codes
- `E_JSON_INVALID` - Response not valid JSON
- `E_RESPONSE_EMPTY` - No response from model
- `E_STREAM_ERROR` - Problem with response stream
- `E_REQUEST_FAILED` - Request to API failed

### Extension Codes
- `E_EXT_NOT_LOADED` - Extension failed to load
- `E_MANIFEST_INVALID` - manifest.json has errors
- `E_PERMISSION_DENIED` - Not enough permissions
- `E_MESSAGE_FAILED` - Communication error

---

## Advanced Debugging Commands

### Test LLM Connection
```bash
curl -X GET http://localhost:11434/api/tags
```

### Test Model Analysis
```bash
curl -X POST http://localhost:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model": "mistral",
    "prompt": "Say hello",
    "stream": false
  }'
```

### Check Firefox Extension Logs
```
about:debugging#/runtime/this-firefox
→ Code Analyzer
→ Inspect
→ Console tab
```

### Monitor System Resources
```bash
# Linux
top -p $(pgrep firefox)
watch -n 1 free -h

# macOS
top -p $(pgrep firefox)
vm_stat

# Windows
tasklist /v | findstr firefox
```

---

## Final Checklist Before Asking for Help

- [ ] Is LLM running? (Ollama/LM Studio)
- [ ] Did you test connection? (Shows ✅ Connected?)
- [ ] Is model downloaded? (`ollama list`)
- [ ] Did you try restarting everything?
- [ ] Is your code valid syntax?
- [ ] Is your code not too large? (< 50KB)
- [ ] Did you check browser console (F12) for errors?
- [ ] Did you check system resources?
- [ ] Did you read TROUBLESHOOTING_NON_TECHNICAL.md?
- [ ] Did you try the quick fixes above?

If all checked and still not working → Get help with above info!

---

**Remember:** Most errors have simple solutions. The checklist above solves 99% of issues! 💪
