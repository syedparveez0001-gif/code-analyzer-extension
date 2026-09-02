# Code Analyzer Extension

Two self-contained browser-extension versions are provided in this repository:

- `chrome/` - Chrome/Chromium Manifest V3 extension using the `chrome.*` APIs.
- `firefox/` - Firefox Manifest V3 extension using the `browser.*` APIs.

## Features

- Select code on any webpage and click **Analyze**.
- Local static analysis with line count, function count, cyclomatic-complexity estimate, and reading-time estimate.
- Pattern-based detection for common SQL injection, command injection, hardcoded credential, XSS, insecure-hash, and buffer-overflow risks.
- Code summary and a simple text flowchart.
- Stores the last result and total analysis count locally.
- No external service or network request is required for analysis.

## Install locally

### Chrome or Chromium

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Choose the `chrome/` directory.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Select **Load Temporary Add-on**.
3. Choose `firefox/manifest.json`.

After installation, highlight code on a webpage and select **Analyze**. Reload the extension after changing files.

## Privacy

Analysis is performed in the content script and stored only in the browser's local extension storage. The extension does not upload selected code.

## Limitations

The vulnerability checks are heuristic pattern matches, not a replacement for a dedicated SAST tool or security review. Results should be manually verified.
