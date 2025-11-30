/**
 * Test Report Parser
 * Parses HTML test reports and extracts structured data
 */

class TestReportParser {
    constructor() {
        this.reports = [];
    }

    /**
     * Parse HTML report content
     * @param {string} htmlContent - HTML content of the test report
     * @param {string} fileName - Name of the report file
     * @returns {Object} Parsed test report data
     */
    parseReport(htmlContent, fileName) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, 'text/html');

        // Extract header information
        const header = this.extractHeader(doc);
        
        // Extract KPIs
        const kpis = this.extractKPIs(doc);
        
        // Extract summary metrics
        const summary = this.extractSummary(doc);
        
        // Extract performance data
        const performance = this.extractPerformance(doc);
        
        // Extract failures
        const failures = this.extractFailures(doc);
        
        // Extract detailed steps
        const steps = this.extractSteps(doc);

        // Determine test case type from filename or title
        const testCaseType = this.determineTestCaseType(fileName, header.title);

        return {
            fileName,
            testCaseType,
            header,
            kpis,
            summary,
            performance,
            failures,
            steps,
            timestamp: this.extractTimestamp(doc),
            metadata: {
                device: header.device,
                app: header.app,
                server: header.server,
                build: header.build,
                testWindow: header.testWindow
            }
        };
    }

    /**
     * Extract header information
     */
    extractHeader(doc) {
        const title = doc.querySelector('h1')?.textContent?.trim() || '';
        const sub = doc.querySelector('.sub')?.textContent || '';
        
        // Parse metadata from subtitle
        const deviceMatch = sub.match(/Device:\s*<code[^>]*>([^<]+)<\/code>/);
        const appMatch = sub.match(/App:\s*<code[^>]*>([^<]+)<\/code>/);
        const serverMatch = sub.match(/Server:\s*<code[^>]*>([^<]+)<\/code>/);
        const buildMatch = sub.match(/Build:\s*<code[^>]*>([^<]+)<\/code>/);
        const windowMatch = sub.match(/Window:\s*([^•]+)/);
        
        return {
            title: title.replace('Drive Health — ', ''),
            device: deviceMatch ? deviceMatch[1] : '',
            app: appMatch ? appMatch[1] : '',
            server: serverMatch ? serverMatch[1] : '',
            build: buildMatch ? buildMatch[1] : '',
            testWindow: windowMatch ? windowMatch[1].trim() : ''
        };
    }

    /**
     * Extract KPI cards
     */
    extractKPIs(doc) {
        const kpiCards = doc.querySelectorAll('.grid.kpis .card');
        const kpis = {};
        
        kpiCards.forEach(card => {
            const title = card.querySelector('.card-title')?.textContent?.trim() || '';
            const value = card.querySelector('.card-num')?.textContent?.trim() || '';
            const isOk = card.querySelector('.card-num.ok') !== null;
            const isBad = card.querySelector('.card-num.bad') !== null;
            
            if (title && value) {
                kpis[title.toLowerCase().replace(/\s+/g, '_')] = {
                    label: title,
                    value: value,
                    status: isOk ? 'success' : isBad ? 'error' : 'neutral'
                };
            }
        });
        
        return kpis;
    }

    /**
     * Extract summary metrics
     */
    extractSummary(doc) {
        const panels = doc.querySelectorAll('.panel');
        const summary = {
            runTime: {},
            stepTypes: {}
        };
        
        panels.forEach(panel => {
            const title = panel.querySelector('.title')?.textContent?.trim();
            
            if (title === 'Run Time') {
                const cards = panel.querySelectorAll('.card.small');
                cards.forEach(card => {
                    const cardTitle = card.querySelector('.card-title')?.textContent?.trim();
                    const value = card.querySelector('.card-num')?.textContent?.trim();
                    if (cardTitle && value) {
                        summary.runTime[cardTitle.toLowerCase().replace(/\s+/g, '_')] = value;
                    }
                });
            } else if (title === 'By Step Type') {
                const cards = panel.querySelectorAll('.card.small');
                cards.forEach(card => {
                    const cardTitle = card.querySelector('.card-title')?.textContent?.trim();
                    const value = card.querySelector('.card-num')?.textContent?.trim();
                    const passRate = card.querySelector('.muted')?.textContent?.trim();
                    if (cardTitle && value) {
                        summary.stepTypes[cardTitle.toLowerCase()] = {
                            value: value,
                            passRate: passRate || ''
                        };
                    }
                });
            }
        });
        
        return summary;
    }

    /**
     * Extract performance data (slowest steps)
     */
    extractPerformance(doc) {
        const slowestSteps = [];
        const barrows = doc.querySelectorAll('.barrow');
        
        barrows.forEach(barrow => {
            const label = barrow.querySelector('.barlabel')?.textContent?.trim();
            const svg = barrow.querySelector('svg');
            const text = svg?.querySelector('text')?.textContent?.trim();
            const duration = text ? parseFloat(text.replace(/[^\d.]/g, '')) : 0;
            
            if (label && duration) {
                slowestSteps.push({
                    name: label,
                    duration: duration,
                    durationText: text
                });
            }
        });
        
        return {
            slowestSteps: slowestSteps.sort((a, b) => b.duration - a.duration)
        };
    }

    /**
     * Extract failure information
     */
    extractFailures(doc) {
        const failures = [];
        
        // Method 1: Look for failed steps in the test case details
        const failedSteps = doc.querySelectorAll('.tc');
        failedSteps.forEach((step, index) => {
            const summary = step.querySelector('summary');
            const badge = summary?.querySelector('.badge');
            const badgeStyle = badge?.getAttribute('style') || '';
            const isFail = badgeStyle.includes('#ef4444') || badgeStyle.includes('red') || badgeStyle.includes('rgb(239, 68, 68)');
            
            if (isFail) {
                const title = summary?.querySelector('.tc-title')?.textContent?.trim() || '';
                const duration = summary?.querySelector('.dur')?.textContent?.trim() || '';
                const errorElement = step.querySelector('.err');
                let errorText = errorElement?.textContent?.trim() || '';
                
                // Parse structured error messages (Error:, Reason:, Details:, Resolution:)
                let parsedError = {
                    error: '',
                    reason: '',
                    details: '',
                    resolution: ''
                };
                
                if (errorText) {
                    // Try to parse structured error format
                    const errorMatch = errorText.match(/Error:\s*(.+?)(?:\n|Reason:|$)/i);
                    const reasonMatch = errorText.match(/Reason:\s*(.+?)(?:\n|Details:|$)/i);
                    const detailsMatch = errorText.match(/Details:\s*(.+?)(?:\n|Resolution:|$)/i);
                    const resolutionMatch = errorText.match(/Resolution:\s*(.+?)(?:\n|$)/i);
                    
                    parsedError.error = (errorMatch ? errorMatch[1].trim() : '') || errorText.split('\n')[0] || title || 'Test step failed';
                    parsedError.reason = reasonMatch ? reasonMatch[1].trim() : (errorText.includes('Reason:') ? errorText : `Step "${title}" failed during execution`);
                    parsedError.details = detailsMatch ? detailsMatch[1].trim() : (errorText ? `${title}: ${errorText}` : `Test step "${title}" failed`);
                    parsedError.resolution = resolutionMatch ? resolutionMatch[1].trim() : '';
                } else {
                    // Fallback to title-based error
                    parsedError.error = title || 'Test step failed';
                    parsedError.reason = `Step "${title}" failed during execution`;
                    parsedError.details = `Test step "${title}" failed`;
                }
                
                // Smart resolution detection if not provided
                if (!parsedError.resolution) {
                    const combinedText = (errorText + ' ' + title).toLowerCase();
                    if (combinedText.includes('avery') && (combinedText.includes('call') || combinedText.includes('connection'))) {
                        parsedError.resolution = 'Check Avery AI service status and network connectivity';
                    } else if (combinedText.includes('network') || combinedText.includes('connection')) {
                        parsedError.resolution = 'Check network connectivity and service availability';
                    } else if (combinedText.includes('timeout') || combinedText.includes('wait')) {
                        parsedError.resolution = 'Increase timeout or check element availability';
                    } else if (combinedText.includes('element') || combinedText.includes('locator')) {
                        parsedError.resolution = 'Verify element locator and page state';
                    } else {
                        parsedError.resolution = 'Review test step and application state';
                    }
                }
                
                // Extract step details
                const metaLine = step.querySelector('.meta-line');
                const type = this.extractMetaValue(metaLine, 'Type:');
                const locator = this.extractMetaValue(metaLine, 'Locator:');
                const input = this.extractMetaValue(metaLine, 'Input:');
                
                // Determine scenario from test case type
                const testCaseType = this.determineTestCaseType('', doc.querySelector('h1')?.textContent || '');
                
                // Parse duration to milliseconds
                const durationMs = this.parseDuration(duration) * 1000;
                
                // Determine priority - Avery call failures are high priority
                const isAveryCallFailure = (parsedError.error.toLowerCase().includes('avery') || 
                                           title.toLowerCase().includes('avery') ||
                                           parsedError.details.toLowerCase().includes('avery')) &&
                                          (parsedError.error.toLowerCase().includes('call') || 
                                           title.toLowerCase().includes('call'));
                
                failures.push({
                    error: parsedError.error,
                    reason: parsedError.reason,
                    details: parsedError.details,
                    resolution: parsedError.resolution,
                    duration: durationMs || 0,
                    scenario: testCaseType || 'Various',
                    stepName: title,
                    stepNumber: index + 1,
                    type: type,
                    locator: locator,
                    input: input,
                    priority: isAveryCallFailure ? 1 : 2 // Lower number = higher priority
                });
            }
        });
        
        // Method 2: Look for .faildot elements (legacy format)
        const failItems = doc.querySelectorAll('.faildot');
        failItems.forEach(item => {
            const parent = item.closest('li');
            if (parent) {
                const stepName = parent.textContent.split('(')[0].replace('•', '').trim();
                const durationMatch = parent.textContent.match(/\(([^)]+)\)/);
                const errorText = parent.querySelector('.failerr')?.textContent?.trim();
                
                // Check if we already have this failure
                const exists = failures.some(f => f.stepName === stepName && f.error === errorText);
                if (!exists) {
                    const durationMs = durationMatch ? this.parseDuration(durationMatch[1]) * 1000 : 0;
                    const testCaseType = this.determineTestCaseType('', doc.querySelector('h1')?.textContent || '');
                    
                    failures.push({
                        error: errorText || stepName || 'Test step failed',
                        reason: errorText || `Step "${stepName}" failed during execution`,
                        details: errorText ? `${stepName}: ${errorText}` : `Test step "${stepName}" failed`,
                        resolution: 'Review test step and application logs',
                        duration: durationMs,
                        scenario: testCaseType || 'Various',
                        stepName: stepName,
                        type: '',
                        locator: '',
                        input: ''
                    });
                }
            }
        });
        
        return failures;
    }

    /**
     * Extract detailed test steps
     */
    extractSteps(doc) {
        const steps = [];
        const stepDetails = doc.querySelectorAll('.tc');
        
        stepDetails.forEach((detail, index) => {
            const summary = detail.querySelector('summary');
            const badge = summary?.querySelector('.badge');
            const title = summary?.querySelector('.tc-title')?.textContent?.trim();
            const duration = summary?.querySelector('.dur')?.textContent?.trim();
            const isOpen = detail.hasAttribute('open');
            
            // Extract badge color to determine status
            const badgeStyle = badge?.getAttribute('style') || '';
            const isPass = badgeStyle.includes('#10b981') || badgeStyle.includes('green');
            const isFail = badgeStyle.includes('#ef4444') || badgeStyle.includes('red');
            
            // Extract metadata
            const metaLine = detail.querySelector('.meta-line');
            const type = this.extractMetaValue(metaLine, 'Type:');
            const locator = this.extractMetaValue(metaLine, 'Locator:');
            const input = this.extractMetaValue(metaLine, 'Input:');
            
            // Extract error if present
            const error = detail.querySelector('.err')?.textContent?.trim() || '';
            
            // Extract screenshots/images
            const imgs = detail.querySelector('.imgs');
            const screenshots = [];
            if (imgs) {
                const imgElements = imgs.querySelectorAll('img');
                imgElements.forEach(img => {
                    screenshots.push({
                        src: img.src || img.getAttribute('data-src') || '',
                        alt: img.alt || ''
                    });
                });
            }
            
            steps.push({
                stepNumber: index + 1,
                status: isFail ? 'FAIL' : isPass ? 'PASS' : 'UNKNOWN',
                title: title || '',
                duration: duration || '',
                durationSeconds: this.parseDuration(duration),
                type: type || '',
                locator: locator || '',
                input: input || '',
                error: error,
                screenshots: screenshots,
                isExpanded: isOpen
            });
        });
        
        return steps;
    }

    /**
     * Extract value from meta line
     */
    extractMetaValue(metaLine, label) {
        if (!metaLine) return '';
        const spans = metaLine.querySelectorAll('span');
        for (const span of spans) {
            if (span.textContent.includes(label)) {
                const text = span.textContent.replace(label, '').trim();
                return text || '';
            }
        }
        return '';
    }

    /**
     * Parse duration string to seconds
     */
    parseDuration(durationStr) {
        if (!durationStr) return 0;
        const match = durationStr.match(/([\d.]+)\s*(s|ms)/);
        if (match) {
            const value = parseFloat(match[1]);
            const unit = match[2];
            return unit === 'ms' ? value / 1000 : value;
        }
        return 0;
    }

    /**
     * Determine test case type from filename or title
     */
    determineTestCaseType(fileName, title) {
        const lowerFileName = fileName.toLowerCase();
        const lowerTitle = (title || '').toLowerCase();
        
        if (lowerFileName.includes('signin') || lowerFileName.includes('sign_in') || lowerTitle.includes('sign in')) {
            return 'Sign In';
        } else if (lowerFileName.includes('delete') || lowerTitle.includes('delete account')) {
            return 'Delete Account';
        } else if (lowerFileName.includes('account') || lowerTitle.includes('account creation')) {
            return 'Account Creation';
        }
        
        return 'Unknown';
    }

    /**
     * Extract timestamp from footer
     */
    extractTimestamp(doc) {
        const footer = doc.querySelector('footer');
        if (footer) {
            const match = footer.textContent.match(/Generated:\s*([^•]+)/);
            return match ? match[1].trim() : '';
        }
        return '';
    }

    /**
     * Load and parse report from file
     */
    async loadReport(filePath) {
        try {
            console.log('Fetching report from:', filePath);
            
            // Determine if we're in production (deployed) or local development
            const isProduction = window.location.protocol === 'https:' || 
                                 window.location.hostname !== 'localhost' && 
                                 window.location.hostname !== '127.0.0.1';
            
            // Configure fetch options for CORS
            const fetchOptions = {
                method: 'GET',
                mode: 'cors', // Enable CORS
                cache: 'default',
                credentials: 'omit', // Don't send credentials for CORS
                headers: {
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                }
            };
            
            // For production, ensure we use the correct path
            let resolvedPath = filePath;
            if (isProduction && !filePath.startsWith('http')) {
                // Ensure relative paths work correctly in production
                if (!filePath.startsWith('/')) {
                    resolvedPath = '/' + filePath;
                }
            }
            
            const response = await fetch(resolvedPath, fetchOptions);
            console.log('Response status:', response.status, response.statusText);
            
            if (!response.ok) {
                // Provide more specific error messages
                if (response.status === 404) {
                    throw new Error(`Report file not found (404): ${filePath}. Please ensure the file exists in the test-reports directory.`);
                } else if (response.status === 0 || response.status === 403) {
                    throw new Error(`CORS error: Cannot access ${filePath}. This may occur when opening the dashboard from file:// protocol. Please use a web server or deploy to production.`);
                } else {
                    throw new Error(`Failed to load report: ${response.status} ${response.statusText}. File path: ${filePath}`);
                }
            }
            
            const htmlContent = await response.text();
            console.log('HTML content length:', htmlContent.length);
            
            if (!htmlContent || htmlContent.length === 0) {
                throw new Error('Report file is empty');
            }
            
            const fileName = filePath.split('/').pop();
            console.log('Parsing report:', fileName);
            
            const parsedData = this.parseReport(htmlContent, fileName);
            console.log('Parsed data:', parsedData);
            
            return parsedData;
        } catch (error) {
            console.error('Error loading report:', error);
            console.error('Error stack:', error.stack);
            
            // Enhance error message with context
            if (error.message && !error.message.includes('CORS') && !error.message.includes('404')) {
                // Check if it's a network/CORS error
                if (error.message.includes('Failed to fetch') || 
                    error.message.includes('NetworkError') ||
                    error.message.includes('TypeError')) {
                    const isLocal = window.location.protocol === 'file:' || 
                                   window.location.hostname === 'localhost' || 
                                   window.location.hostname === '127.0.0.1';
                    
                    if (isLocal && window.location.protocol === 'file:') {
                        error.message = `CORS error: Cannot load ${filePath} from file:// protocol. Please use a local web server or deploy to production.`;
                    } else {
                        error.message = `Network/CORS error loading ${filePath}. Please check your deployment configuration.`;
                    }
                }
            }
            
            throw error;
        }
    }

    /**
     * Load all reports from a directory
     */
    async loadReportsFromDirectory(directoryPath) {
        // Note: This requires a server-side endpoint or file listing API
        // For now, we'll use a predefined list or manual file specification
        const reports = [];
        
        // This would typically be done via an API endpoint
        // For client-side, we'll need to specify files explicitly
        return reports;
    }
}

// Export for use in dashboard
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TestReportParser;
}

