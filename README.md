# Code Analyzer - Firefox Browser Extension

A powerful browser extension that analyzes highlighted code using local LLM (Large Language Models). Get code summaries, detailed explanations, bug detection, and bug-free code recommendations—all offline and private.

![Code Analyzer Header](assets/icons/icon-96.png)

## Features

✨ **Code Summarization** - Get quick summaries of what code does  
📖 **Code Explanation** - Understand complex code with detailed breakdowns  
🐛 **Bug Detection** - Identify potential bugs, issues, and problems  
✅ **Bug Fixing** - Receive corrected code with explanations  
🔒 **Privacy-First** - All analysis happens locally, no data sent to external services  
🚀 **Offline** - Works completely offline with local LLM  
⚙️ **Configurable** - Support for any local LLM endpoint (Ollama, LM Studio, etc.)  
🎨 **Beautiful UI** - Modern sidebar panel with intuitive controls  

## Prerequisites

Before installing this extension, you need to set up a local LLM:

### Option 1: Ollama (Recommended)
1. Download and install [Ollama](https://ollama.ai)
2. Run Ollama with a code-capable model:
   ```bash
   ollama run mistral
   # or for better code analysis
   ollama run neural-chat
   # or
   ollama run codegemma
   ```
3. Ollama will run on `http://localhost:11434`

### Option 2: LM Studio
1. Download [LM Studio](https://lmstudio.ai)
2. Download a model (recommended: Mistral, Neural Chat, or CodeGemma)
3. Start the local server (usually runs on `http://localhost:1234`)
4. Configure the endpoint in the extension settings

### Option 3: Other Local LLM Servers
Any local server exposing an OpenAI-compatible API or Ollama-compatible API will work.

## Installation

### Firefox
1. Download the latest release or clone this repository
2. Navigate to `about:debugging#/runtime/this-firefox` in Firefox
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from this repository
5. The extension icon will appear in your toolbar

### Permanent Installation
To install permanently:
1. Package the extension: `zip -r code-analyzer.xpi *`
2. Sign it on [Firefox Developer Hub](https://addons.mozilla.org/developers/)
3. Submit for review (optional, but required for distribution)

## Usage

### Basic Analysis
1. Highlight code on any webpage
2. Click the purple "🔍 Analyze Code" button that appears
3. The sidebar will open with your code selected
4. Choose an analysis type:
   - **📝 Summarize** - Quick summary of the code
   - **📖 Explain** - Detailed explanation
   - **🐛 Find Bugs** - Identify issues
   - **✅ Fix Code** - Get corrected version

### Direct Input
1. Open the sidebar manually (click extension icon in toolbar)
2. Paste code directly into the text area
3. Select an analysis type
4. View results in the sidebar
5. Copy results with the 📋 button

### Configuration
1. Click the ⚙️ Settings button in the sidebar
2. Configure:
   - **LLM Endpoint** - URL where your LLM is running (default: `http://localhost:11434`)
   - **Model** - Model name to use (default: `mistral`)
   - **Timeout** - How long to wait for responses in milliseconds (default: 30000)
3. Click "Test Connection" to verify your setup
4. Click "Save Config" to store settings

## Architecture

### Components

```
├── manifest.json          Firefox extension configuration
├── src/
│   ├── background.js      Service worker, handles messaging & LLM API calls
│   ├── content.js         Detects code highlighting on web pages
│   ├── llm-client.js      LLM API wrapper and communication layer
│   └── prompts.js         Prompt templates (embedded in background.js)
├── ui/
│   ├── sidebar.html       Sidebar panel UI
│   ├── sidebar.js         Sidebar interactions & display logic
│   └── sidebar.css        Sidebar styling
└── assets/icons/          Extension icons
```

### Data Flow

1. **Content Script** detects highlighted code on webpage
2. User clicks "Analyze Code" button
3. **Sidebar opens** with code pre-populated
4. User selects analysis type
5. **Background Service Worker** receives request
6. **LLM Client** sends code to local LLM API
7. LLM analyzes code and returns results
8. **Sidebar displays** formatted results

## Supported Programming Languages

The extension supports analysis for:
- JavaScript/TypeScript
- Python
- Java
- C/C++
- C#
- Go
- Rust
- Ruby
- PHP
- Swift
- Kotlin
- And more (depends on your LLM's capabilities)

## Configuration Examples

### Ollama (Default)
```
Endpoint: http://localhost:11434
Model: mistral
```

### LM Studio
```
Endpoint: http://localhost:1234
Model: <selected-model-name>
```

### Remote Server
```
Endpoint: http://192.168.1.100:8000
Model: neural-chat
```

## Recommended Models

For best code analysis results, use:

1. **Mistral** - Fast, good balance of speed and quality
2. **Neural Chat** - Optimized for code understanding
3. **CodeGemma** - Google's code-specialized model
4. **Llama 2** - Strong general-purpose capability
5. **Code Llama** - Meta's code-focused model

Download with Ollama:
```bash
ollama run mistral
ollama run neural-chat
ollama run codegemma
ollama run llama2
ollama run codellama
```

## Keyboard Shortcuts

- **Highlight text + Click button** - Analyze highlighted code
- **Ctrl+Enter** (in sidebar) - Run current analysis type
- **Escape** - Close button overlay

## Troubleshooting

### "Cannot connect to LLM"
- ✅ Ensure Ollama/LM Studio is running
- ✅ Check the LLM endpoint in settings (default: `http://localhost:11434`)
- ✅ Verify the model is downloaded: `ollama list` or LM Studio UI
- ✅ Try testing connection in settings

### "Model not found"
- ✅ Download the model: `ollama pull mistral`
- ✅ Ensure model name exactly matches in settings
- ✅ List available models: `ollama list`

### Analysis is slow
- ⚠️ Local LLMs are slower than cloud APIs—this is normal
- ⚠️ Larger models are more powerful but slower
- ⚠️ Try a faster model (Mistral is faster than Llama 2)
- ⚠️ Increase timeout in settings if needed

### "Code is too long"
- Max code length is 50KB
- Try analyzing smaller code blocks or functions

### Results not displaying
- ✅ Wait longer—LLM analysis can take 10-60 seconds
- ✅ Check browser console (F12) for errors
- ✅ Verify LLM connection with "Test Connection" button

## Development

### Project Structure
```
code-analyzer-extension/
├── manifest.json
├── src/
│   ├── background.js
│   ├── content.js
│   └── llm-client.js
├── ui/
│   ├── sidebar.html
│   ├── sidebar.js
│   └── sidebar.css
├── assets/
│   └── icons/
├── docs/
│   └── README.md
└── package.json (optional)
```

### Testing Locally

1. Make changes to files
2. Reload extension in `about:debugging#/runtime/this-firefox`
3. Test on any website with code

### Building for Distribution

1. Create `.xpi` file:
   ```bash
   cd code-analyzer-extension
   zip -r code-analyzer.xpi * -x "*.git*" "*.DS_Store"
   ```

2. Submit to Firefox Add-ons (optional):
   - Sign up at [addons.mozilla.org](https://addons.mozilla.org)
   - Create new add-on listing
   - Upload `.xpi` file

## Privacy & Security

🔒 **No tracking** - Extension doesn't track user behavior  
🔒 **No data collection** - Code is never sent to external services  
🔒 **Local processing** - All analysis happens on your machine  
🔒 **No permissions abuse** - Only uses necessary permissions for functionality  
🔒 **Open source** - Review the code to see exactly what it does  

## Future Enhancements

- [ ] Response caching to avoid re-analyzing same code
- [ ] Custom prompt templates
- [ ] Code-to-test generation
- [ ] Performance metrics and optimization suggestions
- [ ] Dark mode
- [ ] Multiple language support
- [ ] Integration with GitHub/GitLab code reviews
- [ ] Batch analysis of multiple code blocks

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

Having issues? 
- Check the [Troubleshooting](#troubleshooting) section
- Review [Firefox Extension Debugging](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Debugging)
- Create an issue on GitHub with details about your setup

## Acknowledgments

- Built with Firefox WebExtensions API
- LLM support via Ollama and LM Studio
- Icons and design inspired by modern developer tools

## Changelog

### v1.0.0 (Initial Release)
- ✅ Code summarization
- ✅ Code explanation
- ✅ Bug detection
- ✅ Bug fixing
- ✅ Local LLM integration
- ✅ Configurable endpoints
- ✅ Beautiful sidebar UI

---

**Happy coding! 🚀**

Made with ❤️ for developers who value privacy and offline-first tools.
