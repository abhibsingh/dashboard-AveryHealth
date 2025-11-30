// ============================================================================
// DASHBOARD DATA CONFIGURATION - Manual Daily Update Guide
// ============================================================================
//
// HOW TO UPDATE DATA DAILY (Manual Process):
//
// Step 1: Update the currentDate at the top
//   - Change currentDate: '2025-10-23' to today's date (format: YYYY-MM-DD)
//
// Step 2: Add today's data to the historical object
//   - Add a new entry with today's date as the key
//   - Format: 'YYYY-MM-DD': { ios: {...}, android: {...} }
//   - Copy the structure from existing dates below
//   - Fill in all metrics from your test report
//
// Step 3: Keep only last 6 months (180 days) of data
//   - After 6 months, you can remove older dates
//   - System works with any amount of historical data
//
// Example for adding Oct 24, 2025:
//   '2025-10-24': {
//       ios: {
//           platform: 'iOS',
//           build: '1.34.0 (37)',  // Update build number
//           device: 'iPhone 15',
//           passed: 49,            // Update with actual test results
//           failed: 0,
//           totalSteps: 49,
//           passRate: 100.0,
//           // ... fill in all other fields from your test report
//       },
//       android: {
//           // Same structure, update with Android test results
//       }
//   }
//
// IMPORTANT: Update BOTH iOS and Android data for each day
// All fields must be filled in for accurate dashboard display
//
// ============================================================================
// Historical data is stored by date (YYYY-MM-DD format)
// Each date contains complete iOS and Android test results
// ============================================================================

const dashboardData = {
    // Current date for the report
    currentDate: '2025-11-17',
    
    // Historical data storage - stores data for each day (up to 6 months / 180 days)
    // Format: 'YYYY-MM-DD': { ios: {...}, android: {...} }
    historical: {
        '2025-11-02': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 44, peak: 70 },
                memory: { avg: 391 },
                battery: 3.4,
                latency: 138
            }
        },
        '2025-11-01': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 43, peak: 69 },
                memory: { avg: 388 },
                battery: 3.3,
                latency: 133
            }
        },
        '2025-10-31': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 43, peak: 69 },
                memory: { avg: 388 },
                battery: 3.3,
                latency: 133
            }
        },
        '2025-10-30': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 42, peak: 68 },
                memory: { avg: 385 },
                battery: 3.2,
                latency: 128
            }
        },
        '2025-10-29': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 46, peak: 72 },
                memory: { avg: 397 },
                battery: 3.6,
                latency: 148
            }
        },
        '2025-10-28': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
            
        },
        '2025-11-03': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
            
        },
        '2025-11-04': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
            
        },
        '2025-11-05': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-06': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-07': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-08': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-10': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-11': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-12': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-13': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-14': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-15': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-16': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },
        '2025-11-17': {
            ios: {
                platform: 'iOS',
                build: '1.34.0 (38)',
                device: 'iPhone 15',
                version: 'iOS 17.1',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 76,
                failed: 2,
                totalSteps: 78,
                passRate: 97.4,
                avgResponseTime: 18.51,
                medianResponseTime: 17.55,
                totalDuration: 1548000,
                actions: { total: 78, passed: 76, passRate: 97.4 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 48, passed: 48, passRate: 100.0 },
                cpu: { avg: 37, peak: 62 },
                memory: { avg: 310 },
                battery: 2.8,
                latency: 98
            },
            android: {
                platform: 'Android',
                build: '1.35.0',
                device: 'fe0212600621',
                version: 'Android 13',
                server: 'http://127.0.0.1:4723/wd/hub',
                passed: 77,
                failed: 2,
                totalSteps: 79,
                passRate: 97.5,
                avgResponseTime: 21.77,
                medianResponseTime: 20.65,
                totalDuration: 1720000,
                actions: { total: 79, passed: 77, passRate: 97.5 },
                validations: { total: 30, passed: 30, passRate: 100.0 },
                uiInteractions: { total: 49, passed: 47, passRate: 95.9 },
                cpu: { avg: 45, peak: 71 },
                memory: { avg: 394 },
                battery: 3.5,
                latency: 143
            }
        },

            
            
            
        
        // ============================================================================
        // TEMPLATE FOR ADDING NEW DATE - Copy this structure and fill in values:
        // ============================================================================
        //
        // 'YYYY-MM-DD': {  // Replace with today's date (e.g., '2025-10-24')
        //     ios: {
        //         platform: 'iOS',
        //         build: 'X.X.X (XX)',          // From your test report
        //         device: 'iPhone 15',
        //         version: 'iOS 17.1',
        //         server: 'http://127.0.0.1:4723/wd/hub',
        //         passed: 0,                     // Number of passed tests
        //         failed: 0,                     // Number of failed tests
        //         totalSteps: 0,                 // Total test steps
        //         passRate: 0.0,                 // Pass rate percentage
        //         avgResponseTime: 0.0,          // Average response time in seconds
        //         medianResponseTime: 0.0,        // Median response time in seconds
        //         totalDuration: 0,              // Total duration in milliseconds
        //         actions: { total: 0, passed: 0, passRate: 0.0 },
        //         validations: { total: 0, passed: 0, passRate: 0.0 },
        //         uiInteractions: { total: 0, passed: 0, passRate: 0.0 },
        //         cpu: { avg: 0, peak: 0 },      // CPU usage percentages
        //         memory: { avg: 0 },            // Memory in MB
        //         battery: 0.0,                  // Battery consumption %
        //         latency: 0                     // Network latency in ms
        //     },
        //     android: {
        //         platform: 'Android',
        //         build: 'X.X.X',                // From your test report
        //         device: 'fe0212600621',
        //         version: 'Android 13',
        //         server: 'http://127.0.0.1:4723/wd/hub',
        //         passed: 0,                     // Number of passed tests
        //         failed: 0,                     // Number of failed tests
        //         totalSteps: 0,                 // Total test steps
        //         passRate: 0.0,                 // Pass rate percentage
        //         avgResponseTime: 0.0,          // Average response time in seconds
        //         medianResponseTime: 0.0,        // Median response time in seconds
        //         totalDuration: 0,              // Total duration in milliseconds
        //         actions: { total: 0, passed: 0, passRate: 0.0 },
        //         validations: { total: 0, passed: 0, passRate: 0.0 },
        //         uiInteractions: { total: 0, passed: 0, passRate: 0.0 },
        //         cpu: { avg: 0, peak: 0 },      // CPU usage percentages
        //         memory: { avg: 0 },            // Memory in MB
        //         battery: 0.0,                  // Battery consumption %
        //         latency: 0                     // Network latency in ms
        //     }
        // },
        //
        // ============================================================================
        // Add more dates here... (up to 180 days / 6 months)
        // Keep oldest dates at the bottom, newest at the top (or sorted chronologically)
        // ============================================================================
    },
    
    // Helper function to get latest data (most recent date)
    getLatest: function() {
        const dates = Object.keys(this.historical).sort().reverse();
        return this.historical[dates[0]] || null;
    },
    
    // Helper function to get data for a specific date
    getDataForDate: function(date) {
        return this.historical[date] || null;
    },
    
    // Helper function to get data for a date range
    getDataForRange: function(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const result = [];
        
        for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
            const dateStr = date.toISOString().split('T')[0];
            const dayData = this.historical[dateStr];
            if (dayData) {
                result.push({
                    date: dateStr,
                    ...dayData
                });
            }
        }
        
        return result;
    },
    
    // Helper function to get previous day data for comparison
    getPreviousDay: function(date) {
        const d = new Date(date);
        d.setDate(d.getDate() - 1);
        const prevDate = d.toISOString().split('T')[0];
        return this.historical[prevDate] || null;
    },
    
    // Backward compatibility: Get current data structure
    getCurrent: function() {
        const latest = this.getLatest();
        if (!latest) return null;
        
        const currentDate = this.currentDate || Object.keys(this.historical).sort().reverse()[0];
        const previous = this.getPreviousDay(currentDate);
        
        return {
            ios: {
                ...latest.ios,
                previous: previous ? previous.ios : null
            },
            android: {
                ...latest.android,
                previous: previous ? previous.android : null
            }
        };
    }
};

// Export for use in dashboard
if (typeof module !== 'undefined' && module.exports) {
    module.exports = dashboardData;
}
