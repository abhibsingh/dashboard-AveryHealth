# Test Reports Integration Guide

## Overview

The dashboard now includes a comprehensive Test Case Execution Details section that allows you to view detailed step-by-step breakdowns of test execution from HTML test reports.

## Folder Structure

Test reports should be organized in the following folder structure:

```
projectManhattan2/
├── test-reports/
│   ├── signin/
│   │   └── DriveHealth_SignIn_Profile_20251115_083015.html
│   ├── delete-account/
│   │   └── DriveHealth_Delete_Account_20251115_091520.html
│   └── account-creation/
│       └── (future reports)
```

## How It Works

### 1. Report Storage
- HTML test reports are stored in the `test-reports/` directory
- Reports are organized by test case type (signin, delete-account, account-creation)
- Each report file should follow the naming convention: `DriveHealth_[TestType]_[Date]_[Time].html`

### 2. Report Parsing
- The `test-report-parser.js` file contains the `TestReportParser` class
- It extracts structured data from HTML reports including:
  - Header information (title, device, build, test window)
  - KPI metrics (total steps, passed, failed, pass rate)
  - Summary metrics (run time, step types)
  - Performance data (slowest steps)
  - Failure information
  - Detailed step-by-step execution data

### 3. Dashboard Integration
- The dashboard includes a "Test Case Execution Details" section
- Users can select a test report from a dropdown
- Click "Load Report" to parse and display the report
- The report displays:
  - Test case metadata
  - KPI cards
  - Run time summary
  - Detailed execution steps with expandable details

## Adding New Reports

### Step 1: Place Report File
Copy your HTML test report to the appropriate folder:
```bash
cp /path/to/report.html test-reports/[test-type]/
```

### Step 2: Update Report List
Edit `dashboard.html` and update the `availableTestReports` array in the `initializeTestReportSelector()` function:

```javascript
availableTestReports = [
    { 
        path: 'test-reports/signin/DriveHealth_SignIn_Profile_20251115_083015.html',
        name: 'Sign In & Profile - Nov 15, 2025',
        type: 'Sign In'
    },
    { 
        path: 'test-reports/delete-account/DriveHealth_Delete_Account_20251115_091520.html',
        name: 'Delete Account - Nov 15, 2025',
        type: 'Delete Account'
    },
    // Add your new report here
    { 
        path: 'test-reports/account-creation/YourNewReport.html',
        name: 'Account Creation - Date',
        type: 'Account Creation'
    }
];
```

## Report Format Requirements

The parser expects HTML reports with the following structure:

### Header Section
- `<h1>` tag with test case title
- `.sub` class with metadata (Device, App, Server, Build, Window)
- `.grid.kpis` with KPI cards (Total Steps, Passed, Failed, Pass Rate)

### Summary Section
- `.panel` with "Run Time" title containing duration metrics
- `.panel` with "By Step Type" title containing step type breakdowns

### Performance Section
- `.barrow` elements with slowest steps
- `.faildot` elements with failure information

### Detailed Steps
- `.tc` (test case) elements with:
  - `summary` containing badge, title, and duration
  - `.meta-line` with Type, Locator, Input
  - `.err` for error messages
  - `.imgs` for screenshots

## Features

### Step-by-Step View
- Each step shows:
  - Step number
  - Status badge (PASS/FAIL)
  - Step title
  - Duration
- Click any step to expand and see:
  - Step type (Action/Validation)
  - Locator used
  - Input provided
  - Error message (if failed)
  - Screenshots (if available)

### Automatic Expansion
- Failed steps are automatically expanded for quick visibility
- Passed steps can be expanded by clicking

### Screenshot Viewing
- Click any screenshot to view in full-screen modal
- Click outside the modal to close

## Data Extraction

When a test script runs and generates an HTML report:

1. **Save the report** to the appropriate `test-reports/` subfolder
2. **Update the report list** in `dashboard.html` (or implement automatic discovery)
3. **Load the report** from the dashboard dropdown

## Future Enhancements

Potential improvements:
- Automatic report discovery (scan folder for new reports)
- Report comparison (compare two reports side-by-side)
- Export parsed data to JSON/CSV
- Integration with CI/CD pipelines
- Real-time report updates
- Report search and filtering

## Troubleshooting

### Report Not Loading
- Check that the file path is correct
- Verify the file exists in the specified location
- Check browser console for errors
- Ensure the HTML structure matches expected format

### Missing Data
- Verify the HTML report contains all required elements
- Check that CSS classes match expected names
- Review parser logs in browser console

### Screenshots Not Displaying
- Ensure screenshot paths are relative or absolute URLs
- Check that images are accessible from the dashboard location
- Verify screenshot elements are properly formatted in HTML

## Support

For issues or questions:
1. Check browser console for error messages
2. Verify HTML report structure matches requirements
3. Review parser code in `test-report-parser.js`
4. Check that all required files are in place




