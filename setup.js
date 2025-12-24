#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🎨 AI Background Removal - Project Setup\n');

// Check if we're in the right directory
if (!fs.existsSync('package.json')) {
    console.error('❌ Error: package.json not found. Please run this from the project root.');
    process.exit(1);
}

console.log('✅ Project structure verified');

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 16) {
    console.warn('⚠️  Warning: Node.js 16+ recommended. Current version:', nodeVersion);
} else {
    console.log('✅ Node.js version compatible:', nodeVersion);
}

// Install dependencies if node_modules doesn't exist
if (!fs.existsSync('node_modules')) {
    console.log('\n📦 Installing dependencies...');
    try {
        execSync('npm install', { stdio: 'inherit' });
        console.log('✅ Dependencies installed successfully');
    } catch (error) {
        console.error('❌ Failed to install dependencies:', error.message);
        process.exit(1);
    }
} else {
    console.log('✅ Dependencies already installed');
}

// Create .env file if it doesn't exist
if (!fs.existsSync('.env')) {
    if (fs.existsSync('.env.example')) {
        fs.copyFileSync('.env.example', '.env');
        console.log('✅ Created .env file from template');
    }
} else {
    console.log('✅ Environment file exists');
}

// Check if build works
console.log('\n🔨 Testing build process...');
try {
    execSync('npm run build', { stdio: 'pipe' });
    console.log('✅ Build process successful');
} catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
}

// Verify dist folder
if (fs.existsSync('dist') && fs.existsSync('dist/index.html')) {
    console.log('✅ Production build ready');
} else {
    console.error('❌ Build output not found');
    process.exit(1);
}

console.log('\n🎉 Setup Complete!\n');

console.log('📋 Next Steps:');
console.log('1. 🚀 Start development: npm run dev');
console.log('2. 🌐 Deploy your app: npm run deploy');
console.log('3. 📖 Read documentation: README.md');
console.log('4. 🛠️ Customize the app: Edit index.html and app.js\n');

console.log('🔗 Quick Links:');
console.log('• Development: http://localhost:3000');
console.log('• Documentation: ./README.md');
console.log('• Deployment Guide: ./DEPLOYMENT.md');
console.log('• Project Structure: ./PROJECT_STRUCTURE.md\n');

console.log('🎯 Ready to remove some backgrounds! 🎨');