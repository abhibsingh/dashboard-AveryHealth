# Daily Data Update Guide - 6 Months Historical Data

## Overview
The dashboard now supports **6 months (180 days) of historical data retention**. All data is stored by date in the `data.js` file.

## Daily Update Process

### Step 1: Open `data.js` file
Open: `/Users/abhisheksingh/projectManhattan2/data.js`

### Step 2: Update Current Date
Update the `currentDate` field:
```javascript
currentDate: '2025-10-24', // Change to today's date
```

### Step 3: Add Today's Data to Historical Storage

Add a new entry in the `historical` object with today's date as the key:

```javascript
historical: {
    // ... existing dates ...
    
    // Configuration'2025-10-24': {  // Today's date
        ios: {
            platform: 'iOS',
            build: '1.34.0 (37)',
            device: 'iPhone 15',
            // ... all your iOS test data for today ...
            passed: 49,
            failed: 0,
            totalSteps: 49,
            passRate: 100.0,
            // ... etc
        },
        android: {
            platform: 'Android',
            build: '1.36.0',
            device: 'fe0212600621',
            // ... all your Android test data for today ...
            passed: 47,
            failed: 0,
            totalSteps: 47,
            passRate: 100.0,
            // ... etc
        }
    }
}
```

### Step 4: Remove Old Data (Optional - Keep Last 6 Months)

After 6 months, you can remove old data entries. The system will automatically:
- Use historical data when available
- Fall back to latest data for missing dates
- Generate comparisons using previous day's data

### Step 5: Update Previous Day Data

The `getPreviousDay()` function automatically uses the previous date's data for comparisons. No manual update needed!

## Data Structure

Each date entry should contain:

```javascript
'YYYY-MM-DD': {
    ios: {
        platform: 'iOS',
        build: 'X.X.X (XX)',
        device: 'iPhone XX',
        version: 'iOS X.X',
        server: 'http://...',
        passed: number,
        failed: number,
        totalSteps: number,
        passRate: number,
        avgResponseTime: number,
        medianResponseTime: number,
        totalDuration: number, // milliseconds
        actions: { total, passed, passRate },
        validations: { total, passed, passRate },
        uiInteractions: { total, passed, passRate },
        cpu: { avg, peak },
        memory: { avg },
        battery: number,
        latency: number
    },
    android: {
        // Same structure as iOS
    }
}
```

## Export Features

When exporting PDF/Excel for a date range:
1. System pulls **actual historical data** from `historical` object
2. For dates without data, uses latest available data as fallback
3. Exports contain real data, not generated dummy data

## Benefits of 6-Month Retention

✅ **Real Historical Analysis**: Actual test data over 6 months
✅ **Accurate Trends**: Real performance trends, not simulated
✅ **Better Comparisons**: Compare any day with previous day using real data
✅ **Comprehensive Reports**: Export reports with real historical data
✅ **Data Integrity**: All metrics come from actual test runs

## Quick Daily Update Workflow

1. **Open** `data.js`
2. **Update** `currentDate` to today
3. **Add** new date entry in `historical` object with today's test results
4. **Save** file
5. **Deploy** to Netlify (if hosting)

That's it! The dashboard will automatically:
- Display today's data
- Show comparisons with yesterday
- Allow exports with real historical data
- Maintain 6 months of data for analysis

## Example: Adding New Day's Data

```javascript
// Today is Oct 24, 2025

currentDate: '2025-10-24',  // Update this

historical: {
    // ... previous dates ...
    
    '2025-10-23': { /* yesterday's data */ },
    
    '2025-10-24': {  // Add today
        ios: {
            platform: 'iOS',
            build: '1.34.0 (37)',
            passed: 49,
            failed: 0,
            // ... full iOS data ...
        },
        android: {
            platform: 'Android',
            build: '1.36.0',
            passed: 47,
            failed: 1,
            // ... full Android data ...
        }
    }
}
```

## Helper Functions Available

- `dashboardData.getLatest()` - Get most recent data
- `dashboardData.getDataForDate(date)` - Get data for specific date
- `dashboardData.getDataForRange(startDate, endDate)` - Get data for date range
- `dashboardData.getPreviousDay(date)` - Get previous day's data for comparison

## Notes

- Keep data for **up to 180 days** (6 months)
- Older data can be removed to reduce file size
- System automatically handles missing dates
- Export functions use real historical data when available
