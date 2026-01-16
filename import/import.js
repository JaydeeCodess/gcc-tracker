
let currentFile = null;
let currentType = null;

// Handle drag and drop
document.addEventListener('DOMContentLoaded', function() {
    const uploadAreas = document.querySelectorAll('.upload-area');
    
    uploadAreas.forEach(area => {
        area.addEventListener('dragover', handleDragOver);
        area.addEventListener('dragleave', handleDragLeave);
        area.addEventListener('drop', handleDrop);
    });
    
    console.log('Data Import page initialized');
});

function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    this.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    this.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    this.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const type = this.id.replace('Upload', '');
        processFile(files[0], type);
    }
}

// Handle file selection
function handleFileSelect(event, type) {
    const files = event.target.files;
    if (files.length > 0) {
        processFile(files[0], type);
    }
}

// Process selected file
function processFile(file, type) {
    // Validate file
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
        alert('Invalid file type. Please upload Excel (.xlsx, .xls) or CSV files only.');
        return;
    }
    
    // Check file size (10 MB limit)
    const maxSize = 10 * 1024 * 1024; // 10 MB in bytes
    if (file.size > maxSize) {
        alert('File size exceeds 10 MB limit. Please upload a smaller file.');
        return;
    }
    
    currentFile = file;
    currentType = type;
    
    // Update modal content
    document.getElementById('fileName').textContent = file.name;
    const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
    const estimatedRows = Math.floor(Math.random() * 300) + 100; // Simulated
    document.getElementById('fileSize').textContent = `${fileSizeMB} MB • ${estimatedRows} rows detected`;
    document.getElementById('recordCount').textContent = estimatedRows;
    
    // Show modal
    document.getElementById('importModal').classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('importModal').classList.remove('active');
    document.getElementById('progressContainer').style.display = 'none';
    document.getElementById('progressFill').style.width = '0%';
    currentFile = null;
    currentType = null;
}

// Start import process
function startImport() {
    if (!currentFile) return;
    
    // Show progress container
    document.getElementById('progressContainer').style.display = 'block';
    
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    let progress = 0;
    
    // Disable buttons during import
    const buttons = document.querySelectorAll('.modal-actions .btn');
    buttons.forEach(btn => btn.disabled = true);
    
    // Simulate import progress
    const interval = setInterval(() => {
        progress += 10;
        progressFill.style.width = progress + '%';
        progressText.textContent = `Importing... ${progress}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            progressText.textContent = 'Import completed successfully!';
            
            setTimeout(() => {
                const recordCount = document.getElementById('recordCount').textContent;
                alert(`✓ Successfully imported ${currentFile.name}!\n\nType: ${currentType}\nRecords processed: ${recordCount}\n\nData has been distributed to:\n• Employee Directory\n• Dashboard Statistics\n• Compliance Tracker\n• Reports`);
                closeModal();
                
                // Re-enable buttons
                buttons.forEach(btn => btn.disabled = false);
                
                // Add to history (you can implement this to update the UI)
                addToHistory(currentFile.name, currentType, recordCount);
            }, 1000);
        }
    }, 300);
}

// Download template
function downloadTemplate(type) {
    const templates = {
        'employee': 'Employee_Import_Template.xlsx',
        'attendance': 'Attendance_Import_Template.xlsx',
        'leave': 'Leave_Import_Template.xlsx',
        'compliance': 'Compliance_Import_Template.xlsx'
    };
    
    const templateName = templates[type];
    
    alert(`📥 Downloading ${templateName}...\n\nThis template contains:\n• Pre-formatted columns\n• Data validation rules\n• Sample data for reference\n• Import instructions\n\nFill in your data and upload to import.`);
    
    // In production, you would trigger actual download:
    // window.location.href = '/api/templates/download/' + type;
    
    console.log('Downloading template:', templateName);
}

// Add to history (optional - updates the history list)
function addToHistory(fileName, type, recordCount) {
    const historyList = document.querySelector('.history-list');
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    const timeStr = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const typeIcons = {
        'employee': { icon: 'fa-users', color: 'blue' },
        'attendance': { icon: 'fa-calendar-check', color: 'green' },
        'leave': { icon: 'fa-umbrella-beach', color: 'purple' },
        'compliance': { icon: 'fa-shield-alt', color: 'orange' }
    };
    
    const typeInfo = typeIcons[type] || typeIcons['employee'];
    
    const newItem = document.createElement('li');
    newItem.className = 'history-item';
    newItem.style.animation = 'slideIn 0.3s ease-out';
    
    newItem.innerHTML = `
        <div class="history-info">
            <div class="history-icon icon-${typeInfo.color}">
                <i class="fas ${typeInfo.icon}"></i>
            </div>
            <div>
                <h4 class="history-title">${type.charAt(0).toUpperCase() + type.slice(1)} Data Import - ${recordCount} records</h4>
                <div class="history-meta">
                    <span><i class="far fa-calendar"></i> ${dateStr} at ${timeStr}</span>
                    <span><i class="far fa-file-excel"></i> ${fileName}</span>
                </div>
            </div>
        </div>
        <span class="status-badge status-success">
            <i class="fas fa-check-circle"></i> Success
        </span>
    `;
    
    // Insert at the beginning
    historyList.insertBefore(newItem, historyList.firstChild);
    
    // Add animation style if not exists
    if (!document.getElementById('slideInAnimation')) {
        const style = document.createElement('style');
        style.id = 'slideInAnimation';
        style.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('importModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Keyboard shortcut - ESC to close modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});