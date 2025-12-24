# 🔧 Troubleshooting Guide

## Common "Not Found" Issues and Solutions

### 🚨 Issue: "Not Found" Error

#### Possible Causes:

1. **Development server not running**
2. **Wrong URL or port**
3. **File path issues**
4. **Module import problems**
5. **Browser cache issues**

---

## 🔍 Step-by-Step Diagnosis

### Step 1: Check Server Status
```bash
# Make sure you're in the web-demo directory
cd web-demo

# Start the development server
npm run dev
```

**Expected output:**
```
VITE v7.3.0  ready in 1087 ms
➜  Local:   http://localhost:3000/
➜  Network: http://192.168.1.16:3000/
```

### Step 2: Test URLs

Try these URLs in order:

1. **Main App**: `http://localhost:3000/`
2. **Simple Test**: `http://localhost:3000/simple-test.html`
3. **Debug Page**: `http://localhost:3000/debug.html`
4. **Basic Test**: `http://localhost:3000/test.html`

### Step 3: Check Browser Console

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Look for error messages
4. Common errors and solutions:

#### ❌ "Failed to resolve module"
**Solution**: Library import issue
```bash
npm install @imgly/background-removal onnxruntime-web
```

#### ❌ "CORS error"
**Solution**: Use development server, not file:// protocol

#### ❌ "WebAssembly not supported"
**Solution**: Use modern browser (Chrome 88+, Firefox 89+, Safari 14+)

---

## 🛠️ Quick Fixes

### Fix 1: Clear Browser Cache
1. Press `Ctrl+Shift+R` (hard refresh)
2. Or clear browser cache completely

### Fix 2: Restart Development Server
```bash
# Stop server (Ctrl+C)
# Then restart
npm run dev
```

### Fix 3: Reinstall Dependencies
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Fix 4: Check File Permissions
Make sure all files are readable and the project directory has proper permissions.

### Fix 5: Try Different Browser
Test in Chrome, Firefox, or Edge to rule out browser-specific issues.

---

## 🔧 Advanced Troubleshooting

### Check Network Tab
1. Open Developer Tools → Network tab
2. Refresh page
3. Look for failed requests (red entries)
4. Common issues:
   - 404: File not found
   - 500: Server error
   - CORS: Cross-origin issue

### Check File Structure
Ensure these files exist:
```
web-demo/
├── index.html          ✅ Main app
├── app.js              ✅ JavaScript
├── test.html           ✅ Simple test
├── simple-test.html    ✅ Library test
├── debug.html          ✅ Debug page
├── package.json        ✅ Dependencies
└── node_modules/       ✅ Libraries
    └── @imgly/
        └── background-removal/
```

### Test Library Installation
```bash
# Check if library is installed
npm list @imgly/background-removal

# Should show:
# └── @imgly/background-removal@1.7.0
```

---

## 🎯 Specific Error Solutions

### "Cannot resolve '@imgly/background-removal'"
```bash
npm install @imgly/background-removal@latest
```

### "WebAssembly compilation failed"
- Use HTTPS in production
- Ensure proper CORS headers
- Check browser compatibility

### "Module not found"
- Verify file paths are correct
- Check case sensitivity
- Ensure development server is running

### "Failed to fetch"
- Check network connectivity
- Verify server is running on correct port
- Try different browser

---

## 📞 Getting Help

If you're still having issues:

1. **Check the debug page**: `http://localhost:3000/debug.html`
2. **Try simple test**: `http://localhost:3000/simple-test.html`
3. **Check browser console** for specific error messages
4. **Verify all files exist** in the project directory

### Report Issues
When reporting issues, include:
- Browser and version
- Operating system
- Exact error message
- Console output
- Steps to reproduce

---

## ✅ Success Checklist

- [ ] Development server running (`npm run dev`)
- [ ] Browser shows `http://localhost:3000/`
- [ ] No console errors
- [ ] Library loads successfully
- [ ] File upload works
- [ ] Image processing completes
- [ ] Download works

If all items are checked, your app is working correctly! 🎉