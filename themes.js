// themes.js - Theme definitions and management

const themes = {
    purple: {
        name: "Purple Haze",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        glass: "rgba(255, 255, 255, 0.15)",
        glassBorder: "rgba(255, 255, 255, 0.3)",
        glassHover: "rgba(255, 255, 255, 0.2)",
        glassActive: "rgba(255, 255, 255, 0.25)",
        text: "#ffffff"
    },
    
    ocean: {
        name: "Ocean Depths",
        gradient: "linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%)",
        glass: "rgba(255, 255, 255, 0.12)",
        glassBorder: "rgba(255, 255, 255, 0.25)",
        glassHover: "rgba(255, 255, 255, 0.18)",
        glassActive: "rgba(255, 255, 255, 0.22)",
        text: "#ffffff"
    },
    
    sunset: {
        name: "Sunset Vibes",
        gradient: "linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)",
        glass: "rgba(255, 255, 255, 0.2)",
        glassBorder: "rgba(255, 255, 255, 0.4)",
        glassHover: "rgba(255, 255, 255, 0.25)",
        glassActive: "rgba(255, 255, 255, 0.3)",
        text: "#ffffff"
    },
    
    forest: {
        name: "Forest Calm",
        gradient: "linear-gradient(135deg, #134E5E 0%, #71B280 100%)",
        glass: "rgba(255, 255, 255, 0.15)",
        glassBorder: "rgba(255, 255, 255, 0.3)",
        glassHover: "rgba(255, 255, 255, 0.2)",
        glassActive: "rgba(255, 255, 255, 0.25)",
        text: "#ffffff"
    },
    
    midnight: {
        name: "Midnight",
        gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        glass: "rgba(255, 255, 255, 0.08)",
        glassBorder: "rgba(255, 255, 255, 0.2)",
        glassHover: "rgba(255, 255, 255, 0.12)",
        glassActive: "rgba(255, 255, 255, 0.15)",
        text: "#ffffff"
    },
    
    peach: {
        name: "Peach Fuzz",
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        glass: "rgba(255, 255, 255, 0.3)",
        glassBorder: "rgba(255, 255, 255, 0.5)",
        glassHover: "rgba(255, 255, 255, 0.35)",
        glassActive: "rgba(255, 255, 255, 0.4)",
        text: "#2c3e50"
    },
    
    lavender: {
        name: "Lavender Dreams",
        gradient: "linear-gradient(135deg, #8E54E9 0%, #4776E6 100%)",
        glass: "rgba(255, 255, 255, 0.15)",
        glassBorder: "rgba(255, 255, 255, 0.3)",
        glassHover: "rgba(255, 255, 255, 0.2)",
        glassActive: "rgba(255, 255, 255, 0.25)",
        text: "#ffffff"
    },
    
    rose: {
        name: "Rose Garden",
        gradient: "linear-gradient(135deg, #ED4264 0%, #FFEDBC 100%)",
        glass: "rgba(255, 255, 255, 0.18)",
        glassBorder: "rgba(255, 255, 255, 0.35)",
        glassHover: "rgba(255, 255, 255, 0.23)",
        glassActive: "rgba(255, 255, 255, 0.28)",
        text: "#ffffff"
    },
    
    slate: {
        name: "Slate Gray",
        gradient: "linear-gradient(135deg, #485563 0%, #29323c 100%)",
        glass: "rgba(255, 255, 255, 0.1)",
        glassBorder: "rgba(255, 255, 255, 0.2)",
        glassHover: "rgba(255, 255, 255, 0.15)",
        glassActive: "rgba(255, 255, 255, 0.18)",
        text: "#ffffff"
    },
    
    mint: {
        name: "Mint Fresh",
        gradient: "linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)",
        glass: "rgba(255, 255, 255, 0.15)",
        glassBorder: "rgba(255, 255, 255, 0.3)",
        glassHover: "rgba(255, 255, 255, 0.2)",
        glassActive: "rgba(255, 255, 255, 0.25)",
        text: "#ffffff"
    }
};

// Apply a theme by name
function applyTheme(themeName) {
    const theme = themes[themeName];
    
    if (!theme) {
        console.error(`Theme "${themeName}" not found`);
        return;
    }
    
    // Set CSS variables
    const root = document.documentElement;
    root.style.setProperty('--bg-gradient', theme.gradient);
    root.style.setProperty('--glass-bg', theme.glass);
    root.style.setProperty('--glass-border', theme.glassBorder);
    root.style.setProperty('--glass-hover', theme.glassHover);
    root.style.setProperty('--glass-active', theme.glassActive);
    root.style.setProperty('--text-color', theme.text);
    
    // Save preference
    localStorage.setItem('selectedTheme', themeName);
    
    console.log(`Applied theme: ${theme.name}`);
}

// Load saved theme on startup
function loadSavedTheme() {
    const saved = localStorage.getItem('selectedTheme');
    
    if (saved && themes[saved]) {
        applyTheme(saved);
        
        // Update select dropdown
        const select = document.getElementById('themeSelect');
        if (select) {
            select.value = saved;
        }
    } else {
        // Default to purple
        applyTheme('purple');
    }
}

// Get current theme name
function getCurrentTheme() {
    return localStorage.getItem('selectedTheme') || 'purple';
}

// Initialize theme system when DOM loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemes);
} else {
    initThemes();
}

function initThemes() {
    // Populate theme selector dynamically
    populateThemeSelector();
    
    // Load saved theme
    loadSavedTheme();
    
    // Wire up theme selector
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
        themeSelect.addEventListener('change', function() {
            applyTheme(this.value);
        });
    }
}

function populateThemeSelector() {
    const select = document.getElementById('themeSelect');
    if (!select) return;
    
    // Clear existing options
    select.innerHTML = '';
    
    // Add option for each theme
    for (const [key, theme] of Object.entries(themes)) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = theme.name;
        select.appendChild(option);
    }
    
    // Set current selection
    const current = getCurrentTheme();
    select.value = current;
}
