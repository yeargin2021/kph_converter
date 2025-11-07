// KPH to MPH Converter JavaScript

/**
 * Convert kilometers per hour to miles per hour
 * @param {number} kph - Speed in kilometers per hour
 * @returns {number} Speed in miles per hour
 */
function convertKphToMph(kph) {
    // Conversion factor: 1 KPH = 0.621371 MPH
    const conversionFactor = 0.621371;
    return kph * conversionFactor;
}

/**
 * Format number to specified decimal places
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number
 */
function formatNumber(num, decimals = 2) {
    return parseFloat(num).toFixed(decimals);
}

/**
 * Update the display values
 * @param {number} kphValue - KPH value from slider
 */
function updateDisplay(kphValue) {
    const mphValue = convertKphToMph(kphValue);
    
    // Update KPH display
    const kphDisplay = document.getElementById('kph-display');
    kphDisplay.textContent = kphValue;
    
    // Update MPH display
    const mphDisplay = document.getElementById('mph-display');
    mphDisplay.textContent = formatNumber(mphValue, 2);
    
    // Add animation class for visual feedback
    kphDisplay.classList.add('updated');
    mphDisplay.classList.add('updated');
    
    // Remove animation class after animation completes
    setTimeout(() => {
        kphDisplay.classList.remove('updated');
        mphDisplay.classList.remove('updated');
    }, 300);
}

/**
 * Handle slider input events
 */
function handleSliderInput() {
    const slider = document.getElementById('kph-slider');
    const kphValue = parseInt(slider.value);
    updateDisplay(kphValue);
}

/**
 * Initialize the application
 */
function init() {
    const slider = document.getElementById('kph-slider');
    
    // Add event listeners
    slider.addEventListener('input', handleSliderInput);
    slider.addEventListener('change', handleSliderInput);
    
    // Set initial display
    updateDisplay(0);
    
    // Add keyboard support
    document.addEventListener('keydown', function(event) {
        const slider = document.getElementById('kph-slider');
        const currentValue = parseInt(slider.value);
        
        switch(event.key) {
            case 'ArrowUp':
            case 'ArrowRight':
                event.preventDefault();
                if (currentValue < 400) {
                    slider.value = currentValue + 1;
                    handleSliderInput();
                }
                break;
            case 'ArrowDown':
            case 'ArrowLeft':
                event.preventDefault();
                if (currentValue > 0) {
                    slider.value = currentValue - 1;
                    handleSliderInput();
                }
                break;
            case 'Home':
                event.preventDefault();
                slider.value = 0;
                handleSliderInput();
                break;
            case 'End':
                event.preventDefault();
                slider.value = 400;
                handleSliderInput();
                break;
        }
    });
    
    // Add preset speed buttons (common speeds)
    createPresetButtons();
}

/**
 * Create preset speed buttons for common speeds
 */
function createPresetButtons() {
    const presetSpeeds = [
        { label: '50 KPH', value: 50 },
        { label: '100 KPH', value: 100 },
        { label: '120 KPH', value: 120 },
        { label: '200 KPH', value: 200 }
    ];
    
    // Create preset buttons container
    const presetsContainer = document.createElement('div');
    presetsContainer.className = 'presets-container';
    presetsContainer.innerHTML = '<p class="presets-label">Quick Presets:</p>';
    
    // Add buttons
    presetSpeeds.forEach(preset => {
        const button = document.createElement('button');
        button.className = 'preset-btn';
        button.textContent = preset.label;
        button.addEventListener('click', () => {
            const slider = document.getElementById('kph-slider');
            slider.value = preset.value;
            handleSliderInput();
        });
        presetsContainer.appendChild(button);
    });
    
    // Insert after the slider section
    const inputSection = document.querySelector('.input-section');
    inputSection.appendChild(presetsContainer);
}

/**
 * Add CSS for preset buttons and animations
 */
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .updated {
            animation: pulse 0.3s ease;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .presets-container {
            margin-top: 25px;
            text-align: center;
        }
        
        .presets-label {
            font-size: 1rem;
            font-weight: 600;
            color: #4a5568;
            margin-bottom: 15px;
        }
        
        .preset-btn {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 25px;
            padding: 8px 16px;
            margin: 5px;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 500;
            transition: all 0.3s ease;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
        }
        
        .preset-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
        
        .preset-btn:active {
            transform: translateY(0);
        }
        
        @media (max-width: 480px) {
            .preset-btn {
                padding: 6px 12px;
                font-size: 0.8rem;
                margin: 3px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addDynamicStyles();
    init();
    
    // Add some fun console messages
    console.log('🚗 KPH to MPH Converter loaded successfully!');
    console.log('💡 Tip: Use arrow keys to adjust the slider when focused');
    console.log('📊 Conversion formula: MPH = KPH × 0.621371');
});