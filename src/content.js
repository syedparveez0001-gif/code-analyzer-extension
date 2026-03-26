/**
 * Content Script
 * Runs on web pages and detects code highlighting
 */

let currentHighlightedCode = '';
let analyzeButton = null;

// Monitor text selection
document.addEventListener('mouseup', handleTextSelection);
document.addEventListener('keyup', handleTextSelection);

function handleTextSelection() {
  const selectedText = window.getSelection().toString().trim();
  
  if (selectedText && selectedText.length > 0) {
    currentHighlightedCode = selectedText;
    showAnalyzeButton();
  } else {
    hideAnalyzeButton();
  }
}

function showAnalyzeButton() {
  if (analyzeButton) return;

  analyzeButton = document.createElement('div');
  analyzeButton.id = 'code-analyzer-button';
  analyzeButton.textContent = '🔍 Analyze Code';
  analyzeButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 12px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    z-index: 10000;
    border: none;
    transition: all 0.3s ease;
  `;

  analyzeButton.addEventListener('mouseenter', () => {
    analyzeButton.style.transform = 'scale(1.05)';
    analyzeButton.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
  });

  analyzeButton.addEventListener('mouseleave', () => {
    analyzeButton.style.transform = 'scale(1)';
    analyzeButton.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
  });

  analyzeButton.addEventListener('click', onAnalyzeClick);
  document.body.appendChild(analyzeButton);
}

function hideAnalyzeButton() {
  if (analyzeButton) {
    analyzeButton.remove();
    analyzeButton = null;
  }
}

function onAnalyzeClick() {
  if (!currentHighlightedCode) return;

  // Open sidebar
  chrome.runtime.sendMessage({
    type: 'openSidebar'
  }, () => {
    // Send code to sidebar
    chrome.runtime.sendMessage({
      type: 'codeSelected',
      code: currentHighlightedCode
    });
  });

  hideAnalyzeButton();
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'getSelectedCode') {
    sendResponse({ code: currentHighlightedCode });
  }
});
