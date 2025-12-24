# 🔧 Troubleshooting Guide - File Upload & Toggle Issues

## Issues Fixed ✅

### Problem 1: File Upload Not Appearing
**Root Cause**: JavaScript event listeners were being attached before DOM was fully loaded

**Solution Applied**:
- Wrapped all JavaScript code in `DOMContentLoaded` event listener
- Added element existence validation
- Added console logging for debugging

### Problem 2: Toggle View Not Working  
**Root Cause**: Same as above - theme toggle button wasn't found when script executed

**Solution Applied**:
- Theme toggle now initializes after DOM is ready
- Added null checks for theme icon element
- Added console logging to track theme changes

---

## How to Test the Fixes

### 1. Clear Browser Cache
```
Press Ctrl + Shift + Delete (Windows)
Or Ctrl + F5 to hard refresh
```

### 2. Open Browser Console
```
Press F12 key
Click on "Console" tab
```

### 3. Reload the Page
You should see:
```
FlashQuiz+ initialized successfully
```

### 4. Test File Upload
1. Click on "Choose a .txt or .pdf file"
2. Select any .txt file
3. Check console - you should see:
   ```
   File input changed
   File selected: yourfile.txt Size: 1234 bytes
   File name updated to: yourfile.txt
   ```
4. **Expected Result**: 
   - File name should appear in the upload area
   - Document preview should show below
   - Character count should update
   - "Generate Quiz" button should become enabled

### 5. Test Theme Toggle
1. Click the theme button (🌙) in the sidebar
2. Check console - you should see:
   ```
   Theme toggled from light to dark
   ```
3. **Expected Result**:
   - Background should change
   - Icon should change to ☀️
   - Theme persists on page refresh

---

## If Issues Still Persist

### Check 1: Verify File Path
Make sure you're accessing:
```
http://localhost/FlashQuizPlus/index.html
```
NOT:
```
file:///C:/xampp/htdocs/vibephp/FlashQuizPlus/index.html
```

### Check 2: Console Errors
Open F12 Console and look for:
- ❌ Red error messages
- ⚠️ Yellow warning messages
- Copy any errors and check them

### Check 3: XAMPP Status
Ensure Apache is running:
1. Open XAMPP Control Panel
2. Apache should show green "Running" status

### Check 4: Browser Compatibility
Test in different browser:
- ✅ Chrome (recommended)
- ✅ Edge
- ✅ Firefox

### Check 5: File Permissions
On Windows, ensure the folder has read/write permissions:
1. Right-click folder
2. Properties → Security
3. Ensure your user has "Read & Write" permissions

---

## Common Console Errors & Solutions

### Error: "Critical DOM elements not found"
**Cause**: HTML file may be corrupted or modified
**Solution**: 
1. Check that `index.html` contains all required elements
2. Verify no missing closing tags
3. Re-download the project files if needed

### Error: "fileInput is null"
**Cause**: Element ID mismatch
**Solution**: 
1. Open `index.html`
2. Find: `<input type="file" id="fileInput"`
3. Verify the ID matches exactly (case-sensitive)

### Error: "Failed to fetch"
**Cause**: PHP backend not accessible
**Solution**:
1. Check Apache is running
2. Test: `http://localhost/FlashQuizPlus/php/get_stats.php`
3. Should return JSON, not 404 error

---

## Debug Mode

### Enable Detailed Logging
The fixes include console logging. To see all logs:
1. Press F12
2. Console tab
3. Look for:
   - ✅ "FlashQuiz+ initialized successfully"
   - 📂 "File input changed"
   - 🎨 "Theme toggled from..."

### Expected Console Output (Normal Flow)
```
FlashQuiz+ initialized successfully
[User clicks file upload]
File input changed
File selected: sample.txt Size: 543 bytes
File name updated to: sample.txt
[User clicks Generate Quiz]
[Quiz generation API call]
[Quiz displays]
```

---

## Quick Test Commands

### Test in Browser Console (F12)
```javascript
// Check if file input exists
console.log(document.getElementById('fileInput'));

// Check if theme toggle exists  
console.log(document.getElementById('themeToggle'));

// Check current theme
console.log(document.documentElement.getAttribute('data-theme'));

// Manually trigger file input
document.getElementById('fileInput').click();
```

---

## Still Not Working?

### Create a Test File
1. Create `test.txt` with this content:
```
This is a test file for FlashQuiz Plus application.
It contains enough text to generate a quiz.
Photosynthesis is the process by which plants make food.
```

2. Try uploading this specific file
3. Check console for errors
4. Take screenshot of any errors

### Check Network Tab
1. F12 → Network tab
2. Upload file and generate quiz
3. Look for failed requests (red)
4. Click failed request to see error details

---

## What Was Changed

### Files Modified:
1. **js/app.js**
   - Wrapped in `DOMContentLoaded`
   - Added element validation
   - Added console logging
   - Added null checks

### Lines Changed:
- Lines 1-60: Added DOMContentLoaded wrapper and validation
- Line 127: Added file upload logging
- Line 109: Added theme toggle logging
- Last line: Closed DOMContentLoaded

---

## Success Checklist ✅

After fixes, you should be able to:
- ✅ See "FlashQuiz+ initialized successfully" in console
- ✅ Click file upload button and see file dialog
- ✅ Select file and see name update
- ✅ See document preview appear
- ✅ See character count update
- ✅ Click theme toggle and see immediate change
- ✅ Theme persists after page refresh
- ✅ Generate quiz button becomes enabled

If all checkboxes pass, everything is working! 🎉
