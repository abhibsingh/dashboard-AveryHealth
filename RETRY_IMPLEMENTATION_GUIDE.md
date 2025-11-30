# Retry Implementation Guide for Test Cases

This document outlines multiple approaches to include retry information for each test case in the dashboard.

## Approach 1: Parse Retries from HTML Reports (Recommended)

### Overview
Extract retry information directly from HTML test reports if the test framework logs retry attempts.

### Implementation Steps

#### 1.1 Update Test Report Parser
Add retry extraction logic to `test-report-parser.js`:

```javascript
// In extractSteps method
extractSteps(doc) {
    const steps = [];
    const stepDetails = doc.querySelectorAll('.tc');
    
    stepDetails.forEach((detail, index) => {
        // ... existing code ...
        
        // NEW: Extract retry information
        // Option A: Check for retry indicators in the step title or metadata
        const retryIndicator = detail.querySelector('.retry-count, .attempt-count, [data-retries]');
        const retryCount = retryIndicator ? parseInt(retryIndicator.textContent || retryIndicator.getAttribute('data-retries') || '0') : 0;
        
        // Option B: Check for multiple attempts in step history
        const attemptHistory = detail.querySelectorAll('.attempt, .retry-attempt');
        const retries = attemptHistory ? attemptHistory.length - 1 : 0; // Subtract 1 for initial attempt
        
        // Option C: Parse from step title (e.g., "Step 1 (Retry 2)")
        const titleMatch = title?.match(/\(Retry\s+(\d+)\)/i);
        const retriesFromTitle = titleMatch ? parseInt(titleMatch[1]) : 0;
        
        // Use the highest retry count found
        const retries = Math.max(retryCount, retries, retriesFromTitle);
        
        steps.push({
            // ... existing fields ...
            retries: retries,
            retryHistory: this.extractRetryHistory(detail), // Optional: detailed retry history
            totalAttempts: retries + 1 // Initial attempt + retries
        });
    });
    
    return steps;
}

// NEW: Extract detailed retry history
extractRetryHistory(stepElement) {
    const history = [];
    const attempts = stepElement.querySelectorAll('.attempt, .retry-attempt, [data-attempt]');
    
    attempts.forEach((attempt, index) => {
        const status = attempt.querySelector('.status, .badge')?.textContent?.trim() || '';
        const timestamp = attempt.querySelector('.timestamp, [data-time]')?.textContent?.trim() || '';
        const error = attempt.querySelector('.error, .err')?.textContent?.trim() || '';
        
        history.push({
            attemptNumber: index + 1,
            status: status,
            timestamp: timestamp,
            error: error,
            duration: attempt.querySelector('.duration, .dur')?.textContent?.trim() || ''
        });
    });
    
    return history;
}
```

#### 1.2 Update Dashboard Display
Modify `dashboard.html` to show retry information:

```javascript
// In the step display section (around line 4000)
html += `
    <div class="test-step-item ${statusClass}" data-step-index="${index}">
        <div class="test-step-summary" onclick="toggleStepDetails(${index})">
            <div class="test-step-number">${step.stepNumber}</div>
            <span class="test-step-status-badge ${statusBadgeClass}">${step.status}</span>
            ${step.retries > 0 ? `<span class="retry-badge" title="${step.retries} retry attempt(s)">🔄 ${step.retries}</span>` : ''}
            <div class="test-step-title">${step.title}</div>
            <div class="test-step-duration">${step.duration}</div>
        </div>
        <div class="test-step-details" id="stepDetails${index}">
            <!-- Existing meta items -->
            ${step.retries > 0 ? `
                <div class="test-step-meta-item">
                    <div class="test-step-meta-label">Retries</div>
                    <div class="test-step-meta-value">
                        <span class="retry-count">${step.retries} attempt(s)</span>
                        <span class="retry-info">(Total: ${step.totalAttempts} total attempts)</span>
                    </div>
                </div>
                ${step.retryHistory && step.retryHistory.length > 0 ? `
                    <div class="retry-history">
                        <div class="retry-history-title">Retry History</div>
                        ${step.retryHistory.map((attempt, idx) => `
                            <div class="retry-attempt-item ${attempt.status === 'FAIL' ? 'failed' : 'passed'}">
                                <div class="retry-attempt-number">Attempt ${attempt.attemptNumber}</div>
                                <div class="retry-attempt-status">${attempt.status}</div>
                                <div class="retry-attempt-time">${attempt.timestamp}</div>
                                ${attempt.error ? `<div class="retry-attempt-error">${attempt.error}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            ` : ''}
        </div>
    </div>
`;
```

#### 1.3 Add CSS Styling
Add to dashboard styles:

```css
.retry-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.125rem 0.5rem;
    background: var(--warning-bg, #fef3c7);
    color: var(--warning-text, #92400e);
    border-radius: 0.25rem;
    font-size: 0.75rem;
    font-weight: 500;
    margin-left: 0.5rem;
}

.retry-count {
    color: var(--warning-text, #f59e0b);
    font-weight: 600;
}

.retry-history {
    margin-top: 1rem;
    padding: 0.75rem;
    background: var(--bg-secondary);
    border-radius: 0.5rem;
    border: 1px solid var(--border);
}

.retry-history-title {
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
}

.retry-attempt-item {
    padding: 0.5rem;
    margin-bottom: 0.5rem;
    border-radius: 0.25rem;
    border-left: 3px solid;
}

.retry-attempt-item.passed {
    background: var(--success-bg, #f0fdf4);
    border-color: var(--success, #10b981);
}

.retry-attempt-item.failed {
    background: var(--error-bg, #fef2f2);
    border-color: var(--error, #ef4444);
}
```

---

## Approach 2: Track Retries in data.js

### Overview
Add retry metrics to the data.js structure for aggregate tracking.

### Implementation Steps

#### 2.1 Update data.js Structure
Add retry fields to each date entry:

```javascript
'2025-10-28': {
    ios: {
        // ... existing fields ...
        retries: {
            total: 5,              // Total retry attempts across all test cases
            byTestCase: {          // Retries per test case
                'Sign In': 2,
                'Delete Account': 3,
                'Account Creation': 0
            },
            maxRetries: 3,        // Maximum retries for a single test case
            retryRate: 6.4,        // Percentage of steps that required retries
            retryReasons: {        // Reasons for retries
                'Network Timeout': 2,
                'Element Not Found': 2,
                'Assertion Failed': 1
            }
        }
    },
    android: {
        // ... same structure ...
    }
}
```

#### 2.2 Add Retry Metrics to Dashboard
Update KPI section to show retry metrics:

```javascript
function updateUIData(data) {
    // ... existing code ...
    
    // Add retry metrics card
    if (data.retries) {
        const retryCard = `
            <div class="card">
                <div class="card-title">Retry Metrics</div>
                <div class="card-num ${data.retries.retryRate > 10 ? 'bad' : 'ok'}">${data.retries.total}</div>
                <div class="card-subtitle">Total Retries (${data.retries.retryRate.toFixed(1)}% rate)</div>
            </div>
        `;
        // Add to KPI grid
    }
}
```

---

## Approach 3: Calculate Retries from Step Attempts

### Overview
Infer retries by analyzing step execution patterns (multiple attempts, duration spikes, etc.).

### Implementation Steps

#### 3.1 Add Retry Detection Logic
```javascript
// In test-report-parser.js
detectRetriesFromSteps(steps) {
    const retryMap = new Map();
    
    steps.forEach((step, index) => {
        // Detect retries by:
        // 1. Duplicate step titles with different outcomes
        // 2. Steps with unusually long durations (multiple attempts)
        // 3. Steps followed by similar steps (retry pattern)
        
        const stepKey = `${step.title}_${step.type}`;
        
        if (retryMap.has(stepKey)) {
            const existing = retryMap.get(stepKey);
            existing.retries++;
            existing.attempts.push({
                stepIndex: index,
                status: step.status,
                duration: step.durationSeconds
            });
        } else {
            retryMap.set(stepKey, {
                step: step,
                retries: 0,
                attempts: [{
                    stepIndex: index,
                    status: step.status,
                    duration: step.durationSeconds
                }]
            });
        }
    });
    
    // Update steps with retry information
    retryMap.forEach((retryInfo, stepKey) => {
        if (retryInfo.retries > 0) {
            const firstAttempt = retryInfo.attempts[0];
            const step = steps[firstAttempt.stepIndex];
            step.retries = retryInfo.retries;
            step.retryHistory = retryInfo.attempts;
        }
    });
    
    return steps;
}
```

---

## Approach 4: Add Retry Section to Test Case Execution Details

### Overview
Add a dedicated "Retry Analysis" section showing retry statistics and patterns.

### Implementation Steps

#### 4.1 Add Retry Analysis Section
```javascript
function displayRetryAnalysis(reportData) {
    const retryStats = calculateRetryStats(reportData.steps);
    
    const html = `
        <div class="retry-analysis-section">
            <h3>Retry Analysis</h3>
            <div class="retry-stats-grid">
                <div class="retry-stat-card">
                    <div class="retry-stat-label">Total Retries</div>
                    <div class="retry-stat-value">${retryStats.totalRetries}</div>
                </div>
                <div class="retry-stat-card">
                    <div class="retry-stat-label">Steps with Retries</div>
                    <div class="retry-stat-value">${retryStats.stepsWithRetries}</div>
                </div>
                <div class="retry-stat-card">
                    <div class="retry-stat-label">Retry Rate</div>
                    <div class="retry-stat-value">${retryStats.retryRate.toFixed(1)}%</div>
                </div>
                <div class="retry-stat-card">
                    <div class="retry-stat-label">Max Retries</div>
                    <div class="retry-stat-value">${retryStats.maxRetries}</div>
                </div>
            </div>
            
            ${retryStats.stepsWithRetries > 0 ? `
                <div class="retry-steps-list">
                    <h4>Steps with Retries</h4>
                    ${retryStats.retrySteps.map(step => `
                        <div class="retry-step-item">
                            <div class="retry-step-info">
                                <span class="retry-step-number">Step ${step.stepNumber}</span>
                                <span class="retry-step-title">${step.title}</span>
                                <span class="retry-badge">${step.retries} retries</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `;
    
    return html;
}

function calculateRetryStats(steps) {
    const retrySteps = steps.filter(s => s.retries > 0);
    const totalRetries = retrySteps.reduce((sum, s) => sum + s.retries, 0);
    const maxRetries = retrySteps.length > 0 ? Math.max(...retrySteps.map(s => s.retries)) : 0;
    const retryRate = steps.length > 0 ? (retrySteps.length / steps.length) * 100 : 0;
    
    return {
        totalRetries,
        stepsWithRetries: retrySteps.length,
        retryRate,
        maxRetries,
        retrySteps
    };
}
```

---

## Approach 5: Add Retry Filtering and Sorting

### Overview
Allow users to filter and sort test cases by retry count.

### Implementation Steps

#### 5.1 Add Retry Filters
```javascript
// Add filter controls
const filterHTML = `
    <div class="test-case-filters">
        <label>
            <input type="checkbox" id="showRetriesOnly" onchange="filterByRetries()">
            Show only steps with retries
        </label>
        <select id="retrySortOrder" onchange="sortByRetries()">
            <option value="none">No sorting</option>
            <option value="retries-desc">Most retries first</option>
            <option value="retries-asc">Least retries first</option>
        </select>
    </div>
`;

function filterByRetries() {
    const showOnlyRetries = document.getElementById('showRetriesOnly').checked;
    const stepItems = document.querySelectorAll('.test-step-item');
    
    stepItems.forEach(item => {
        const retries = parseInt(item.dataset.retries || '0');
        if (showOnlyRetries && retries === 0) {
            item.style.display = 'none';
        } else {
            item.style.display = '';
        }
    });
}

function sortByRetries() {
    const sortOrder = document.getElementById('retrySortOrder').value;
    const container = document.getElementById('testStepsContainer');
    const steps = Array.from(container.querySelectorAll('.test-step-item'));
    
    steps.sort((a, b) => {
        const retriesA = parseInt(a.dataset.retries || '0');
        const retriesB = parseInt(b.dataset.retries || '0');
        
        if (sortOrder === 'retries-desc') {
            return retriesB - retriesA;
        } else if (sortOrder === 'retries-asc') {
            return retriesA - retriesB;
        }
        return 0;
    });
    
    steps.forEach(step => container.appendChild(step));
}
```

---

## Recommended Implementation Order

1. **Start with Approach 1** - Parse retries from HTML reports (if available)
2. **Add Approach 4** - Retry Analysis section for better visibility
3. **Implement Approach 2** - Add retry metrics to data.js for historical tracking
4. **Add Approach 5** - Filtering and sorting for better UX

## Testing Checklist

- [ ] Verify retry information is extracted correctly from HTML reports
- [ ] Test retry badge display on steps with retries
- [ ] Verify retry history shows all attempts
- [ ] Test retry filtering and sorting
- [ ] Verify retry metrics in KPI cards
- [ ] Test with reports that have no retries
- [ ] Test with reports that have multiple retries per step

## Notes

- Retry information depends on what your test framework logs
- If HTML reports don't include retry data, you may need to modify the test framework to log retries
- Consider adding retry information to the test report generation process
- Retry data can help identify flaky tests and unstable steps

