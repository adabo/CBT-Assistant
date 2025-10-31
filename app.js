// app.js - Main application logic

// Application state
const state = {
    currentStep: 1,
    currentEntry: {
        thought: '',
        distortion: '',
        response: ''
    },
    entries: [],
    sessionStartTime: Date.now()
};

// DOM elements (cached for performance)
const elements = {
    mainInput: null,
    promptText: null,
    stepIndicator: null,
    previousAnswers: null,
    infoBox: null,
    categoryList: null,
    detailView: null,
    sidebar: null,
    sidebarToggle: null,
    closeSidebar: null,
    sidebarEntries: null,
    sidebarEmpty: null,
    entryCount: null,
    zenContainer: null,
    exportBtn: null,
    clearAllBtn: null
};

// Step prompts
const prompts = {
    1: "What automatic thought are you having?",
    2: "What type of cognitive distortion is this?",
    3: "What's a more rational response?"
};

// Initialize application
function init() {
    console.log('Initializing Thought Journal...');
    
    // Cache DOM elements
    cacheElements();
    
    // Load saved entries
    loadEntries();
    
    // Setup event listeners
    setupEventListeners();
    
    // Populate category list
    populateCategoryList();
    
    // Update UI
    updateStepUI();
    updateEntryCount();
    
    console.log('Thought Journal initialized');
}

// Cache all DOM elements
function cacheElements() {
    elements.mainInput = document.getElementById('mainInput');
    elements.promptText = document.getElementById('promptText');
    elements.stepIndicator = document.getElementById('stepIndicator');
    elements.previousAnswers = document.getElementById('previousAnswers');
    elements.infoBox = document.getElementById('infoBox');
    elements.categoryList = document.getElementById('categoryList');
    elements.detailView = document.getElementById('detailView');
    elements.sidebar = document.getElementById('sidebar');
    elements.sidebarToggle = document.getElementById('sidebarToggle');
    elements.closeSidebar = document.getElementById('closeSidebar');
    elements.sidebarEntries = document.getElementById('sidebarEntries');
    elements.sidebarEmpty = document.getElementById('sidebarEmpty');
    elements.entryCount = document.getElementById('entryCount');
    elements.zenContainer = document.getElementById('zenContainer');
    elements.exportBtn = document.getElementById('exportBtn');
    elements.clearAllBtn = document.getElementById('clearAllBtn');
}

// Setup all event listeners
function setupEventListeners() {
    // Main input - Enter key handling
    elements.mainInput.addEventListener('keydown', handleKeyDown);
    
    // Main input - Live typing for step 2 (distortion search)
    elements.mainInput.addEventListener('input', handleInput);
    
    // Sidebar toggle
    elements.sidebarToggle.addEventListener('click', toggleSidebar);
    elements.closeSidebar.addEventListener('click', toggleSidebar);
    
    // Export and clear
    elements.exportBtn.addEventListener('click', exportEntries);
    elements.clearAllBtn.addEventListener('click', confirmClearAll);
}

// Handle Enter key press
function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        
        const value = elements.mainInput.value.trim();
        
        if (!value) {
            // Empty input - show gentle prompt
            elements.mainInput.placeholder = "Please enter something...";
            setTimeout(() => {
                updatePlaceholder();
            }, 2000);
            return;
        }
        
        advanceStep(value);
    }
}

// Handle input changes (for distortion search on step 2)
function handleInput() {
    if (state.currentStep !== 2) return;
    
    const value = elements.mainInput.value.trim().toLowerCase();
    
    if (!value) {
        // Show category list
        elements.categoryList.classList.remove('hidden');
        elements.detailView.classList.remove('visible');
        return;
    }
    
    // Search for matching distortion
    const match = findDistortion(value);
    
    if (match) {
        // Show detail view
        document.getElementById('detailName').textContent = match.name;
        document.getElementById('detailDescription').textContent = match.description;
        document.getElementById('detailExample').textContent = match.example;
        document.getElementById('detailWhy').textContent = match.why;
        
        elements.categoryList.classList.add('hidden');
        elements.detailView.classList.add('visible');
    } else {
        // No match - show category list
        elements.categoryList.classList.remove('hidden');
        elements.detailView.classList.remove('visible');
    }
}

// Advance to next step
function advanceStep(value) {
    if (state.currentStep === 1) {
        // Save thought, move to step 2
        state.currentEntry.thought = value;
        addPreviousAnswer(value);
        state.currentStep = 2;
        updateStepUI();
        clearInput();
        
    } else if (state.currentStep === 2) {
        // Save distortion, move to step 3
        state.currentEntry.distortion = value;
        addPreviousAnswer(value);
        state.currentStep = 3;
        updateStepUI();
        clearInput();
        
    } else if (state.currentStep === 3) {
        // Save response, complete entry
        state.currentEntry.response = value;
        completeEntry();
    }
}

// Add previous answer to the fade-up area
function addPreviousAnswer(text) {
    const div = document.createElement('div');
    div.className = 'previous-answer';
    div.textContent = text;
    elements.previousAnswers.appendChild(div);
}

// Update UI for current step
function updateStepUI() {
    // Update step indicator
    elements.stepIndicator.textContent = `${state.currentStep}/3`;
    
    // Update prompt text
    elements.promptText.textContent = prompts[state.currentStep];
    
    // Update placeholder
    updatePlaceholder();
    
    // Show/hide info box (only on step 2)
    if (state.currentStep === 2) {
        elements.infoBox.classList.add('visible');
    } else {
        elements.infoBox.classList.remove('visible');
    }
    
    // Focus input
    elements.mainInput.focus();
}

// Update input placeholder based on step
function updatePlaceholder() {
    const placeholders = {
        1: "Type your thought...",
        2: "Start typing a distortion type...",
        3: "Type your rational response..."
    };
    
    elements.mainInput.placeholder = placeholders[state.currentStep];
}

// Clear input field
function clearInput() {
    elements.mainInput.value = '';
}

// Complete entry and save
function completeEntry() {
    const entry = {
        id: Date.now(),
        thought: state.currentEntry.thought,
        distortion: state.currentEntry.distortion,
        response: state.currentEntry.response,
        timestamp: new Date().toISOString()
    };
    
    // Add to state
    state.entries.unshift(entry); // Add to beginning
    
    // Save to localStorage
    saveEntries();
    
    // Animate completion
    animateCompletion(() => {
        // Add to sidebar
        renderEntry(entry);
        
        // Show sidebar briefly
        showSidebar();
        
        // Reset for next entry
        resetForNewEntry();
    });
}

// Animate the completion transition
function animateCompletion(callback) {
    elements.zenContainer.classList.add('completing');
    
    setTimeout(() => {
        elements.zenContainer.classList.remove('completing');
        callback();
    }, 600);
}

// Reset state for new entry
function resetForNewEntry() {
    // Reset state
    state.currentStep = 1;
    state.currentEntry = {
        thought: '',
        distortion: '',
        response: ''
    };
    
    // Clear previous answers
    elements.previousAnswers.innerHTML = '';
    
    // Reset info box
    elements.categoryList.classList.remove('hidden');
    elements.detailView.classList.remove('visible');
    
    // Update UI
    updateStepUI();
    updateEntryCount();
}

// Render a single entry in the sidebar
function renderEntry(entry) {
    const div = document.createElement('div');
    div.className = 'sidebar-entry';
    div.dataset.id = entry.id;
    
    // Format timestamp
    const date = new Date(entry.timestamp);
    const formatted = formatTimestamp(date);
    
    div.innerHTML = `
        <div class="sidebar-entry-field">
            <div class="sidebar-entry-label">Automatic Thought</div>
            <div class="sidebar-entry-text">${escapeHtml(entry.thought)}</div>
        </div>
        <div class="sidebar-entry-field">
            <div class="sidebar-entry-label">Cognitive Distortion</div>
            <div class="distortion-badge">${escapeHtml(entry.distortion)}</div>
        </div>
        <div class="sidebar-entry-field">
            <div class="sidebar-entry-label">Rational Response</div>
            <div class="sidebar-entry-text">${escapeHtml(entry.response)}</div>
        </div>
        <div class="entry-timestamp">${formatted}</div>
        <button class="entry-delete" onclick="deleteEntry(${entry.id})">Delete</button>
    `;
    
    // Add to top of list
    elements.sidebarEntries.insertBefore(div, elements.sidebarEntries.firstChild);
    
    // Update empty state
    updateEmptyState();
}

// Format timestamp for display
function formatTimestamp(date) {
    const now = new Date();
    const diff = now - date;
    
    // Less than 1 minute
    if (diff < 60000) {
        return 'Just now';
    }
    
    // Less than 1 hour
    if (diff < 3600000) {
        const minutes = Math.floor(diff / 60000);
        return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    }
    
    // Less than 24 hours
    if (diff < 86400000) {
        const hours = Math.floor(diff / 3600000);
        return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    
    // More than 24 hours - show date
    const options = { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    return date.toLocaleDateString('en-US', options);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Delete entry by ID
function deleteEntry(id) {
    if (!confirm('Delete this entry?')) return;
    
    // Remove from state
    state.entries = state.entries.filter(e => e.id !== id);
    
    // Save to localStorage
    saveEntries();
    
    // Remove from DOM
    const element = document.querySelector(`[data-id="${id}"]`);
    if (element) {
        element.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            element.remove();
            updateEmptyState();
            updateEntryCount();
        }, 300);
    }
}

// Update empty state visibility
function updateEmptyState() {
    if (state.entries.length === 0) {
        elements.sidebarEmpty.classList.remove('hidden');
    } else {
        elements.sidebarEmpty.classList.add('hidden');
    }
}

// Update entry count in toggle button
function updateEntryCount() {
    if (elements.entryCount) {
        elements.entryCount.textContent = state.entries.length;
    }
}

// Toggle sidebar visibility
function toggleSidebar() {
    elements.sidebar.classList.toggle('visible');
}

// Show sidebar
function showSidebar() {
    elements.sidebar.classList.add('visible');
}

// Hide sidebar
function hideSidebar() {
    elements.sidebar.classList.remove('visible');
}

// Populate category list in info box
function populateCategoryList() {
    elements.categoryList.innerHTML = '';
    
    const names = getDistortionNames();
    
    names.forEach(name => {
        const data = distortions[name];
        const div = document.createElement('div');
        div.className = 'category-item';
        div.innerHTML = `
            <div class="category-name">${name}</div>
            <div class="category-preview">${data.preview}</div>
        `;
        
        div.addEventListener('click', () => {
            elements.mainInput.value = name;
            elements.mainInput.dispatchEvent(new Event('input'));
            elements.mainInput.focus();
        });
        
        elements.categoryList.appendChild(div);
    });
}

// Save entries to localStorage
function saveEntries() {
    try {
        localStorage.setItem('journal_entries', JSON.stringify(state.entries));
        console.log(`Saved ${state.entries.length} entries`);
    } catch (e) {
        console.error('Failed to save entries:', e);
        alert('Failed to save entries. Storage may be full.');
    }
}

// Load entries from localStorage
function loadEntries() {
    try {
        const stored = localStorage.getItem('journal_entries');
        
        if (stored) {
            state.entries = JSON.parse(stored);
            console.log(`Loaded ${state.entries.length} entries`);
            
            // Render all entries
            state.entries.forEach(entry => renderEntry(entry));
        }
    } catch (e) {
        console.error('Failed to load entries:', e);
        state.entries = [];
    }
}

// Export entries as JSON
function exportEntries() {
    if (state.entries.length === 0) {
        alert('No entries to export.');
        return;
    }
    
    const data = {
        version: 1,
        exportDate: new Date().toISOString(),
        entryCount: state.entries.length,
        entries: state.entries
    };
    
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `thought-journal-${Date.now()}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    
    console.log('Exported entries');
}

// Clear all entries (with confirmation)
function confirmClearAll() {
    if (state.entries.length === 0) {
        alert('No entries to clear.');
        return;
    }
    
    const confirmed = confirm(
        `Delete all ${state.entries.length} entries?\n\nThis cannot be undone. Consider exporting first.`
    );
    
    if (!confirmed) return;
    
    // Double confirmation for safety
    const doubleConfirmed = confirm('Are you absolutely sure? This will permanently delete all your journal entries.');
    
    if (!doubleConfirmed) return;
    
    // Clear state
    state.entries = [];
    
    // Clear localStorage
    localStorage.removeItem('journal_entries');
    
    // Clear DOM
    elements.sidebarEntries.innerHTML = '';
    
    // Update UI
    updateEmptyState();
    updateEntryCount();
    
    console.log('Cleared all entries');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
