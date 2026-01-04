// Global Variables
let sidebarOpen = true;
let currentTab = 'dashboard';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('GCC Admin Dashboard Loaded');
    lucide.createIcons();
});

// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleBtn');
    
    sidebarOpen = !sidebarOpen;
    
    if (sidebarOpen) {
        sidebar.classList.remove('collapsed');
        toggleBtn.innerHTML = '<i data-lucide="x"></i>';
    } else {
        sidebar.classList.add('collapsed');
        toggleBtn.innerHTML = '<i data-lucide="menu"></i>';
    }
    
    // Reinitialize icons after DOM change
    lucide.createIcons();
}

// Switch Tabs
function switchTab(tabName) {
    currentTab = tabName;
    
    // Hide all tab contents
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all nav items
    const allNavItems = document.querySelectorAll('.nav-item');
    allNavItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedTab = document.getElementById(tabName + '-content');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to selected nav item
    const selectedNavItem = document.querySelector(`.nav-item[data-tab="${tabName}"]`);
    if (selectedNavItem) {
        selectedNavItem.classList.add('active');
    }
    
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    pageTitle.textContent = tabName.charAt(0).toUpperCase() + tabName.slice(1);
    
    // Reinitialize icons
    lucide.createIcons();
}

// Modal Functions
function openModal() {
    const modal = document.getElementById('employeeModal');
    modal.classList.add('active');
    
    // Reinitialize icons
    lucide.createIcons();
}

function closeModal() {
    const modal = document.getElementById('employeeModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('employeeModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Add Employee Function
function addEmployee() {
    // Get form values
    const formData = {
        name: document.querySelector('.modal-body input[placeholder="John Doe"]').value,
        position: document.querySelector('.modal-body input[placeholder="Manager"]').value,
        email: document.querySelector('.modal-body input[type="email"]').value,
        phone: document.querySelector('.modal-body input[type="tel"]').value
    };
    
    // Validate
    if (!formData.name || !formData.position || !formData.email) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Here you would normally send data to backend
    console.log('Adding employee:', formData);
    
    // Show success message
    alert('Employee added successfully!');
    
    // Close modal
    closeModal();
    
    // Clear form
    document.querySelectorAll('.modal-body input').forEach(input => {
        input.value = '';
    });
}

// Sample Data (You can fetch this from backend later)
const sampleEmployees = [
    {
        id: 1,
        name: 'Mohammed Al Farsi',
        position: 'Manager',
        contractStart: '2023-01-01',
        contractEnd: '2025-01-01',
        visaExpiry: '2024-12-20',
        visaStatus: 'critical',
        documents: ['Passport', 'Contract', 'Visa']
    },
    {
        id: 2,
        name: 'Fatima Zahra',
        position: 'HR Specialist',
        contractStart: '2023-02-15',
        contractEnd: '2025-01-15',
        visaExpiry: '2025-05-10',
        visaStatus: 'safe',
        documents: ['Passport', 'Contract']
    },
    {
        id: 3,
        name: 'Ahmed Al Ali',
        position: 'Developer',
        contractStart: '2023-03-01',
        contractEnd: '2025-01-01',
        visaExpiry: '2025-03-01',
        visaStatus: 'warning',
        documents: ['Passport', 'Visa', 'License']
    }
];

// Calculate days until expiry
function calculateDaysLeft(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Get status based on days left
function getStatus(daysLeft) {
    if (daysLeft < 0) return 'critical';
    if (daysLeft <= 30) return 'warning';
    return 'safe';
}

// Generate Report Function
function generateReport() {
    console.log('Generating report...');
    alert('Report generation feature coming soon!');
}

// Upload Document Function
function uploadDocument() {
    console.log('Upload document...');
    alert('Document upload feature coming soon!');
}

// Search Employees Function
function searchEmployees(searchTerm) {
    const filteredEmployees = sampleEmployees.filter(emp => 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    console.log('Search results:', filteredEmployees);
    return filteredEmployees;
}

// Export to Excel Function (Basic)
function exportToExcel() {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Name,Position,Contract Start,Contract End,Visa Expiry,Status\n";
    
    sampleEmployees.forEach(emp => {
        const row = `${emp.name},${emp.position},${emp.contractStart},${emp.contractEnd},${emp.visaExpiry},${emp.visaStatus}`;
        csvContent += row + "\n";
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "employees_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Notification System (Basic)
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notifications animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Check for expiring documents (Run daily)
function checkExpiringDocuments() {
    const criticalItems = [];
    const warningItems = [];
    
    sampleEmployees.forEach(emp => {
        const daysLeft = calculateDaysLeft(emp.visaExpiry);
        
        if (daysLeft < 0) {
            criticalItems.push(`${emp.name}'s visa has expired!`);
        } else if (daysLeft <= 7) {
            criticalItems.push(`${emp.name}'s visa expires in ${daysLeft} days`);
        } else if (daysLeft <= 30) {
            warningItems.push(`${emp.name}'s visa expires in ${daysLeft} days`);
        }
    });
    
    return { critical: criticalItems, warning: warningItems };
}

// Initialize dashboard stats
function updateDashboardStats() {
    const stats = {
        totalEmployees: sampleEmployees.length,
        totalDocuments: sampleEmployees.reduce((acc, emp) => acc + emp.documents.length, 0),
        expiringSoon: sampleEmployees.filter(emp => {
            const days = calculateDaysLeft(emp.visaExpiry);
            return days >= 0 && days <= 30;
        }).length
    };
    
    console.log('Dashboard Stats:', stats);
    return stats;
}

// Log current state (for debugging)
console.log('Current Tab:', currentTab);
console.log('Sidebar Open:', sidebarOpen);
console.log('Sample Data:', sampleEmployees);