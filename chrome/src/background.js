// ============ CODE ANALYZER BACKGROUND SCRIPT v3.0.0 ============
// Handles extension lifecycle, storage, and messaging
// Enhanced with code summarization support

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
chrome.runtime.onInstalled.addListener(async (details) => {
  try {
    const existingData = await chrome.storage.local.get(STORAGE_DEFAULTS);
    const merged = { ...STORAGE_DEFAULTS, ...existingData };
    const toSet = {};
    if (!existingData.lastAnalysis) toSet.lastAnalysis = null;
    if (existingData.totalAnalyses === undefined) toSet.totalAnalyses = 0;
    if (Object.keys(toSet).length > 0) {
      await chrome.storage.local.set(toSet);
    }
    console.log('Code Analyzer extension v3.0.0 initialized');
  } catch (error) {
    console.warn('Storage init warning:', error.message);
  }
});

// Message handler
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  try {
    if (request.type === 'analysisResult') {
      handleAnalysisResult(request.analysis);
      return true;
    }
    if (request.type === 'getStats') {
      sendStats(sendResponse);
      return true;
    }
    if (request.type === 'healthCheck') {
      sendResponse({
        status: 'healthy', version: '3.0.0',
        localAnalysis: true,
        cveDatabaseSize: 7
      });
      return true;
    }
  } catch (error) {
    console.error('Background message error:', error);
    try { sendResponse({ success: false, error: 'Internal system error' }); } catch (e) {}
  }
  return true;
});

async function handleAnalysisResult(analysis) {
  try {
    chrome.storage.local.get(['totalAnalyses'], async (result) => {
      const currentCount = result.totalAnalyses || 0;
      await chrome.storage.local.set({ totalAnalyses: currentCount + 1 });
    });
    await chrome.storage.local.set({ lastAnalysis: analysis });
  } catch (error) {
    console.warn('Failed to store analysis result:', error.message);
  }
}

function sendStats(sendResponse) {
  try {
    chrome.storage.local.get(['totalAnalyses', 'lastAnalysis', 'settings'], (result) => {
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
  } catch (error) {
    sendResponse({ totalAnalyses: 0, version: '3.0.0', localProcessing: true, error: 'Stats unavailable' });
  }
}

function updateBadge(text) {
  try {
    const cleanText = text.substring(0, 40);
    chrome.action.setBadgeText({ text: cleanText });
    chrome.action.setBadgeBackgroundColor({ color: '#667eea' });
  } catch (error) {
    // Non-critical
  }
}

chrome.runtime.onStartup.addListener(async () => {
  try {
    const testData = await chrome.storage.local.get('testKey');
    console.log('Code Analyzer: Storage verified on startup');
    const { totalAnalyses } = await chrome.storage.local.get('totalAnalyses');
    if (typeof totalAnalyses !== 'number') {
      await chrome.storage.local.set({ totalAnalyses: 0 });
    }
  } catch (error) {
    console.warn('Startup health check issue:', error.message);
  }
});