# Troubleshooting Test Report Loading

## Issue: Cannot Load Test Reports

If you're unable to load test reports, here are common issues and solutions:

### 1. CORS/File Protocol Issue

**Problem**: If you're opening `dashboard.html` directly from the file system (file://), browsers block loading other files due to CORS restrictions.

**Solution**: Use a local web server:

#### Option A: Python (Recommended)
```bash
cd /Users/abhisheksingh/projectManhattan2
python3 -m http.server 8000
```
Then open: `http://localhost:8000/dashboard.html`

#### Option B: Node.js
```bash
cd /Users/abhisheksingh/projectManhattan2
npx http-server -p 8000
```
Then open: `http://localhost:8000/dashboard.html`

#### Option C: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `dashboard.html`
3. Select "Open with Live Server"

### 2. File Path Issues

**Problem**: The report file path is incorrect.

**Check**:
- Verify files exist: `ls -la test-reports/signin/` and `ls -la test-reports/delete-account/`
- Ensure paths in `dashboard.html` match actual file locations
- Check for typos in filenames

**Solution**: Update paths in `dashboard.html` in the `initializeTestReportSelector()` function.

### 3. Browser Console Errors

**Problem**: JavaScript errors preventing loading.

**Solution**:
1. Open browser Developer Tools (F12)
2. Check Console tab for errors
3. Check Network tab to see if file requests are failing
4. Look for 404 errors or CORS errors

### 4. Parser Issues

**Problem**: HTML structure doesn't match expected format.

**Solution**:
- Check that HTML reports have the expected structure
- Verify CSS classes match: `.grid.kpis`, `.tc`, `.barrow`, etc.
- Check browser console for parser errors

### 5. Test Report Parser Not Loaded

**Problem**: `test-report-parser.js` not loading.

**Check**:
- Verify `<script src="test-report-parser.js"></script>` is in `dashboard.html`
- Check Network tab to see if `test-report-parser.js` loads successfully
- Verify file exists: `ls -la test-report-parser.js`

### Quick Debug Steps

1. **Open Browser Console** (F12)
2. **Check for errors** in Console tab
3. **Check Network tab** when clicking "Load Report":
   - Is the request being made?
   - What's the response status?
   - Is the file being found?
4. **Verify file exists**:
   ```bash
   ls -la test-reports/signin/DriveHealth_SignIn_Profile_20251115_083015.html
   ls -la test-reports/delete-account/DriveHealth_Delete_Account_20251115_091520.html
   ```
5. **Test with a simple fetch**:
   Open browser console and run:
   ```javascript
   fetch('test-reports/signin/DriveHealth_SignIn_Profile_20251115_083015.html')
     .then(r => r.text())
     .then(console.log)
     .catch(console.error)
   ```

### Common Error Messages

#### "Failed to fetch"
- **Cause**: CORS issue or file not found
- **Fix**: Use a web server (see #1 above)

#### "404 Not Found"
- **Cause**: File path is incorrect
- **Fix**: Check file paths and update in `dashboard.html`

#### "Parser error" or "Cannot read property"
- **Cause**: HTML structure doesn't match expected format
- **Fix**: Check HTML report structure matches parser expectations

### Still Having Issues?

1. Check browser console for detailed error messages
2. Verify all files are in the correct locations
3. Ensure you're using a web server (not file://)
4. Try loading a report directly in browser to verify it's valid HTML
5. Check that `test-report-parser.js` is loading correctly




