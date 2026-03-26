/**
 * Sidebar Panel Script
 * Handles UI interactions and analysis requests
 */

const codeInput = document.getElementById('code-input');
const loadingDiv = document.getElementById('loading');
const resultsDiv = document.getElementById('results');
const errorDiv = document.getElementById('error');
const connectionErrorDiv = document.getElementById('connection-error');
const resultTitle = document.getElementById('result-title');
const resultContent = document.getElementById('result-content');
const errorMessage = document.getElementById('error-message');

const summarizeBtn = document.getElementById('summarize-btn');
const explainBtn = document.getElementById('explain-btn');
const bugsBtn = document.getElementById('bugs-btn');
const fixBtn = document.getElementById('fix-btn');
const clearBtn = document.getElementById('clear-btn');
const copyBtn = document.getElementById('copy-btn');

const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const testConnectionBtn = document.getElementById('test-connection-btn');
const saveConfigBtn = document.getElementById('save-config-btn');
const statusMessage = document.getElementById('status-message');
const llmEndpointInput = document.getElementById('llm-endpoint');
const llmModelInput = document.getElementById('llm-model');
const llmTimeoutInput = document.getElementById('llm-timeout');

let currentAnalysisType = '';

// Event listeners
summarizeBtn.addEventListener('click', () => analyze('summarize'));
explainBtn.addEventListener('click', () => analyze('explain'));
bugsBtn.addEventListener('click', () => analyze('bugs'));
fixBtn.addEventListener('click', () => analyze('fix'));
clearBtn.addEventListener('click', clearCode);
copyBtn.addEventListener('click', copyResults);
settingsBtn.addEventListener('click', toggleSettings);
testConnectionBtn.addEventListener('click', testConnection);
saveConfigBtn.addEventListener('click', saveConfig);

// Listen for code from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'codeSelected') {
    codeInput.value = request.code;
    codeInput.focus();
  }
});

// Load config on startup
loadConfig();

async function analyze(type) {
  const code = codeInput.value.trim();

  if (!code) {
    showError('Please enter or select code to analyze');
    return;
  }

  currentAnalysisType = type;
  showLoading(true);
  hideError();

  const analysisLabels = {
    summarize: 'Code Summary',
    explain: 'Code Explanation',
    bugs: 'Bug Analysis',
    fix: 'Fixed Code'
  };

  try {
    const response = await chrome.runtime.sendMessage({
      type: 'analyze',
      code: code,
      analysisType: type
    });

    if (response.success) {
      resultTitle.textContent = analysisLabels[type];
      resultContent.textContent = response.result;
      showLoading(false);
      showResults(true);
    } else {
      showLoading(false);
      if (response.error && response.error.includes('connection')) {
        showConnectionError(true);
      } else {
        showError(response.error || 'Analysis failed. Make sure your LLM is running.');
      }
    }
  } catch (error) {
    showLoading(false);
    showError('Failed to send analysis request: ' + error.message);
  }
}

function clearCode() {
  codeInput.value = '';
  showResults(false);
  hideError();
  codeInput.focus();
}

function copyResults() {
  const text = resultContent.textContent;
  navigator.clipboard.writeText(text).then(() => {
    const originalText = copyBtn.textContent;
    copyBtn.textContent = '✅ Copied!';
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 2000);
  }).catch(err => {
    showError('Failed to copy: ' + err.message);
  });
}

function toggleSettings() {
  settingsPanel.classList.toggle('hidden');
}

async function loadConfig() {
  try {
    const response = await chrome.runtime.sendMessage({
      type: 'getLLMConfig'
    });

    llmEndpointInput.value = response.endpoint;
    llmModelInput.value = response.model;
    llmTimeoutInput.value = response.timeout;
  } catch (error) {
    console.error('Failed to load config:', error);
  }
}

async function testConnection() {
  testConnectionBtn.disabled = true;
  testConnectionBtn.textContent = '⏳ Testing...';
  statusMessage.className = 'status-message';

  try {
    const response = await chrome.runtime.sendMessage({
      type: 'checkLLM'
    });

    if (response.connected) {
      statusMessage.className = 'status-message success';
      statusMessage.textContent = '✅ Connected to LLM successfully!';
    } else {
      statusMessage.className = 'status-message error';
      statusMessage.textContent = '❌ Failed to connect to LLM. Check your endpoint.';
    }
  } catch (error) {
    statusMessage.className = 'status-message error';
    statusMessage.textContent = '❌ Error: ' + error.message;
  } finally {
    testConnectionBtn.disabled = false;
    testConnectionBtn.textContent = 'Test Connection';
  }
}

async function saveConfig() {
  const endpoint = llmEndpointInput.value.trim();
  const model = llmModelInput.value.trim();
  const timeout = parseInt(llmTimeoutInput.value) || 30000;

  if (!endpoint || !model) {
    statusMessage.className = 'status-message error';
    statusMessage.textContent = '❌ Please fill in all fields';
    return;
  }

  saveConfigBtn.disabled = true;
  saveConfigBtn.textContent = '⏳ Saving...';

  try {
    await chrome.runtime.sendMessage({
      type: 'setLLMConfig',
      endpoint: endpoint,
      model: model,
      timeout: timeout
    });

    statusMessage.className = 'status-message success';
    statusMessage.textContent = '✅ Configuration saved!';
    setTimeout(() => {
      toggleSettings();
    }, 1500);
  } catch (error) {
    statusMessage.className = 'status-message error';
    statusMessage.textContent = '❌ Failed to save: ' + error.message;
  } finally {
    saveConfigBtn.disabled = false;
    saveConfigBtn.textContent = 'Save Config';
  }
}

function showLoading(show) {
  loadingDiv.classList.toggle('hidden', !show);
}

function showResults(show) {
  resultsDiv.classList.toggle('hidden', !show);
}

function showError(message) {
  errorMessage.textContent = message;
  errorDiv.classList.remove('hidden');
  connectionErrorDiv.classList.add('hidden');
}

function showConnectionError(show) {
  connectionErrorDiv.classList.toggle('hidden', !show);
}

function hideError() {
  errorDiv.classList.add('hidden');
  connectionErrorDiv.classList.add('hidden');
}

// Handle sidebar visibility
chrome.runtime.sendMessage({ type: 'openSidebar' }).catch(() => {
  // Sidebar might already be open
});
