# Code Analyzer - Technical Troubleshooting Guide

## 🔧 For Developers & Technical Users

Advanced troubleshooting and debugging for technical implementation issues.

---

## 1. Connection Issues

### Issue: CORS/CORS Policy Errors

**Error Message:**
```
Cross-Origin Request Blocked: ... CORS policy: No 'Access-Control-Allow-Origin'
```

**Cause:** LLM endpoint doesn't have CORS headers enabled

**Solutions:**

**Option A: Ollama (Default)**
```bash
# Ollama has CORS enabled by default
# If you're using a custom Ollama setup, verify:
ollama serve
# Should listen on http://localhost:11434
```

**Option B: LM Studio**
```
- Ensure "Allow external connections" is enabled
- Check Server tab shows: "running on http://localhost:1234"
```

**Option C: Custom LLM Server**
```bash
# Enable CORS headers in your API:
# Example (Node.js with Express):
app.use(cors());
app.use(express.json());

# Or in Python (Flask):
from flask_cors import CORS
CORS(app)
```

### Issue: Connection Timeout

**Error Message:**
```
Failed to connect to LLM: Timeout
```

**Cause:** LLM taking too long or not responding

**Debug Steps:**

```bash
# Test endpoint manually
curl -X GET http://localhost:11434/api/tags

# Should return JSON with models list:
# {"models":[{"name":"mistral:latest",...}]}

# If timeout:
# 1. Check if Ollama is running
# 2. Check network connectivity
# 3. Increase timeout in extension settings
# 4. Check system resources (CPU, RAM)
```

**Solution:**
```javascript
// In src/background.js, increase timeout:
this.timeout = 60000; // 60 seconds instead of 30
```

### Issue: ERR_CONNECTION_REFUSED

**Error Message:**
```
Cannot connect to http://localhost:11434: Connection refused
```

**Cause:** LLM server not running

**Solution:**
```bash
# Start Ollama
ollama run mistral

# Or start LM Studio
# Start LM Studio app and click "Local Server"

# Verify it's running:
curl -X GET http://localhost:11434/api/tags
# Should return success (not connection refused)
```

---

## 2. Model Issues

### Issue: Model Not Found / Pull

**Error Message:**
```
error: model "mistral" not found, pulling
```

**Cause:** Model not downloaded locally

**Solution:**
```bash
# Download model
ollama pull mistral

# List available models
ollama list

# Use specific model version
ollama run mistral:7b

# Verify model downloaded:
ollama show mistral
```

### Issue: Insufficient VRAM

**Error Message:**
```
not enough memory for model
```

**Cause:** GPU doesn't have enough memory

**Solution:**

```bash
# Run on CPU instead (slower but works):
# In Ollama, set environment variable:
export OLLAMA_NUM_GPU=0
ollama run mistral

# Or use smaller model:
ollama run orca-mini  # Much smaller
```

### Issue: Model Loading Slowly

**Error Message:**
```
Analysis takes 1-2 minutes per request
```

**Cause:** Large model, CPU-only, or low resources

**Debug:**
```bash
# Check which model is running
ollama list

# Check system resources
# Linux:
top  # Press 'q' to quit

# macOS:
Activity Monitor  # System Preferences > Utilities

# Windows:
Task Manager  # Ctrl+Shift+Esc

# If CPU < 50% usage: model might be waiting for I/O
# If memory > 90%: system is overloaded
```

**Solution:**
```bash
# Switch to faster model
ollama pull neural-chat
# Then in extension settings: Model = "neural-chat"

# Or reduce resource competition
# Close: Chrome, VS Code, games, video players
```

---

## 3. LLM API Issues

### Issue: API Returns Invalid JSON

**Error Message:**
```
SyntaxError: Unexpected token in JSON
```

**Debug in background.js:**
```javascript
// Add detailed logging
const response = await fetch(...);
const text = await response.text();
console.log('Raw response:', text);
const data = JSON.parse(text);
```

**Solution:**
```bash
# Test API directly
curl -X POST http://localhost:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model": "mistral",
    "prompt": "Hello world",
    "stream": false
  }'

# Should return valid JSON with "response" field
```

### Issue: Model Returning Empty Response

**Error Message:**
```
Result is empty or undefined
```

**Cause:** 
- Model not generating output
- Prompt format incorrect
- Temperature too low

**Solution:**
```javascript
// In src/background.js, update _callLLM():
const data = await response.json();

// Add fallback and validation
const result = data.response || data.text || '';
if (!result.trim()) {
  return {
    success: false,
    error: 'Model returned empty response'
  };
}
```

### Issue: API Response Format Different

**Error Message:**
```
Cannot read property 'response' of undefined
```

**Cause:** API returns different JSON structure

**Debug:**
```bash
# Test actual API response
curl -s http://localhost:11434/api/generate -d '{...}' | jq .

# Check response structure:
# Ollama format: { "response": "...", "done": true }
# Other format: { "text": "...", "choices": [...] }
```

**Solution:**
```javascript
// Update _callLLM() to handle multiple formats
async _callLLM(prompt, analysisType) {
  const data = await response.json();
  
  // Try multiple response fields
  const result = data.response || 
                data.text || 
                data.choices?.[0]?.text ||
                data.completion ||
                '';
  
  return {
    success: true,
    result: result
  };
}
```

---

## 4. Extension Loading Issues

### Issue: Extension Fails to Load

**Error Message:**
```
Error loading extension: manifest.json invalid
```

**Solution:**
```bash
# Validate manifest.json
# 1. Check it's valid JSON
cat manifest.json | python -m json.tool

# 2. Ensure required fields exist:
# - manifest_version: 3
# - name: "Code Analyzer"
# - permissions: [...], host_permissions: [...]
# - background: { service_worker: "..." }
# - content_scripts: [...]

# 3. Reload extension:
# about:debugging#/runtime/this-firefox
# Click "Load Temporary Add-on" and select manifest.json
```

### Issue: Service Worker Not Starting

**Error Message:**
```
Service Worker failed to start
```

**Debug:**
```javascript
// In src/background.js, add logging at the top:
console.log('Background service worker loaded!');

// Check console in about:debugging
```

**Solution:**
```bash
# 1. Verify background.js syntax
node -c src/background.js

# 2. Check for circular imports
# 3. Ensure no blocking operations

# 4. Reload extension in about:debugging
```

### Issue: Content Script Not Injecting

**Error Message:**
```
Content script not running / highlighting not detected
```

**Debug:**
```javascript
// In src/content.js, add logging:
console.log('Content script loaded on:', window.location.href);

// Open page console (F12 on webpage) and verify this logs
```

**Solution:**
```javascript
// Check manifest.json content_scripts:
{
  "content_scripts": [{
    "matches": ["<all_urls>"],  // Make sure this is correct
    "js": ["src/content.js"],
    "all_frames": false
  }]
}

// Reload extension after fixing
```

---

## 5. Message Passing Issues

### Issue: Messages Not Being Received

**Error Message:**
```
sendMessage is not a function
```

**Debug:**
```javascript
// Test message in console
chrome.runtime.sendMessage({
  type: 'analyze',
  code: 'console.log("test")',
  analysisType: 'summarize'
}, (response) => {
  console.log('Response:', response);
});
```

**Solution:**
```javascript
// Ensure message listeners are set up in background.js:
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received:', request.type);
  
  if (request.type === 'analyze') {
    handleAnalysis(request, sendResponse);
    return true;  // Keep channel open for async
  }
});
```

### Issue: Sidebar Not Receiving Messages

**Error Message:**
```
Message goes unanswered / No response
```

**Debug:**
```javascript
// In ui/sidebar.js, add logging:
chrome.runtime.sendMessage(
  { type: 'analyze', ... },
  (response) => {
    console.log('Sidebar received response:', response);
  }
);

// In src/background.js:
async function handleAnalysis(request, sendResponse) {
  console.log('Processing analysis:', request);
  const result = await llmClient.analyze(...);
  console.log('Sending response:', result);
  sendResponse(result);  // Must call this!
}
```

**Solution:**
- Ensure `sendResponse()` is called in all handlers
- Return `true` from listener to keep channel open
- Use `console.log` to trace message flow

---

## 6. Storage Issues

### Issue: Settings Not Persisting

**Error Message:**
```
Settings revert after page reload
```

**Debug:**
```javascript
// Test storage directly
chrome.storage.local.set({
  testKey: 'testValue'
}, () => {
  chrome.storage.local.get(['testKey'], (items) => {
    console.log('Stored:', items);
  });
});
```

**Solution:**
```javascript
// In LLMClient class, ensure storage is called:
async setConfig(endpoint, model, timeout) {
  this.endpoint = endpoint;
  this.model = model;
  this.timeout = timeout;
  
  // This call is critical:
  await chrome.storage.local.set({
    llmEndpoint: endpoint,
    llmModel: model,
    llmTimeout: timeout
  });
}
```

### Issue: Storage Permission Denied

**Error Message:**
```
chrome.storage is undefined
```

**Solution:**
```json
// Ensure manifest.json has permissions:
{
  "permissions": [
    "storage",
    "scripting",
    "activeTab",
    "sidePanel"
  ]
}
```

---

## 7. Performance Issues

### Issue: High CPU Usage

**Debug:**
```javascript
// Profile in devtools (about:debugging)
// 1. Click "Inspect" on extension
// 2. Open Performance tab
// 3. Record while analyzing
// 4. Look for:
//    - Infinite loops
//    - Recursive calls
//    - Frequent DOM updates

// Or check system:
top -p $(pgrep firefox)  # Linux
```

**Solution:**
```javascript
// Optimize LLM calls
// Don't call multiple times:
// ❌ Bad:
await llmClient.analyze(code, 'summarize');
await llmClient.analyze(code, 'explain');
await llmClient.analyze(code, 'bugs');

// ✅ Good:
const result = await llmClient.analyze(code, 'summarize');
// Then call one at a time based on user action
```

### Issue: Memory Leak

**Debug:**
```bash
# Monitor memory usage
watch -n 1 'ps aux | grep firefox'  # Linux
# Look for steadily increasing memory

# In extension devtools:
# 1. about:debugging
# 2. Click "Inspect" on extension
# 3. Memory tab
# 4. Take heap snapshot
# 5. Look for retained objects
```

**Solution:**
```javascript
// Clean up listeners
chrome.runtime.onMessage.removeListener(handler);

// Clear timeouts
clearTimeout(timeoutId);

// Remove event listeners
element.removeEventListener('click', handler);
```

---

## 8. Debugging Techniques

### Enable Detailed Logging

**In src/background.js:**
```javascript
const DEBUG = true;

function log(...args) {
  if (DEBUG) console.log('[CodeAnalyzer]', ...args);
}

// Usage:
log('LLM connecting to:', this.endpoint);
log('Analysis result:', result);
```

### Browser DevTools

```bash
# Open extension devtools
# 1. Go to about:debugging#/runtime/this-firefox
# 2. Find "Code Analyzer"
# 3. Click "Inspect"
# 4. Opens devtools for extension

# Useful tabs:
# - Console: View logs and errors
# - Debugger: Set breakpoints
# - Network: Monitor API calls
# - Storage: Check saved settings
```

### Test API Directly

```bash
# Test with curl
curl -X POST http://localhost:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model": "mistral",
    "prompt": "Explain this code: function hello() { return 42; }",
    "stream": false
  }' | jq .

# Simpler test
curl http://localhost:11434/api/tags | jq .
```

### Network Monitoring

```bash
# Firefox Network tab (about:debugging > Inspect > Network)
# Look for:
# - POST requests to /api/generate
# - Response time
# - Response size
# - Any 4xx/5xx errors

# Or use curl with verbose:
curl -v -X POST http://localhost:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{...}'
```

---

## 9. Common Code Issues

### Issue: Prompt Not Being Formatted Correctly

**Debug:**
```javascript
// Log the actual prompt being sent
const prompt = this._buildPrompt(code, 'summarize');
console.log('Prompt:', prompt);
console.log('Prompt length:', prompt.length);
```

**Solution:**
```javascript
// Ensure prompt uses template literals correctly
_buildPrompt(code, analysisType) {
  const baseContext = `You are an expert code analyzer.`;
  
  // ✅ Correct: Code is properly escaped
  const prompt = `${baseContext}\n\nAnalyze:\n\`\`\`\n${code}\n\`\`\``;
  
  return prompt;
}
```

### Issue: Timeout Not Working

**Debug:**
```javascript
// In _fetchWithTimeout
const controller = new AbortController();
const timeoutId = setTimeout(() => {
  console.log('Timeout triggered after:', this.timeout, 'ms');
  controller.abort();
}, this.timeout);
```

**Solution:**
```javascript
// Ensure AbortController is supported
async _fetchWithTimeout(url, options = {}) {
  if (!('AbortController' in window)) {
    // Fallback for older browsers
    return fetch(url, options);
  }
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), this.timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}
```

---

## 10. Advanced Debugging

### Enable Firefox Extension Debugging Mode

```bash
# In about:config, set:
extensions.webextensions.remote=false

# This allows full debugging access
```

### Use Browser Console from Command Line

```bash
# Firefox WebDriver (requires geckodriver)
# Can automate testing and debugging

# Or use web-ext for development:
npm install -g web-ext

cd ~/Desktop/code-analyzer-extension
web-ext run
# Auto-loads extension and shows console
```

### Add Breakpoints for Debugging

```javascript
// In src/background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  debugger;  // Execution pauses here when devtools open
  
  if (request.type === 'analyze') {
    handleAnalysis(request, sendResponse);
  }
});
```

### Monitor All Messages

```javascript
// Add to background.js for debugging
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('=== MESSAGE RECEIVED ===');
  console.log('From:', sender.url || 'extension');
  console.log('Type:', request.type);
  console.log('Payload:', request);
  console.log('========================');
  
  // ... normal handling ...
});
```

---

## Debugging Checklist

- [ ] Browser console shows no errors (F12)
- [ ] Extension devtools (about:debugging) shows no warnings
- [ ] Network tab shows successful API requests
- [ ] Storage shows saved configuration
- [ ] System resources are available (CPU < 80%, RAM < 80%)
- [ ] LLM endpoint responds to direct API calls (curl)
- [ ] Model is downloaded and verified
- [ ] CORS is enabled on LLM endpoint
- [ ] Message listeners are properly registered
- [ ] Timeouts are not triggered prematurely

---

## Common Error Patterns

| Error | Most Likely Cause | First Action |
|-------|-------------------|--------------|
| Cannot connect to LLM | LLM not running | Start Ollama/LM Studio |
| Model not found | Model not downloaded | `ollama pull mistral` |
| Timeout | LLM slow or CPU maxed | Restart LLM, close apps |
| Empty response | API format mismatch | Test API with curl |
| Message not received | Listener not registered | Check onMessage listener |
| Settings not saved | Storage permission issue | Verify permissions in manifest |
| Button not appearing | Content script not loaded | Reload extension |
| Very slow analysis | Large model or CPU-only | Switch to smaller model |
| CORS error | CORS not enabled | Check LLM CORS headers |
| Extension won't load | manifest.json invalid | Validate JSON syntax |

---

## Resources

- **MDN Web Extensions:** https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions
- **Ollama Documentation:** https://github.com/ollama/ollama
- **Firefox DevTools:** https://developer.mozilla.org/en-US/docs/Tools
- **Chrome DevTools (similar):** https://developer.chrome.com/docs/devtools/

---

## Still Stuck?

1. **Reproduce the issue** - Get exact steps to trigger it
2. **Check all logs** - Browser, devtools, LLM server
3. **Isolate the problem** - Is it extension? LLM? Browser?
4. **Test components separately** - Test LLM with curl, test message passing in console
5. **Try the checklist above** - Most issues are in the list
6. **Check documentation** - README.md, SETUP.md may have answers
7. **Search existing issues** - GitHub issues might have solutions

Good luck! 🔧
