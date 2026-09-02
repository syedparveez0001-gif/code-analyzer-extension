// ============ CODE ANALYZER FIREFOX BACKGROUND SCRIPT v3.0.0 ============
// Firefox extension background script - reliable with fallbacks

// Storage defaults
const STORAGE_DEFAULTS = {
  lastAnalysis: null,
  totalAnalyses: 0,
  settings: {
    autoAnalyze: true,
    showComplexity: true,
    showCVE: true,
    showSummary: true
  }
};

// Initialize on install
browser.runtime.onInstalled.addListener(async (details) => {
  try {
    const existingData = await storageLocal.get(STORAGE_DEFAULTS);
    const merged = { ...STORAGE_DEFAULTS, ...existingData };
    const toSet = {};
    if (!existingData.lastAnalysis) toSet.lastAnalysis = null;
    if (existingData.totalAnalyses === undefined) toSet.totalAnalyses = 0;
    if (Object.keys(toSet).length > 0) {
      await storageLocal.set(toSet);
    }
    console.log('Code Analyzer Firefox extension v3.0.0 initialized');
  } catch (error) {
    console.warn('Storage init warning:', error.message);
  }
});

// Message handler
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  try {
    if (request.type === 'analysisResult') {
      // Store analysis result
      storageLocal.get('totalAnalyses', (result) => {
        const count = (result.totalAnalyses || 0) + 1;
        storageLocal.set({ totalAnalyses: count });
      });
      // Store last analysis
      storageLocal.set({ lastAnalysis: request.analysis });
      return true;
    }
    if (request.type === 'getStats') {
      storageLocal.get(['totalAnalyses', 'lastAnalysis'], (result) => {
        const stats = {
          totalAnalyses: result.totalAnalyses || 0,
          version: '3.0.0',
          localProcessing: true
        };
        if (result.lastAnalysis) {
          stats.lastAnalysis = {
            complexity: result.lastAnalysis.cyclomaticComplexity,
            cveCount: result.lastAnalysis.cveVulnerabilities
              ? result.lastAnalysis.cveVulnerabilities.length
              : 0,
            timestamp: result.lastAnalysis.analysisTimestamp
          };
        }
        sendResponse(stats);
      });
      return true;
    }
    if (request.type === 'healthCheck') {
      sendResponse({
        status: 'healthy', version: '3.0.0', localAnalysis: true,
        cveDatabaseSize: 7
      });
      return true;
    }
  } catch (error) {
    console.error('Background message error:', error);
  }
  return true;
});

// Helper for storage
const storageLocal = browser.storage.local;

// Badge update
function updateBadge(text) {
  try {
    const cleanText = text.substring(0, 40);
    browser.action.setBadgeText({ text: cleanText });
    browser.action.setBadgeBackgroundColor({ color: '#667eea' });
  } catch (error) {
    // Non-critical
  }
}

// On startup
browser.runtime.onStartup.addListener(async () => {
  try {
    const testData = await storageLocal.get('testKey');
    console.log('Code Analyzer Firefox: Storage verified');
    const { totalAnalyses } = await storageLocal.get('totalAnalyses');
    if (typeof totalAnalyses !== 'number') {
      await storageLocal.set({ totalAnalyses: 0 });
    }
  } catch (error) {
    console.warn('Startup check issue:', error.message);
  }
});