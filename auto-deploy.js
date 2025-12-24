#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 AI Background Removal - Auto Deploy Script');
console.log('👤 GitHub Username: ayushprohub');
console.log('📁 Project Path: C:\\Users\\ayush\\OneDrive\\Desktop\\backround remove\\web-demo\n');

// Helper function to run commands safely
function runCommand(command, description) {
    try {
        console.log(`🔄 ${description}...`);
        const output = execSync(command, { encoding: 'utf8', stdio: 'pipe' });
        console.log(`✅ ${description} completed`);
        return output;
    } catch (error) {
        console.error(`❌ ${description} failed:`, error.message);
        return null;
    }
}

// Check prerequisites
function checkPrerequisites() {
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
    
    // Check if we're in the right directory
    if (!fs.existsSync('package.json')) {
        console.error('❌ package.json not found. Please run this from the web-demo directory.');
        process.exit(1);
    }
    
    console.log('✅ All prerequisites met!\n');
}

// Setup Git repository
function setupGitRepository() {
    console.log('📦 Setting up Git repository...\n');
    
    // Initialize git if not already done
    if (!fs.existsSync('.git')) {
        runCommand('git init', 'Initialize Git repository');
    }
    
    // Add all files
    runCommand('git add .', 'Add all files to Git');
    
    // Check if there are changes to commit
    try {
        const status = execSync('git status --porcelain', { encoding: 'utf8' });
        if (status.trim()) {
            runCommand('git commit -m "🎉 Initial commit: AI Background Removal Web App"', 'Commit changes');
        } else {
            console.log('ℹ️  No changes to commit');
        }
    } catch (error) {
        console.log('ℹ️  Commit may already exist');
    }
}

// Create GitHub repository
function createGitHubRepository() {
    console.log('🐙 Creating GitHub repository...\n');
    
    // Check if GitHub CLI is installed
    try {
        execSync('gh --version', { stdio: 'pipe' });
    } catch {
        console.log('❌ GitHub CLI not found.');
        console.log('📥 Please install GitHub CLI from: https://cli.github.com/');
        console.log('💡 Or create repository manually at: https://github.com/new');
        return false;
    }
    
    // Check if authenticated
    try {
        execSync('gh auth status', { stdio: 'pipe' });
        console.log('✅ GitHub CLI authenticated');
    } catch {
        console.log('🔐 Please authenticate with GitHub CLI:');
        console.log('   Run: gh auth login');
        return false;
    }
    
    // Create repository
    const createRepo = runCommand(
        'gh repo create ai-background-removal --public --description "AI-powered background removal web app - runs entirely in browser"',
        'Create GitHub repository'
    );
    
    if (createRepo !== null) {
        // Set remote origin
        runCommand('git remote add origin https://github.com/ayushprohub/ai-background-removal.git', 'Add remote origin');
        
        // Push to GitHub
        runCommand('git branch -M main', 'Set main branch');
        runCommand('git push -u origin main', 'Push to GitHub');
        
        console.log('🎉 Repository created: https://github.com/ayushprohub/ai-background-removal\n');
        return true;
    }
    
    return false;
}

// Build project
function buildProject() {
    console.log('🔨 Building project for production...\n');
    
    // Install dependencies if needed
    if (!fs.existsSync('node_modules')) {
        runCommand('npm install', 'Install dependencies');
    }
    
    // Build project
    const buildResult = runCommand('npm run build', 'Build project');
    
    if (buildResult !== null && fs.existsSync('dist')) {
        console.log('✅ Build completed successfully\n');
        return true;
    } else {
        console.error('❌ Build failed\n');
        return false;
    }
}

// Deploy to Vercel
function deployToVercel() {
    console.log('🌐 Deploying to Vercel...\n');
    
    // Check if Vercel CLI is installed
    try {
        execSync('vercel --version', { stdio: 'pipe' });
        console.log('✅ Vercel CLI found');
    } catch {
        console.log('📥 Installing Vercel CLI...');
        const installResult = runCommand('npm install -g vercel', 'Install Vercel CLI');
        if (!installResult) {
            console.log('❌ Failed to install Vercel CLI');
            console.log('💡 Please install manually: npm install -g vercel');
            return false;
        }
    }
    
    // Check authentication
    try {
        execSync('vercel whoami', { stdio: 'pipe' });
        console.log('✅ Vercel authenticated');
    } catch {
        console.log('🔐 Please authenticate with Vercel:');
        console.log('   Run: vercel login');
        return false;
    }
    
    // Deploy
    console.log('🚀 Deploying to Vercel...');
    console.log('📝 You may need to answer some prompts:');
    console.log('   - Project name: ai-background-removal');
    console.log('   - Directory: ./');
    console.log('   - Override settings: No\n');
    
    try {
        execSync('vercel --prod', { stdio: 'inherit' });
        console.log('\n🎉 Deployment completed!');
        console.log('🌐 Your app is now live on Vercel!');
        return true;
    } catch (error) {
        console.error('\n❌ Deployment failed');
        console.log('💡 Try running manually: vercel --prod');
        return false;
    }
}

// Main execution
async function main() {
    try {
        checkPrerequisites();
        setupGitRepository();
        
        const githubSuccess = createGitHubRepository();
        const buildSuccess = buildProject();
        
        if (buildSuccess) {
            deployToVercel();
        }
        
        console.log('\n🎉 Auto-deployment completed!');
        console.log('\n📋 Summary:');
        console.log(`✅ Git repository: ${githubSuccess ? 'Created' : 'Manual setup needed'}`);
        console.log(`✅ Project build: ${buildSuccess ? 'Success' : 'Failed'}`);
        console.log('\n🔗 Links:');
        console.log('📦 GitHub: https://github.com/ayushprohub/ai-background-removal');
        console.log('🌐 Live Site: Check Vercel output above');
        
    } catch (error) {
        console.error('\n❌ Auto-deployment failed:', error.message);
        console.log('\n💡 Try running commands manually from TERMINAL_COMMANDS.md');
    }
}

// Run the script
main();