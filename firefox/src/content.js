// ============ CODE ANALYZER FIREFOX CONTENT SCRIPT v3.0.0 ============
// Adapted from Chrome version - works in Firefox with minor API adjustments
// Features: Static analysis + CVE detection + Code summarization + Flowchart representation

// CVE Vulnerability Pattern Database (same as Chrome)
const CVE_PATTERNS = {
  'SQL_Injection': {
    patterns: [
      /(SELECT.*FROM|INSERT INTO|UPDATE.*SET|DELETE FROM).*(%|'|";)/gi,
      /union\s+select/gi,
      /drop\s+table/gi,
      /(1|1=1|' OR '1'='1)/gi
    ],
    severity: 'Critical',
    description: 'Potential SQL Injection vulnerability'
  },
  'OS_Command_Injection': {
    patterns: [
      /system\(|exec\(|popen\(|shell_exec/gi,
      /`[^`]*\$[^`]*`/gi
    ],
    severity: 'Critical',
    description: 'Potential OS Command Injection'
  },
  'Hardcoded_Credentials': {
    patterns: [
      /(password|passwd|secret|token|key)\s*[=:]\s*['"][^'"]+['"]/gi,
      /(AWS|api|sk_live|pk_live)\s*[=:]\s*['"][^'"]+['"]/gi
    ],
    severity: 'High',
    description: 'Potential hardcoded credentials'
  },
  'Cross_Site_Scripting_XSS': {
    patterns: [
      /innerHTML\s*=/gi,
      /outerHTML\s*=/gi,
      /document\.write\s*\(/gi,
      /eval\s*\(/gi
    ],
    severity: 'High',
    description: 'Potential XSS vulnerability'
  },
  'Insecure_Hash': {
    patterns: [
      /(md5|sha1)\s*\(/gi,
      /createHash\('md5'\)|createHash\('sha1'\)/gi
    ],
    severity: 'Medium',
    description: 'Insecure hash algorithm detected'
  },
  'Hardcoded_Password_SANS': {
    patterns: /(password|passwd|credential)\s*[=:]\s*['"][^'"]{4,}['"]/gi,
    severity: 'Critical',
    description: 'SANS Top 25: Hardcoded password'
  },
  'Buffer_Error_SANS': {
    patterns: /(strcpy|strcat|sprintf|gets)\s*\(/gi,
    severity: 'Critical',
    description: 'SANS Top 25: Buffer overflow risk'
  }
};

const REMEDIATIONS = {
  SQL_Injection: 'Use parameterized queries or prepared statements; never concatenate user input into SQL.',
  OS_Command_Injection: 'Avoid shell execution where possible. If required, use a safe argument array and strict allowlists.',
  Hardcoded_Credentials: 'Move secrets to a managed secret store or environment configuration and rotate exposed credentials.',
  Cross_Site_Scripting_XSS: 'Use textContent or a trusted sanitizer and apply context-appropriate output encoding.',
  Insecure_Hash: 'Use a modern password KDF such as Argon2id, scrypt, or bcrypt, or SHA-256+ for non-password integrity hashes.',
  Hardcoded_Password_SANS: 'Remove the password from source, rotate it, and load it from a secure secret manager.',
  Buffer_Error_SANS: 'Use bounds-checked APIs and validate buffer sizes before copying input.'
};

// Analysis functions (same as Chrome)
function calculateCyclomaticComplexity(code) {
  try {
    if (!code || typeof code !== 'string') return 1;
    const keywords = ['if', 'else', 'for', 'while', 'switch', 'case', 'catch', '&&', '||', '?'];
    let complexity = 1;
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, 'g');
      const matches = code.match(regex);
      if (matches) {
        complexity += matches.length;
      }
    }
    return Math.max(1, complexity);
  } catch (e) {
    return 1;
  }
}

function countFunctions(code) {
  try {
    if (!code || typeof code !== 'string') return 0;
    const regex = /function\s+\w+|const\s+\w+=\s*function|async\s+function\s+\w+/g;
    const matches = code.match(regex);
    return matches ? matches.length : 0;
  } catch (e) {
    return 0;
  }
}

function countLines(code) {
  try {
    if (!code || typeof code !== 'string') return 0;
    return code.split('\n').length;
  } catch (e) {
    return 0;
  }
}

function estimateReadingTime(lines) {
  try {
    const estimatedWords = lines * 10 || 0;
    return Math.ceil(estimatedWords / 200);
  } catch (e) {
    return 0;
  }
}

function calculateComplexityLevel(complexity) {
  try {
    if (complexity <= 5) return 'Low';
    if (complexity <= 10) return 'Medium';
    if (complexity <= 20) return 'High';
    return 'Very High';
  } catch (e) {
    return 'Unknown';
  }
}

// CVE Detection (same as Chrome)
function detectCVEs(code) {
  const results = [];
  try {
    if (!code || typeof code !== 'string' || code.length === 0) return results;
    for (const [vulnName, patternObj] of Object.entries(CVE_PATTERNS)) {
      try {
        let foundMatch = false;
        for (const pattern of patternObj.patterns) {
          if (pattern.test(code)) { foundMatch = true; break; }
        }
        if (foundMatch) {
          results.push({
            type: vulnName,
            severity: patternObj.severity,
            description: patternObj.description,
            remediation: REMEDIATIONS[vulnName]
          });
        }
      } catch (e) { continue; }
    }
    const severityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3, 'Unknown': 4 };
    results.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
  } catch (e) {}
  return results;
}

// --- NEW: Code Summarization with ASCII Flowchart ---
function generateCodeSummary(code) {
  try {
    if (!code || typeof code !== 'string' || code.length === 0) {
      return { summary: 'No code provided', flowchart: '', functions: [] };
    }

    // Extract likely function names
    const funcRegex = /function\s+(\w+)|const\s+(\w+)=\s*function|async\s+function\s+(\w+)/g;
    const funcMatches = code.matchAll(funcRegex);
    const functions = [];
    for (const m of funcMatches) {
      const name = m[1] || m[2] || m[3];
      if (name) functions.push(name);
    }

    // Simple summary: first few meaningful lines
    const lines = code.split('\n').filter(l => l.trim().length > 0 && !l.trim().startsWith('//') && !l.trim().startsWith('/*'));
    const summaryLines = lines.slice(0, 3).map(l => l.trim().substring(0, 50));
    const summary = summaryLines.length > 0 ? summaryLines.join(' ... ') : 'No descriptive code found';

    // Generate simple ASCII flowchart
    const flowchart = generateASCIIFlowchart(code, functions);

    return { summary, flowchart, functions };
  } catch (e) {
    return { summary: 'Error generating summary', flowchart: '', functions: [] };
  }
}

function generateASCIIFlowchart(code, functions) {
  try {
    let flowchart = '';
    flowchart += '┌─────────────────┐\n';
    flowchart += '│  Code Analysis  │\n';
    flowchart += '└─────────────────┘\n';

    if (functions.length > 0) {
      functions.forEach((fn, i) => {
        flowchart += `┌────────────┐\n`;
        flowchart += `│  ${fn}  │\n`;
        flowchart += `└────────────┘\n`;
        if (i < functions.length - 1) {
          flowchart += '      ↓\n';
        }
      });
    }

    if (code.includes('if') || code.includes('else')) {
      flowchart += '      → if/else branches\n';
    }
    if (code.includes('for') || code.includes('while')) {
      flowchart += '      → loops detected\n';
    }
    if (code.includes('function') || code.includes('const')) {
      flowchart += '→ function definitions\n';
    }

    return flowchart;
  } catch (e) {
    return 'Flowchart generation error';
  }
}

// Main analysis (same as Chrome)
function analyzeCode(code) {
  try {
    if (!code || typeof code !== 'string') {
      return {
        cyclomaticComplexity: 1,
        functionCount: 0,
        lineCount: 0,
        estimatedReadingTime: 0,
        complexityLevel: 'Unknown',
        cveVulnerabilities: [],
        summary: 'No code provided',
        flowchart: '',
        functions: [],
        analysisTimestamp: new Date().toISOString()
      };
    }

    function escapeHTML(value) {
      return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[character]));
    }

    const cveResults = detectCVEs(code);
    const complexity = calculateCyclomaticComplexity(code);
    const funcCount = countFunctions(code);
    const lineCount = countLines(code);
    const readTime = estimateReadingTime(lineCount);
    const complexityLevel = calculateComplexityLevel(complexity);
    const { summary, flowchart, functions } = generateCodeSummary(code);

    return {
      cyclomaticComplexity: complexity,
      functionCount: funcCount,
      lineCount: lineCount,
      estimatedReadingTime: readTime,
      complexityLevel: complexityLevel,
      cveVulnerabilities: cveResults,
      summary: summary,
      flowchart: flowchart,
      functions: functions,
      analysisTimestamp: new Date().toISOString()
    };
  } catch (e) {
    return {
      cyclomaticComplexity: 1,
      functionCount: 0,
      lineCount: 0,
      estimatedReadingTime: 0,
      complexityLevel: 'Unknown',
      cveVulnerabilities: [],
      summary: 'Analysis error',
      flowchart: '',
      functions: [],
      analysisTimestamp: new Date().toISOString()
    };
  }
}

// UI Variables
let currentSelectedCode = '';
let analyzeButton = null;

// Initialize event listeners
document.addEventListener('mouseup', handleTextSelection);
document.addEventListener('keyup', handleTextSelection);

function handleTextSelection() {
  try {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText && selectedText.length > 0) {
      currentSelectedCode = selectedText;
      showAnalyzeButton();
    } else {
      hideAnalyzeButton();
    }
  } catch (e) {}
}

function showAnalyzeButton() {
  try {
    if (analyzeButton) return;
    analyzeButton = document.createElement('button');
    analyzeButton.id = 'code-analyzer-button';
    analyzeButton.textContent = 'Analyze';
    analyzeButton.style.cssText = `
      position: fixed; bottom: 20px; right: 20px;
      background: #667eea; color: white; padding: 12px 20px;
      border: none; border-radius: 25px; cursor: pointer;
      font-size: 14px; font-weight: 600; box-shadow: 0 4px 15px rgba(102,126,234,0.4);
      z-index: 10000; transition: all 0.3s ease;
    `;
    analyzeButton.addEventListener('mouseenter', () => {
      try { analyzeButton.style.transform = 'scale(1.05)'; analyzeButton.style.boxShadow = '0 6px 20px rgba(102,126,234,0.6)'; } catch (e) {}
    });
    analyzeButton.addEventListener('mouseleave', () => {
      try { analyzeButton.style.transform = 'scale(1)'; analyzeButton.style.boxShadow = '0 4px 15px rgba(102,126,234,0.4)'; } catch (e) {}
    });
    analyzeButton.addEventListener('click', onAnalyzeClick);
    document.body.appendChild(analyzeButton);
  } catch (e) {}
}

function hideAnalyzeButton() {
  try {
    if (analyzeButton) { analyzeButton.remove(); analyzeButton = null; }
  } catch (e) {}
}

function onAnalyzeClick() {
  try {
    if (!currentSelectedCode) return;
    const analysis = analyzeCode(currentSelectedCode);
    browser.runtime.sendMessage({
      type: 'analysisResult',
      code: currentSelectedCode,
      analysis: analysis
    });
    showResultsPanel(analysis);
  } catch (e) {
    try {
      chrome?.notifications?.create({
        type: 'basic', title: 'Code Analyzer Error',
        message: 'Failed to analyze code. Please try again.'
      });
    } catch (e2) {}
  }
}

function showResultsPanel(analysis) {
  try {
    const existing = document.getElementById('code-analyzer-results');
    if (existing) existing.remove();

    const cveHtml = analysis.cveVulnerabilities && analysis.cveVulnerabilities.length > 0
      ? `<div style="background: #fff3f3; border: 1px solid #ff7878; padding: 10px; border-radius: 4px; margin-bottom: 15px; font-size: 12px;">
          <div style="font-weight: bold; color: #c53030; margin-bottom: 5px;">⚠️ Vulnerabilities Detected: ${analysis.cveVulnerabilities.length}</div>
          ${analysis.cveVulnerabilities.map(vuln => `
            <div style="margin: 3px 0; display: flex; align-items: baseline;">
              <span style="color: #c53030; margin-right: 8px;">[${escapeHTML(vuln.severity)}]</span>
              <span>${escapeHTML(vuln.type)}: ${escapeHTML(vuln.description)}<br><small>Fix: ${escapeHTML(vuln.remediation)}</small></span>
            </div>
          `).join('')}
        </div>`
      : '<div style="color: #4caf50; margin-bottom: 10px;">✅ No critical vulnerabilities detected.</div>';

    const resultsDiv = document.createElement('div');
    resultsDiv.id = 'code-analyzer-results';
    resultsDiv.style.cssText = `
      position: fixed; bottom: 100px; right: 20px;
      background: white; color: #333; padding: 20px;
      border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.25);
      z-index: 10001; width: 320px; font-family: 'Segoe UI', sans-serif;
      animation: fadeIn 0.3s ease; border: 1px solid #e0e0e0;
    `;

    resultsDiv.innerHTML = `
      <div style="font-size: 12px; color: #666; margin-bottom: 10px;">Code Analyzer Results</div>
      <div style="display: flex; justify-content: space-between; font-size: 11px; color: #666; margin-bottom: 8px;">
        <span>Lines: ${analysis.lineCount}</span>
        <span>Functions: ${analysis.functionCount}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 11px; color: #666; margin-bottom: 8px;">
        <span>Complexity: ${analysis.complexityLevel}</span>
        <span>Est. Reading: ${analysis.estimatedReadingTime} min</span>
      </div>
      <div style="margin: 15px 0; padding: 15px; background: #f8f9fa; border-radius: 4px; border-left: 4px solid #667eea; font-size: 13px; line-height: 1.5;">
        <div style="font-weight: 600; color: #333; margin-bottom: 8px;">Code Summary</div>
        <div style="color: #555; white-space: pre-wrap;">${escapeHTML(analysis.summary)}</div>
        <pre style="margin-top: 10px; font-size: 11px; color: #888; white-space: pre-wrap;">${escapeHTML(analysis.flowchart)}</pre>
      </div>
      ${cveHtml}
      <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee;">
        <button id="close-analyzer" style="width: 100%; background: #f0f0f0; color: #333; border: none; padding: 8px; border-radius: 4px; cursor: pointer; font-size: 12px; margin-top: 8px;">Close</button>
      </div>
    `;

    document.body.appendChild(resultsDiv);
    resultsDiv.querySelector('#close-analyzer').addEventListener('click', () => { try { resultsDiv.remove(); } catch (e) {} });
    setTimeout(() => { try { if (resultsDiv.parentNode) resultsDiv.remove(); } catch (e) {} }, 10000);
  } catch (e) {}
}

// Message handler
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  try {
    if (request.type === 'getSelectedCode') {
      sendResponse({ code: currentSelectedCode });
    }
    if (request.type === 'analysisRequested') {
      if (currentSelectedCode) {
        const analysis = analyzeCode(currentSelectedCode);
        sendResponse({ success: true, analysis });
      } else {
        sendResponse({ success: false, error: 'No code selected' });
      }
    }
    if (request.type === 'analyzeCode') {
      const code = typeof request.code === 'string' ? request.code.trim() : '';
      if (!code) {
        sendResponse({ success: false, error: 'Paste or enter a code snippet first.' });
      } else if (code.length > 50000) {
        sendResponse({ success: false, error: 'Code snippets are limited to 50 KB.' });
      } else {
        const analysis = analyzeCode(code);
        sendResponse({ success: true, analysis });
      }
    }
  } catch (e) {
    try { sendResponse({ success: false, error: 'Analysis error' }); } catch (e2) {}
  }
  return true;
});