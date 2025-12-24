#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 AI Background Removal - Deployment Helper\n');

// Check if dist folder exists
if (!fs.existsSync('dist')) {
    console.log('📦 Building project...');
    execSync('npm run build', { stdio: 'inherit' });
}

console.log('\n✅ Project built successfully!');
console.log('\n🌐 Choose your deployment platform:\n');

console.log('1. 🆓 Netlify (Drag & Drop)');
console.log('   → Go to https://netlify.com');
console.log('   → Drag the "dist" folder to deploy\n');

console.log('2. 🆓 Vercel (GitHub)');
console.log('   → Go to https://vercel.com');
console.log('   → Import your GitHub repository\n');

console.log('3. 🆓 GitHub Pages');
console.log('   → Push to GitHub');
console.log('   → Enable Pages in repository settings\n');

console.log('4. 🆓 Firebase Hosting');
console.log('   → Run: npm install -g firebase-tools');
console.log('   → Run: firebase login');
console.log('   → Run: firebase init hosting');
console.log('   → Run: firebase deploy\n');

console.log('📁 Your built files are in the "dist" folder');
console.log('📖 See DEPLOYMENT.md for detailed instructions');
console.log('\n🎉 Happy deploying!');