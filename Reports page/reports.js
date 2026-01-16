// Generate custom report function
function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const department = document.getElementById('department').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    // Show loading state
    const btn = document.querySelector('.btn-generate');
    const originalText = btn.textContent;
    btn.textContent = 'Generating...';
    btn.disabled = true;

    // Simulate report generation
    setTimeout(() => {
        alert(`Report Generated Successfully!\n\nType: ${reportType}\nDepartment: ${department}\nPeriod: ${startDate} to ${endDate}\n\nThe report has been added to "Recently Generated Reports" section.`);
        
        // Reset button
        btn.textContent = originalText;
        btn.disabled = false;

        // Add to recent reports (you can implement this to actually add to the list)
        addToRecentReports(reportType, department, startDate, endDate);
    }, 1500);
}

// View report function
function viewReport(reportId) {
    console.log('Opening report:', reportId);
    alert(`Opening ${reportId} report in viewer...\n\nThis would typically open a report viewer or PDF preview.`);
}

// Download report function
function downloadReport(reportId) {
    console.log('Downloading report:', reportId);
    alert(`Downloading ${reportId} report...\n\nIn production, this would trigger a file download.`);
    
    // Simulate download
    // In real implementation, you would use:
    // window.location.href = '/api/reports/download/' + reportId;
}

// Add to recent reports (optional implementation)
function addToRecentReports(reportType, department, startDate, endDate) {
    const recentReportsContainer = document.querySelector('.recent-reports');
    const currentDate = new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    // Create new report item
    const newReportItem = document.createElement('div');
    newReportItem.className = 'report-list-item';
    newReportItem.style.animation = 'slideIn 0.3s ease-out';
    
    newReportItem.innerHTML = `
        <div class="report-info">
            <h4>${reportType} - ${department}</h4>
            <p>Generated on ${currentDate} • PDF • 1.2 MB</p>
        </div>
        <div class="report-actions">
            <button class="btn-view" onclick="viewReport('new-report')">View</button>
            <button class="btn-export" onclick="downloadReport('new-report')">Export</button>
        </div>
    `;
    
    // Insert at the beginning
    recentReportsContainer.insertBefore(
        newReportItem, 
        recentReportsContainer.firstChild
    );
}

// Initialize date inputs with current date
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    document.getElementById('startDate').valueAsDate = firstDayOfMonth;
    document.getElementById('endDate').valueAsDate = today;
    
    console.log('Reports page initialized');
});

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + G to generate report
    if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        generateReport();
    }
});