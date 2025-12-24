# 🚀 Terminal Commands Guide

## 📍 Project Information
- **GitHub Username**: `ayushprohub`
- **Project Path**: `C:\Users\ayush\OneDrive\Desktop\backround remove`
- **Repository Name**: `ai-background-removal`

---

## 🔧 Step 1: Setup GitHub Repository via Terminal

### Install GitHub CLI (if not installed)
```bash
# Download and install GitHub CLI from: https://cli.github.com/
# Or use winget (Windows Package Manager)
winget install --id GitHub.cli
```

### Navigate to Project Directory
```bash
cd "C:\Users\ayush\OneDrive\Desktop\backround remove\web-demo"
```

### Initialize Git Repository
```bash
# Initialize git repository
git init

# Add all files
git add .

# Make initial commit
git commit -m "🎉 Initial commit: AI Background Removal Web App"
```

### Create GitHub Repository via Terminal
```bash
# Login to GitHub (opens browser for authentication)
gh auth login

# Create repository on GitHub
gh repo create ai-background-removal --public --description "AI-powered background removal web app - runs entirely in browser"

# Set remote origin
git remote add origin https://github.com/ayushprohub/ai-background-removal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 Step 2: Deploy to Vercel via Terminal

### Install Vercel CLI
```bash
# Install Vercel CLI globally
npm install -g vercel
```

### Login to Vercel
```bash
# Login to Vercel (opens browser for authentication)
vercel login
```

### Deploy to Vercel
```bash
# Navigate to project directory (if not already there)
cd "C:\Users\ayush\OneDrive\Desktop\backround remove\web-demo"

# Build the project
npm run build

# Deploy to Vercel
vercel --prod

# Follow the prompts:
# ? Set up and deploy "web-demo"? [Y/n] Y
# ? Which scope do you want to deploy to? ayushprohub
# ? Link to existing project? [y/N] N
# ? What's your project's name? ai-background-removal
# ? In which directory is your code located? ./
# ? Want to override the settings? [y/N] N
```

---

## 🎯 Complete One-Command Setup

### All-in-One Script
```bash
# Navigate to project
cd "C:\Users\ayush\OneDrive\Desktop\backround remove\web-demo"

# GitHub Setup
git init && git add . && git commit -m "🎉 Initial commit: AI Background Removal"
gh auth login
gh repo create ai-background-removal --public --description "AI-powered background removal web app"
git remote add origin https://github.com/ayushprohub/ai-background-removal.git
git push -u origin main

# Vercel Deployment
npm install -g vercel
vercel login
npm run build
vercel --prod
```

---

## 📋 Alternative: Manual GitHub Repository Creation

If you prefer creating the repository manually:

### 1. Create Repository on GitHub.com
1. Go to [github.com](https://github.com)
2. Click "New Repository"
3. Repository name: `ai-background-removal`
4. Description: `AI-powered background removal web app - runs entirely in browser`
5. Make it Public
6. Don't initialize with README
7. Click "Create Repository"

### 2. Connect Local Repository
```bash
cd "C:\Users\ayush\OneDrive\Desktop\backround remove\web-demo"
git init
git add .
git commit -m "🎉 Initial commit: AI Background Removal"
git branch -M main
git remote add origin https://github.com/ayushprohub/ai-background-removal.git
git push -u origin main
```

---

## 🔄 Future Updates

### Push Changes to GitHub
```bash
git add .
git commit -m "✨ Add new feature or fix"
git push
```

### Deploy Updates to Vercel
```bash
# Vercel auto-deploys from GitHub, or manually:
npm run build
vercel --prod
```

---

## 🌟 Vercel Configuration (Optional)

Create `vercel.json` for custom settings:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite"
}
```

---

## 🎉 Success URLs

After deployment, your app will be available at:

- **GitHub Repository**: `https://github.com/ayushprohub/ai-background-removal`
- **Vercel Live Site**: `https://ai-background-removal.vercel.app`
- **Custom Domain** (optional): Configure in Vercel dashboard

---

## 🔍 Troubleshooting

### GitHub CLI Issues
```bash
# Check if GitHub CLI is installed
gh --version

# Re-authenticate if needed
gh auth logout
gh auth login
```

### Vercel CLI Issues
```bash
# Check Vercel CLI version
vercel --version

# Re-authenticate if needed
vercel logout
vercel login
```

### Git Issues
```bash
# Check git status
git status

# Check remote URLs
git remote -v

# Reset if needed
git remote remove origin
git remote add origin https://github.com/ayushprohub/ai-background-removal.git
```

---

## 📞 Need Help?

- **GitHub CLI Docs**: https://cli.github.com/manual/
- **Vercel CLI Docs**: https://vercel.com/docs/cli
- **Git Documentation**: https://git-scm.com/docs

**Run these commands and your AI Background Removal app will be live on the internet in minutes!** 🚀