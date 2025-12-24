#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 AI Background Removal - GitHub Deployment Helper\n');

// Check if we're in a git repository
if (!fs.existsSync('.git')) {
    console.error('❌ Error: Not a git repository. Run "git init" first.');
    process.exit(1);
}

console.log('✅ Git repository detected');

// Check if remote is set
try {
    const remotes = execSync('git remote -v', { encoding: 'utf8' });
    console.log('📡 Current remotes:');
    console.log(remotes);
    
    if (!remotes.includes('Ayushprohub/Image-Background-remova-')) {
        console.log('\n🔧 Setting up GitHub remote...');
        execSync('git remote set-url origin https://github.com/Ayushprohub/Image-Background-remova-.git');
        console.log('✅ Remote URL updated');
    }
} catch (error) {
    console.log('🔧 Adding GitHub remote...');
    execSync('git remote add origin https://github.com/Ayushprohub/Image-Background-remova-.git');
    console.log('✅ Remote added');
}

// Check git status
try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' });
    if (status.trim()) {
        console.log('\n📝 Uncommitted changes detected:');
        console.log(status);
        
        console.log('📦 Adding all files...');
        execSync('git add .');
        
        console.log('💾 Committing changes...');
        execSync('git commit -m "🚀 Deploy: Update project files for deployment"');
        console.log('✅ Changes committed');
    } else {
        console.log('✅ No uncommitted changes');
    }
} catch (error) {
    console.log('ℹ️  No changes to commit');
}

// Build the project
console.log('\n🔨 Building project for production...');
try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build completed successfully');
} catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
}

// Push to GitHub
console.log('\n📤 Pushing to GitHub...');
try {
    execSync('git branch -M main');
    execSync('git push -u origin main', { stdio: 'inherit' });
    console.log('✅ Successfully pushed to GitHub!');
} catch (error) {
    console.error('❌ Push failed. You may need to authenticate with GitHub.');
    console.log('\n🔐 Authentication options:');
    console.log('1. GitHub CLI: gh auth login');
    console.log('2. Personal Access Token: Use token as password');
    console.log('3. SSH: Set up SSH keys');
    process.exit(1);
}

console.log('\n🎉 Deployment to GitHub completed!');
console.log('\n📋 Next steps:');
console.log('1. 🌐 Choose a deployment platform:');
console.log('   • Netlify: https://netlify.com (Recommended)');
console.log('   • Vercel: https://vercel.com');
console.log('   • GitHub Pages: Repository Settings → Pages');
console.log('\n2. 🔗 Your repository: https://github.com/Ayushprohub/Image-Background-remova-');
console.log('\n3. 📖 Full deployment guide: See DEPLOYMENT_STEPS.md');

console.log('\n🚀 Ready to go live! Choose your deployment platform and deploy in minutes!');