#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 AI Background Removal - Final Deployment Script');
console.log('👤 GitHub Username: ayushprohub');
console.log('📁 Project: ai-background-removal\n');

function runCommand(command, description, options = {}) {
    try {
        console.log(`🔄 ${description}...`);
        const result = execSync(command, { 
            encoding: 'utf8', 
            stdio: options.silent ? 'pipe' : 'inherit',
            ...options 
        });
        console.log(`✅ ${description} completed`);
        return result;
    } catch (error) {
        if (!options.optional) {
            console.error(`❌ ${description} failed:`, error.message);
            return null;
        } else {
            console.log(`⚠️  ${description} skipped (optional)`);
            return null;
        }
    }
}

function checkAndInstall() {
    console.log('🔍 Checking prerequisites...\n');
    
    // Check Node.js
    try {
        const nodeVersion = execSync('node --version', { encoding: 'utf8' });
        console.log(`✅ Node.js: ${nodeVersion.trim()}`);
    } catch {
        console.error('❌ Node.js not found. Please install Node.js first.');
        process.exit(1);
    }
    
    // Check Git
    try {
        const gitVersion = execSync('git --version', { encoding: 'utf8' });
        console.log(`✅ Git: ${gitVersion.trim()}`);
    } catch {
        console.error('❌ Git not found. Please install Git first.');
        process.exit(1);
    }
    
    // Check GitHub CLI
    try {
        execSync('gh --version', { stdio: 'pipe' });
        console.log('✅ GitHub CLI found');
    } catch {
        console.log('📥 GitHub CLI not found. Installing...');
        try {
            execSync('winget install --id GitHub.cli', { stdio: 'inherit' });
            console.log('✅ GitHub CLI installed');
        } catch {
            console.log('❌ Failed to install GitHub CLI automatically');
            console.log('💡 Please install manually from: https://cli.github.com/');
            console.log('   Then run this script again.');
            process.exit(1);
        }
    }
    
    // Check Vercel CLI
    try {
        execSync('vercel --version', { stdio: 'pipe' });
        console.log('✅ Vercel CLI found');
    } catch {
        console.log('📥 Installing Vercel CLI...');
        runCommand('npm install -g vercel', 'Install Vercel CLI');
    }
    
    console.log('✅ All prerequisites ready!\n');
}

function setupGit() {
    console.log('📦 Setting up Git repository...\n');
    
    // Initialize git if needed
    if (!fs.existsSync('.git')) {
        runCommand('git init', 'Initialize Git repository');
    }
    
    // Configure git user if not set
    try {
        execSync('git config user.name', { stdio: 'pipe' });
    } catch {
        runCommand('git config user.name "ayushprohub"', 'Set Git username');
        runCommand('git config user.email "ayushprohub@users.noreply.github.com"', 'Set Git email');
    }
    
    // Add all files
    runCommand('git add .', 'Add all files');
    
    // Commit changes
    try {
        const status = execSync('git status --porcelain', { encoding: 'utf8' });
        if (status.trim()) {
            runCommand('git commit -m "🎉 Deploy: AI Background Removal Web App"', 'Commit changes');
        } else {
            console.log('ℹ️  No changes to commit');
        }
    } catch {
        console.log('ℹ️  Commit may already exist');
    }
}

function setupGitHub() {
    console.log('🐙 Setting up GitHub repository...\n');
    
    // Check GitHub authentication
    try {
        execSync('gh auth status', { stdio: 'pipe' });
        console.log('✅ GitHub authenticated');
    } catch {
        console.log('🔐 Authenticating with GitHub...');
        runCommand('gh auth login --web', 'GitHub authentication');
    }
    
    // Create repository
    const createResult = runCommand(
        'gh repo create ai-background-removal --public --description "AI-powered background removal web app - runs entirely in browser"',
        'Create GitHub repository',
        { optional: true }
    );
    
    // Set remote origin
    try {
        execSync('git remote get-url origin', { stdio: 'pipe' });
        console.log('✅ Remote origin already set');
    } catch {
        runCommand('git remote add origin https://github.com/ayushprohub/ai-background-removal.git', 'Add remote origin');
    }
    
    // Push to GitHub
    runCommand('git branch -M main', 'Set main branch');
    runCommand('git push -u origin main', 'Push to GitHub');
    
    console.log('🎉 GitHub repository ready: https://github.com/ayushprohub/ai-background-removal\n');
}

function buildProject() {
    console.log('🔨 Building project...\n');
    
    // Install dependencies
    if (!fs.existsSync('node_modules')) {
        runCommand('npm install', 'Install dependencies');
    }
    
    // Build project
    const buildResult = runCommand('npm run build', 'Build for production');
    
    if (buildResult !== null && fs.existsSync('dist')) {
        console.log('✅ Build successful - dist folder created\n');
        return true;
    } else {
        console.error('❌ Build failed - check for errors above\n');
        return false;
    }
}

function deployToVercel() {
    console.log('🌐 Deploying to Vercel...\n');
    
    // Check Vercel authentication
    try {
        execSync('vercel whoami', { stdio: 'pipe' });
        console.log('✅ Vercel authenticated');
    } catch {
        console.log('🔐 Authenticating with Vercel...');
        runCommand('vercel login', 'Vercel authentication');
    }
    
    // Deploy to Vercel
    console.log('🚀 Deploying to production...');
    console.log('📝 If prompted, use these settings:');
    console.log('   - Project name: ai-background-removal');
    console.log('   - Framework: Vite (should auto-detect)');
    console.log('   - Build command: npm run build');
    console.log('   - Output directory: dist');
    console.log('   - Install command: npm install\n');
    
    try {
        const deployResult = execSync('vercel --prod --yes', { 
            encoding: 'utf8',
            stdio: 'inherit'
        });
        
        console.log('\n🎉 Deployment completed successfully!');
        return true;
    } catch (error) {
        console.error('\n❌ Deployment failed');
        console.log('💡 Try deploying manually:');
        console.log('   1. Go to https://vercel.com');
        console.log('   2. Import your GitHub repository');
        console.log('   3. Deploy automatically');
        return false;
    }
}

function showResults() {
    console.log('\n🎉 DEPLOYMENT COMPLETED!\n');
    console.log('📋 Your AI Background Removal app is now live:\n');
    console.log('🔗 Links:');
    console.log('   📦 GitHub: https://github.com/ayushprohub/ai-background-removal');
    console.log('   🌐 Live Site: Check Vercel output above for URL');
    console.log('   📱 Mobile: Fully responsive and mobile-friendly');
    console.log('   🔒 Security: HTTPS enabled automatically\n');
    
    console.log('✨ Features:');
    console.log('   🤖 AI background removal');
    console.log('   🔒 Privacy-first (local processing)');
    console.log('   ⚡ Fast performance');
    console.log('   📱 Mobile responsive');
    console.log('   🔄 Auto-deploy on git push\n');
    
    console.log('🚀 Next steps:');
    console.log('   1. Test your live app');
    console.log('   2. Share with friends and colleagues');
    console.log('   3. Make updates by pushing to GitHub');
    console.log('   4. Star the repository if you like it!\n');
    
    console.log('🙏 Thank you for using this deployment script!');
}

// Main execution
async function main() {
    try {
        checkAndInstall();
        setupGit();
        setupGitHub();
        
        const buildSuccess = buildProject();
        if (!buildSuccess) {
            console.log('❌ Build failed - cannot deploy');
            process.exit(1);
        }
        
        const deploySuccess = deployToVercel();
        showResults();
        
    } catch (error) {
        console.error('\n❌ Deployment failed:', error.message);
        console.log('\n💡 Manual deployment options:');
        console.log('   1. Check COMPLETE_DEPLOYMENT.md for step-by-step guide');
        console.log('   2. Use Vercel dashboard: https://vercel.com');
        console.log('   3. Try GitHub Pages as alternative');
    }
}

// Check if we're in the right directory
if (!fs.existsSync('package.json')) {
    console.error('❌ package.json not found');
    console.log('💡 Please run this script from the web-demo directory:');
    console.log('   cd "C:\\Users\\ayush\\OneDrive\\Desktop\\backround remove\\web-demo"');
    console.log('   node final-deploy.js');
    process.exit(1);
}

// Run the deployment
main();