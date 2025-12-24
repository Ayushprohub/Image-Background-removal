import { removeBackground } from '@imgly/background-removal';

class BackgroundRemovalApp {
    constructor() {
        this.initializeElements();
        this.setupEventListeners();
        this.processedBlob = null;
    }

    initializeElements() {
        this.fileInput = document.getElementById('fileInput');
        this.uploadArea = document.querySelector('.upload-area');
        this.progressContainer = document.getElementById('progressContainer');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.results = document.getElementById('results');
        this.originalImage = document.getElementById('originalImage');
        this.processedImage = document.getElementById('processedImage');
        this.downloadBtn = document.getElementById('downloadBtn');
    }

    setupEventListeners() {
        // File input change
        this.fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.processImage(e.target.files[0]);
            }
        });

        // Drag and drop
        this.uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.uploadArea.classList.add('dragover');
        });

        this.uploadArea.addEventListener('dragleave', () => {
            this.uploadArea.classList.remove('dragover');
        });

        this.uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            this.uploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0 && files[0].type.startsWith('image/')) {
                this.processImage(files[0]);
            }
        });

        // Download button
        this.downloadBtn.addEventListener('click', () => {
            this.downloadResult();
        });
    }

    async processImage(file) {
        try {
            // Show original image
            const originalUrl = URL.createObjectURL(file);
            this.originalImage.src = originalUrl;
            
            // Show progress
            this.showProgress();
            this.updateProgress(0, 'Initializing...');

            // Configure background removal
            const config = {
                debug: false,
                progress: (key, current, total) => {
                    const percentage = Math.round((current / total) * 100);
                    const [type, subtype] = key.split(':');
                    this.updateProgress(percentage, `${type} ${subtype}...`);
                },
                model: 'medium', // Options: 'small', 'medium', 'large'
                output: {
                    format: 'image/png',
                    quality: 0.8
                }
            };

            console.log('Starting background removal...');
            const startTime = performance.now();
            
            // Remove background
            this.processedBlob = await removeBackground(file, config);
            
            const endTime = performance.now();
            console.log(`Background removal completed in ${((endTime - startTime) / 1000).toFixed(2)}s`);

            // Show result
            const processedUrl = URL.createObjectURL(this.processedBlob);
            this.processedImage.src = processedUrl;
            
            // Hide progress and show results
            this.hideProgress();
            this.showResults();

        } catch (error) {
            console.error('Error processing image:', error);
            this.updateProgress(0, `Error: ${error.message}`);
            setTimeout(() => this.hideProgress(), 3000);
        }
    }

    showProgress() {
        this.progressContainer.style.display = 'block';
        this.results.style.display = 'none';
    }

    hideProgress() {
        this.progressContainer.style.display = 'none';
    }

    updateProgress(percentage, text) {
        this.progressFill.style.width = `${percentage}%`;
        this.progressText.textContent = text;
    }

    showResults() {
        this.results.style.display = 'grid';
    }

    downloadResult() {
        if (this.processedBlob) {
            const url = URL.createObjectURL(this.processedBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `background-removed-${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BackgroundRemovalApp();
});

// Add some helpful console messages
console.log('🎨 Background Removal Demo loaded!');
console.log('📝 Instructions:');
console.log('1. Click "Select Image" or drag & drop an image');
console.log('2. Wait for the AI to process the image');
console.log('3. Download your result!');