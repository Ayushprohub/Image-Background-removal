# 🚀 Deployment Guide - AI Background Removal

This guide shows you how to deploy your background removal app to various platforms.

## 📦 Build for Production

The project is already built! The `dist/` folder contains all production files.

```bash
npm run build  # Already done!
```

## 🌐 Deployment Options

### 1. 🆓 Netlify (Recommended - Free & Easy)

**Steps:**
1. Go to [netlify.com](https://netlify.com)
2. Sign up/login with GitHub
3. Drag & drop the `dist` folder to Netlify
4. Your app is live instantly!

**Or via Git:**
1. Push your code to GitHub
2. Connect Netlify to your GitHub repo
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### 2. 🆓 Vercel (Great Performance)

**Steps:**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your repository
4. Vercel auto-detects Vite settings
5. Deploy automatically!

### 3. 🆓 GitHub Pages

**Steps:**
1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Set source to "GitHub Actions"
4. Create `.github/workflows/deploy.yml` (see below)

### 4. 🆓 Firebase Hosting

**Steps:**
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select dist as public directory
firebase deploy
```

### 5. 💰 AWS S3 + CloudFront

**Steps:**
1. Create S3 bucket
2. Enable static website hosting
3. Upload `dist` folder contents
4. Set up CloudFront distribution
5. Configure custom domain (optional)

## 📁 What Gets Deployed

Your `dist` folder contains:
- `index.html` - Main app (6.23 KB)
- `assets/` - JavaScript and WebAssembly files (~24 MB total)
  - AI models and ONNX runtime
  - Your app code
  - Optimized and compressed

## ⚙️ GitHub Actions (for GitHub Pages)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
      working-directory: ./web-demo
    
    - name: Build
      run: npm run build
      working-directory: ./web-demo
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./web-demo/dist
```

## 🔧 Environment Configuration

### Headers for CORS (if needed)
Some platforms may need these headers in `_headers` file:

```
/*
  Cross-Origin-Embedder-Policy: require-corp
  Cross-Origin-Opener-Policy: same-origin
```

### Netlify Configuration
Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[headers]]
  for = "/*"
  [headers.values]
    Cross-Origin-Embedder-Policy = "require-corp"
    Cross-Origin-Opener-Policy = "same-origin"
```

## 🌍 Custom Domain

After deployment, you can add a custom domain:

1. **Netlify**: Domain settings → Add custom domain
2. **Vercel**: Project settings → Domains
3. **GitHub Pages**: Repository settings → Pages → Custom domain

## 📊 Performance Tips

- ✅ Files are already optimized by Vite
- ✅ WebAssembly files are compressed
- ✅ Code splitting is enabled
- ✅ Assets are cached efficiently

## 🔍 Testing Your Deployment

After deployment, test:
1. ✅ Page loads correctly
2. ✅ "Ready!" status appears
3. ✅ Image upload works
4. ✅ Background removal processes
5. ✅ Download works

## 🆘 Troubleshooting

**Issue: "Library failed to load"**
- Solution: Ensure CORS headers are set correctly

**Issue: "WebAssembly not supported"**
- Solution: Use modern browser (Chrome, Firefox, Safari, Edge)

**Issue: Slow loading**
- Solution: Use CDN (Netlify/Vercel include this automatically)

## 🎉 Quick Deploy Commands

**Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Vercel CLI:**
```bash
npm install -g vercel
vercel --prod
```

Choose any platform above and your AI background removal app will be live in minutes! 🚀