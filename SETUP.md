# Code Analyzer - Setup Guide

## Quick Start (5 minutes)

### 1. Set up Local LLM

#### Using Ollama (Easiest)
```bash
# Install Ollama from https://ollama.ai
# Then run:
ollama run mistral
```

#### Using LM Studio
1. Download from https://lmstudio.ai
2. Download a model (e.g., Mistral)
3. Start the local server (usually port 1234)

### 2. Install Extension

**Firefox Only:**
1. Navigate to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `manifest.json` from this folder
4. Extension appears in toolbar

### 3. Configure Extension

1. Click extension icon in toolbar
2. Click ⚙️ Settings button
3. Enter LLM endpoint (usually `http://localhost:11434`)
4. Enter model name (e.g., `mistral`)
5. Click "Test Connection" to verify
6. Click "Save Config"

### 4. Start Analyzing

1. Highlight code on any webpage
2. Click "🔍 Analyze Code" button
3. Choose analysis type
4. View results in sidebar

## Common Issues & Solutions

### Issue: "Cannot connect to LLM"

**Solution:**
```bash
# Make sure Ollama is running
ollama run mistral

# Or check LM Studio is running with server on (default port 1234)
# Then update extension settings with correct endpoint
```

### Issue: "Model not found"

**Solution:**
```bash
# List available models
ollama list

# Download missing model
ollama pull mistral
ollama pull neural-chat
ollama pull codegemma
```

### Issue: Analysis is very slow

**Solution:**
- Local LLM is naturally slower than cloud APIs (normal)
- Try a faster model: Mistral < Llama2 < larger models
- Increase timeout in settings if needed
- Analyze smaller code blocks

### Issue: Extension doesn't appear

**Solution:**
1. Check `about:debugging#/runtime/this-firefox`
2. Make sure `manifest.json` exists in project root
3. Try reloading: Click "Reload" button in debug panel
4. Check browser console (F12) for errors

## File Structure

```
code-analyzer-extension/
├── manifest.json              ← Extension configuration
├── README.md                  ← Main documentation
├── SETUP.md                   ← This file
├── .gitignore                 ← Git ignore rules
├── src/
│   ├── background.js          ← Service worker (handles LLM requests)
│   ├── content.js             ← Page script (detects highlighting)
│   └── llm-client.js          ← LLM communication
├── ui/
│   ├── sidebar.html           ← Sidebar UI
│   ├── sidebar.js             ← Sidebar logic
│   └── sidebar.css            ← Sidebar styling
└── assets/
    └── icons/                 ← Extension icons
```

## Development Tips

### Testing Locally

1. Make code changes
2. Reload extension in `about:debugging#/runtime/this-firefox`
3. Reload webpage to see content script changes
4. Check console (F12) for errors

### Common Changes

**Change LLM endpoint:**
- Edit `src/background.js` line 7 (default endpoint)

**Change model:**
- Edit `src/background.js` line 8 (default model)

**Modify UI:**
- Edit `ui/sidebar.html` (HTML)
- Edit `ui/sidebar.css` (styling)
- Edit `ui/sidebar.js` (behavior)

**Change prompts:**
- Edit `src/background.js` in `_buildPrompt()` function

## Advanced Configuration

### Using Remote LLM

If your LLM runs on another machine:

```
Endpoint: http://192.168.1.100:11434
Model: mistral
```

### Custom Model Prompts

Edit `src/background.js`, `_buildPrompt()` function:

```javascript
const prompts = {
  summarize: 'Your custom prompt...',
  explain: 'Your custom prompt...',
  bugs: 'Your custom prompt...',
  fix: 'Your custom prompt...'
};
```

### Increasing Timeout

For slower models, increase timeout in settings or code:

- In UI: Settings → Timeout (ms) → increase value
- In code: Edit `src/background.js` line 9

## Recommended LLM Models

For best results with code analysis:

| Model | Speed | Quality | Size |
|-------|-------|---------|------|
| Mistral | ⚡⚡⚡ | ⭐⭐⭐ | 7B |
| Neural Chat | ⚡⚡ | ⭐⭐⭐⭐ | 7B |
| CodeGemma | ⚡⚡ | ⭐⭐⭐⭐⭐ | 7B |
| Llama 2 | ⚡⚡ | ⭐⭐⭐⭐ | 7B/13B |
| Code Llama | ⚡ | ⭐⭐⭐⭐⭐ | 7B/13B/34B |

Download:
```bash
ollama run mistral
ollama run neural-chat
ollama run codegemma
```

## Performance Tips

1. **Reduce code size** - Analyze functions, not entire files
2. **Use faster models** - Mistral is faster than Llama 2
3. **Increase timeout** - For slower internet connections
4. **Close other apps** - Free up system resources
5. **Use local LLM** - Remote servers are slower

## Testing the Extension

### Test Case 1: JavaScript Analysis
```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
```
Highlight → Click "Find Bugs" → Should identify inefficiency

### Test Case 2: Python Bug Detection
```python
def process_data(items):
  result = []
  for item in items:
    result.append(item * 2)
  return result
  # This function could use list comprehension
```

### Test Case 3: Code Explanation
Any complex function → Click "Explain" → Should get clear breakdown

## Security & Privacy

✅ **All code stays on your machine** - Never sent to external services  
✅ **No tracking** - Extension doesn't track your activity  
✅ **Open source** - You can audit all code  
✅ **No data collection** - Completely private analysis  

## Getting Help

1. Check browser console (F12 → Console tab) for error messages
2. Verify LLM is running: `ollama list` or LM Studio UI
3. Test connection in settings
4. Check README.md for more info
5. Review `src/background.js` console logs

## Next Steps

- [ ] Explore different LLM models
- [ ] Try analyzing various code samples
- [ ] Customize prompts for your needs
- [ ] Share feedback or report issues
- [ ] Contribute improvements to the project

---

**Happy analyzing! 🚀**
