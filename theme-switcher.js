/**
 * Theme Switcher JavaScript
 * Handles switching between light and dark themes
 */

class ThemeSwitcher {
    constructor() {
        this.init();
    }

    init() {
        // Get the current theme from localStorage or default to dark
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        
        // Apply the current theme
        this.applyTheme(this.currentTheme);
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Update toggle state
        this.updateToggleState();
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('change', (e) => {
                const newTheme = e.target.checked ? 'light' : 'dark';
                this.switchTheme(newTheme);
            });
        }
    }

    switchTheme(theme) {
        this.currentTheme = theme;
        this.applyTheme(theme);
        this.saveTheme(theme);
        this.updateToggleState();
    }

    applyTheme(theme) {
        const body = document.body;
        
        if (theme === 'light') {
            body.classList.add('light-theme');
        } else {
            body.classList.remove('light-theme');
        }
    }

    saveTheme(theme) {
        localStorage.setItem('theme', theme);
    }

    updateToggleState() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.checked = this.currentTheme === 'light';
        }
    }

    // Public method to get current theme
    getCurrentTheme() {
        return this.currentTheme;
    }

    // Public method to toggle theme
    toggle() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.switchTheme(newTheme);
    }
}

// Initialize theme switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.themeSwitcher = new ThemeSwitcher();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeSwitcher;
}