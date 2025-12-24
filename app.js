// Background Removal App with better error handling
let removeBackground = null;
let isLibraryLoaded = false;

class BackgroundRemovalApp {
    constructor() {
        this.initializeElements();
        this.loadLibrary();
        this.processedBlob = null;
    }

    initializeElements() {
        this.fileInput = document.getElementById('fileInput');
        this.uploadArea = document.querySelector('.upload-area');
        this.selectBtn = document.getElementById('selectBtn');
        this.statusText = document.getElementById('statusText');
        this.errorMessage = document.getElementById('errorMessage');
        this.progressContainer = document.getElementById('progressContainer');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.results = document.getElementById('results');
        this.originalImage = document.getElementById('originalImage');
        this.processedImage = document.getElementById('processedImage');
        this.downloadBtn = document.getElementById('downloadBtn');
    }

    async loadLibrary() {
        try {
            this.updateStatus('Loading AI library...');
            
            // Try to import the library
            const module = await import('@imgly/background-removal');
            removeBackground = module.removeBackground;
            isLibraryLoaded = true;
            
            this.updateStatus('Ready! You can now upload images.');
            this.enableInterface();
            
        } catch (error) {
            console.error('Failed to load library:', error);
            this.showError(`Failed to load AI library: ${error.message}`);
            this.updateStatus('Error loading library');
        }
    }

    updateStatus(message) {
        this.statusText.textContent = message;
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.style.display = 'block';
    }

    hideError() {
        this.errorMessage.style.display = 'none';
    }

    enableInterface() {
        this.selectBtn.disabled = false;
        this.selectBtn.textContent = 'Select Image';
        this.fileInput.disabled = false;
        this.setupEventListeners();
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
        if (!isLibraryLoaded) {
            this.showError('AI library is not loaded yet. Please wait.');
            return;
        }

        try {
            this.hideError();
            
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
                model: 'medium',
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
            this.updateStatus('Background removal completed!');

        } catch (error) {
            console.error('Error processing image:', error);
            this.showError(`Error processing image: ${error.message}`);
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
    console.log('🎨 Background Removal Demo starting...');
    new BackgroundRemovalApp();
});

// Add some helpful console messages
console.log('📝 Instructions:');
console.log('1. Wait for the library to load');
console.log('2. Click "Select Image" or drag & drop an image');
console.log('3. Wait for the AI to process the image');
console.log('4. Download your result!');