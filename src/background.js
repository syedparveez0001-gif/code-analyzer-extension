/**
 * Background Service Worker
 * Handles messaging, LLM API calls, and extension state
 */

// Initialize LLM client
const llmClient = new (typeof importScripts !== 'undefined' ? class LLMClient {
  constructor() {
    this.endpoint = 'http://localhost:11434';
    this.model = 'mistral';
    this.timeout = 30000;
    this.loadConfig();
  }

  async loadConfig() {
    const config = await chrome.storage.local.get(['llmEndpoint', 'llmModel', 'llmTimeout']);
    if (config.llmEndpoint) this.endpoint = config.llmEndpoint;
    if (config.llmModel) this.model = config.llmModel;
    if (config.llmTimeout) this.timeout = config.llmTimeout;
  }

  async setConfig(endpoint, model, timeout) {
    this.endpoint = endpoint;
    this.model = model;
    this.timeout = timeout;
    await chrome.storage.local.set({
      llmEndpoint: endpoint,
      llmModel: model,
      llmTimeout: timeout
    });
  }

  async checkConnection() {
    try {
      const response = await this._fetchWithTimeout(`${this.endpoint}/api/tags`, {
        method: 'GET'
      });
      const data = await response.json();
      return data.models && data.models.length > 0;
    } catch (error) {
      console.error('LLM connection check failed:', error);
      return false;
    }
  }

  async analyze(code, analysisType) {
    const prompt = this._buildPrompt(code, analysisType);
    return this._callLLM(prompt, analysisType);
  }

  _buildPrompt(code, analysisType) {
    const baseContext = `You are an expert code analyzer. Analyze the following code and provide clear, concise responses.`;

    const prompts = {
      summarize: `${baseContext}\n\nProvide a brief 2-3 sentence summary of what this code does:\n\n\`\`\`\n${code}\n\`\`\``,
      explain: `${baseContext}\n\nExplain this code in detail, breaking down each section and explaining what it does:\n\n\`\`\`\n${code}\n\`\`\``,
      bugs: `${baseContext}\n\nIdentify potential bugs, issues, or problems in this code. For each issue found, explain:\n1. What the problem is\n2. Why it's a problem\n3. How it could affect the program\n\nCode:\n\`\`\`\n${code}\n\`\`\``,
      fix: `${baseContext}\n\nAnalyze this code for bugs and provide a corrected version. Show:\n1. The original issues found\n2. A corrected version of the code\n3. Brief explanation of changes made\n\nCode:\n\`\`\`\n${code}\n\`\`\``
    };

    return prompts[analysisType] || prompts.summarize;
  }

  async _callLLM(prompt, analysisType) {
    try {
      const response = await this._fetchWithTimeout(`${this.endpoint}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.model,
          prompt: prompt,
          stream: false,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`LLM API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        type: analysisType,
        result: data.response || data.text || '',
        model: this.model
      };
    } catch (error) {
      console.error(`LLM analysis failed (${analysisType}):`, error);
      return {
        success: false,
        type: analysisType,
        error: error.message,
        suggestion: 'Make sure your local LLM is running (e.g., Ollama running on http://localhost:11434)'
      };
    }
  }

  async _fetchWithTimeout(url, options = {}) {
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
} : class {})();

// Message handler from content script and sidebar
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'analyze') {
    handleAnalysis(request, sendResponse);
    return true; // Keep channel open for async response
  } else if (request.type === 'checkLLM') {
    handleCheckLLM(sendResponse);
    return true;
  } else if (request.type === 'setLLMConfig') {
    handleSetConfig(request, sendResponse);
    return true;
  } else if (request.type === 'getLLMConfig') {
    handleGetConfig(sendResponse);
    return true;
  }
});

async function handleAnalysis(request, sendResponse) {
  const { code, analysisType } = request;
  
  if (!code || !code.trim()) {
    sendResponse({
      success: false,
      error: 'No code provided for analysis'
    });
    return;
  }

  if (code.length > 50000) {
    sendResponse({
      success: false,
      error: 'Code is too long (max 50KB). Please select a smaller portion.'
    });
    return;
  }

  const result = await llmClient.analyze(code, analysisType);
  sendResponse(result);
}

async function handleCheckLLM(sendResponse) {
  const isConnected = await llmClient.checkConnection();
  sendResponse({ connected: isConnected });
}

async function handleSetConfig(request, sendResponse) {
  const { endpoint, model, timeout } = request;
  await llmClient.setConfig(endpoint, model, timeout || 30000);
  sendResponse({ success: true });
}

async function handleGetConfig(sendResponse) {
  sendResponse({
    endpoint: llmClient.endpoint,
    model: llmClient.model,
    timeout: llmClient.timeout
  });
}

// Initialize storage defaults on install/update
chrome.runtime.onInstalled.addListener(async (details) => {
  const config = await chrome.storage.local.get(['llmEndpoint', 'llmModel']);
  
  if (!config.llmEndpoint) {
    await chrome.storage.local.set({
      llmEndpoint: 'http://localhost:11434',
      llmModel: 'mistral',
      llmTimeout: 30000
    });
  }
});
