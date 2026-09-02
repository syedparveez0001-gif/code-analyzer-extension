const api = chrome;
const codeInput = document.getElementById('code');
const analyzeButton = document.getElementById('analyze');
const status = document.getElementById('status');
const results = document.getElementById('results');

function setText(id, value) { document.getElementById(id).textContent = value; }

function renderAnalysis(analysis) {
  setText('metrics', `Lines: ${analysis.lineCount} | Functions: ${analysis.functionCount} | Complexity: ${analysis.complexityLevel} | Reading time: ${analysis.estimatedReadingTime} min`);
  setText('summary', analysis.summary);
  setText('flowchart', analysis.flowchart || 'No control-flow elements detected.');
  const findings = document.getElementById('findings');
  findings.replaceChildren();
  if (!analysis.cveVulnerabilities.length) {
    findings.textContent = 'No heuristic security findings detected.';
  } else {
    analysis.cveVulnerabilities.forEach(finding => {
      const item = document.createElement('div');
      item.className = 'finding';
      item.textContent = `[${finding.severity}] ${finding.type}: ${finding.description} Fix: ${finding.remediation}`;
      findings.appendChild(item);
    });
  }
  results.hidden = false;
}

analyzeButton.addEventListener('click', async () => {
  const code = codeInput.value.trim();
  if (!code) { status.textContent = 'Enter a code snippet first.'; return; }
  analyzeButton.disabled = true;
  status.textContent = 'Analyzing locally...';
  try {
    const [tab] = await api.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) throw new Error('No active tab is available.');
    const response = await api.tabs.sendMessage(tab.id, { type: 'analyzeCode', code });
    if (!response?.success) throw new Error(response?.error || 'Analysis failed.');
    renderAnalysis(response.analysis);
    status.textContent = 'Analysis complete. Code was not uploaded.';
  } catch (error) {
    status.textContent = error.message || 'Open a normal webpage and try again.';
  } finally {
    analyzeButton.disabled = false;
  }
});
