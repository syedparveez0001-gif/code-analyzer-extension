/**
 * LLM Client - Wrapper for local LLM API communication
 * Supports Ollama, LM Studio, and compatible endpoints
 */

class LLMClient {
  constructor() {
    this.endpoint = 'http://localhost:11434'; // Default Ollama endpoint
    this.model = 'mistral'; // Default model
    this.timeout = 30000; // 30 seconds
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
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LLMClient;
}
