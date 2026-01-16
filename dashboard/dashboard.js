// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const screens = document.querySelectorAll('.screen');
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target screen
            const targetScreen = this.getAttribute('data-screen');
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all screens
            screens.forEach(screen => screen.classList.remove('active'));
            
            // Show target screen
            const screenElement = document.getElementById(targetScreen);
            if (screenElement) {
                screenElement.classList.add('active');
            }
        });
    });
    
    // Update date in header
    function updateDate() {
        const dateElement = document.querySelector('.date-selector span');
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        const today = new Date();
        dateElement.textContent = today.toLocaleDateString('en-US', options);
    }
    
    updateDate();
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        console.log('Searching for:', searchTerm);
        // Add your search logic here
    });
    
    // Notification icon click
    const notificationBtn = document.querySelector('.icon-btn');
    notificationBtn.addEventListener('click', function() {
        console.log('Notifications clicked');
        // Add notification panel logic here
    });
    
    // User profile click
    const userProfile = document.querySelector('.user-profile');
    userProfile.addEventListener('click', function() {
        console.log('User profile clicked');
        // Add profile menu logic here
    });
    
    // Handle button clicks in tables
    document.addEventListener('click', function(e) {
        // View employee details
        if (e.target.textContent === 'View' || e.target.closest('button')?.textContent === 'View') {
            console.log('View employee details');
            // Add employee details modal logic here
        }
        
        // View alert details
        if (e.target.textContent === 'View Details' || e.target.closest('button')?.textContent === 'View Details') {
            console.log('View alert details');
            // Add alert details logic here
        }
        
        // Review items
        if (e.target.textContent === 'Review' || e.target.closest('button')?.textContent === 'Review') {
            console.log('Review items');
            // Add review logic here
        }
        
        // Update compliance
        if (e.target.textContent === 'Update' || e.target.closest('button')?.textContent === 'Update') {
            console.log('Update compliance document');
            // Add update logic here
        }
        
        // Renew documents
        if (e.target.textContent === 'Renew' || e.target.closest('button')?.textContent === 'Renew') {
            console.log('Renew document');
            // Add renew logic here
        }
        
        // Add employee
        if (e.target.textContent.includes('Add Employee')) {
            console.log('Add new employee');
            // Add employee form logic here
        }
        
        // Upload document
        if (e.target.textContent.includes('Upload Document')) {
            console.log('Upload document');
            // Add file upload logic here
        }
        
        // Export report
        if (e.target.textContent.includes('Export Report') || e.target.textContent.includes('Export PDF') || e.target.textContent.includes('Export Excel')) {
            console.log('Export report');
            // Add export logic here
        }
    });
    
    // Animate KPI cards on load
    const kpiCards = document.querySelectorAll('.kpi-card');
    kpiCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
    
    // Simulate real-time updates (optional)
    function simulateRealTimeUpdates() {
        // This function can be used to update dashboard values in real-time
        // Example: Update notification badge, KPI values, etc.
        
        const badge = document.querySelector('.badge');
        if (badge) {
            // Badge is visible by default (red dot)
            // You can add logic to show/hide based on notifications
        }
    }
    
    // Initialize tooltips (if needed)
    function initTooltips() {
        const elements = document.querySelectorAll('[data-tooltip]');
        elements.forEach(el => {
            el.addEventListener('mouseenter', function() {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = this.getAttribute('data-tooltip');
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
                tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            });
            
            el.addEventListener('mouseleave', function() {
                const tooltip = document.querySelector('.tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        });
    }
    
    // Call initialization functions
    initTooltips();
    simulateRealTimeUpdates();
    
    console.log('GCC HRMS & Compliance Tracker initialized successfully');
});