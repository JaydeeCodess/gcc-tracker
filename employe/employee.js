// Sample employee data
const employees = [
    {
        id: 'EMP-1024',
        name: 'Mohammed Khalid',
        initials: 'MK',
        role: 'Senior Developer',
        department: 'Engineering',
        workType: 'Hybrid',
        status: 'active',
        compliance: 'valid',
        email: 'mohammed.khalid@company.com',
        phone: '+971 50 123 4567'
    },
    {
        id: 'EMP-1025',
        name: 'Fatima Al-Rashid',
        initials: 'FA',
        role: 'HR Specialist',
        department: 'Human Resources',
        workType: 'On-site',
        status: 'active',
        compliance: 'expiring',
        email: 'fatima.alrashid@company.com',
        phone: '+971 50 234 5678'
    },
    {
        id: 'EMP-1026',
        name: 'Ahmed Sultan',
        initials: 'AS',
        role: 'Marketing Manager',
        department: 'Marketing',
        workType: 'Hybrid',
        status: 'leave',
        compliance: 'valid',
        email: 'ahmed.sultan@company.com',
        phone: '+971 50 345 6789'
    },
    {
        id: 'EMP-1027',
        name: 'Layla Hassan',
        initials: 'LH',
        role: 'Accountant',
        department: 'Finance',
        workType: 'On-site',
        status: 'active',
        compliance: 'expired',
        email: 'layla.hassan@company.com',
        phone: '+971 50 456 7890'
    },
    {
        id: 'EMP-1028',
        name: 'Khalid Abdullah',
        initials: 'KA',
        role: 'Sales Executive',
        department: 'Sales',
        workType: 'Remote',
        status: 'active',
        compliance: 'valid',
        email: 'khalid.abdullah@company.com',
        phone: '+971 50 567 8901'
    },
    {
        id: 'EMP-1029',
        name: 'Sara Mahmoud',
        initials: 'SM',
        role: 'UX Designer',
        department: 'Engineering',
        workType: 'Hybrid',
        status: 'active',
        compliance: 'valid',
        email: 'sara.mahmoud@company.com',
        phone: '+971 50 678 9012'
    },
    {
        id: 'EMP-1030',
        name: 'Omar Youssef',
        initials: 'OY',
        role: 'DevOps Engineer',
        department: 'Engineering',
        workType: 'Remote',
        status: 'active',
        compliance: 'expiring',
        email: 'omar.youssef@company.com',
        phone: '+971 50 789 0123'
    },
    {
        id: 'EMP-1031',
        name: 'Noor Ali',
        initials: 'NA',
        role: 'Product Manager',
        department: 'Operations',
        workType: 'On-site',
        status: 'active',
        compliance: 'valid',
        email: 'noor.ali@company.com',
        phone: '+971 50 890 1234'
    },
    {
        id: 'EMP-1032',
        name: 'Rania Abboud',
        initials: 'RA',
        role: 'Content Writer',
        department: 'Marketing',
        workType: 'Remote',
        status: 'active',
        compliance: 'valid',
        email: 'rania.abboud@company.com',
        phone: '+971 50 901 2345'
    },
    {
        id: 'EMP-1033',
        name: 'Tariq Mansour',
        initials: 'TM',
        role: 'Business Analyst',
        department: 'Operations',
        workType: 'Hybrid',
        status: 'active',
        compliance: 'expired',
        email: 'tariq.mansour@company.com',
        phone: '+971 50 012 3456'
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderEmployeeTable(employees);
    setupEventListeners();
});

// Render employee table
function renderEmployeeTable(data) {
    const tbody = document.getElementById('employeeTableBody');
    tbody.innerHTML = '';

    data.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="employee-cell">
                    <div class="avatar" style="width: 32px; height: 32px; font-size: 12px;">${employee.initials}</div>
                    <span class="employee-name">${employee.name}</span>
                </div>
            </td>
            <td>${employee.id}</td>
            <td>${employee.role}</td>
            <td>${employee.department}</td>
            <td>${employee.workType}</td>
            <td><span class="status-badge status-${employee.status}">${getStatusText(employee.status)}</span></td>
            <td><span class="status-badge status-${employee.compliance}">${getComplianceText(employee.compliance)}</span></td>
            <td>
                <button class="btn-icon view-employee" data-id="${employee.id}">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Add click handlers to view buttons
    document.querySelectorAll('.view-employee').forEach(btn => {
        btn.addEventListener('click', function() {
            const empId = this.getAttribute('data-id');
            openEmployeeModal(empId);
        });
    });
}

// Get status text
function getStatusText(status) {
    const statusMap = {
        'active': 'Active',
        'leave': 'On Leave',
        'inactive': 'Inactive'
    };
    return statusMap[status] || status;
}

// Get compliance text
function getComplianceText(compliance) {
    const complianceMap = {
        'valid': 'Valid',
        'expiring': 'Expiring Soon',
        'expired': 'Expired'
    };
    return complianceMap[compliance] || compliance;
}

// Setup event listeners
function setupEventListeners() {
    // Add Employee Button
    const addEmployeeBtn = document.getElementById('addEmployeeBtn');
    const addModal = document.getElementById('addEmployeeModal');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');

    addEmployeeBtn.addEventListener('click', () => {
        addModal.classList.add('active');
    });

    closeModal.addEventListener('click', () => {
        addModal.classList.remove('active');
    });

    cancelBtn.addEventListener('click', () => {
        addModal.classList.remove('active');
    });

    // Close modal on outside click
    addModal.addEventListener('click', (e) => {
        if (e.target === addModal) {
            addModal.classList.remove('active');
        }
    });

    // Add Employee Form Submit
    const addEmployeeForm = document.getElementById('addEmployeeForm');
    addEmployeeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(addEmployeeForm);
        console.log('New employee data:', Object.fromEntries(formData));
        
        // Show success message
        alert('Employee added successfully!');
        
        // Close modal and reset form
        addModal.classList.remove('active');
        addEmployeeForm.reset();
        
        // In a real app, you would add the employee to the database here
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredEmployees = employees.filter(emp => 
            emp.name.toLowerCase().includes(searchTerm) ||
            emp.id.toLowerCase().includes(searchTerm) ||
            emp.role.toLowerCase().includes(searchTerm) ||
            emp.department.toLowerCase().includes(searchTerm)
        );
        renderEmployeeTable(filteredEmployees);
    });

    // Filter functionality
    const departmentFilter = document.getElementById('departmentFilter');
    const statusFilter = document.getElementById('statusFilter');
    const complianceFilter = document.getElementById('complianceFilter');
    const workTypeFilter = document.getElementById('workTypeFilter');

    const applyFilters = () => {
        let filteredEmployees = [...employees];

        if (departmentFilter.value) {
            filteredEmployees = filteredEmployees.filter(emp => 
                emp.department.toLowerCase() === departmentFilter.value.toLowerCase()
            );
        }

        if (statusFilter.value) {
            filteredEmployees = filteredEmployees.filter(emp => 
                emp.status === statusFilter.value
            );
        }

        if (complianceFilter.value) {
            filteredEmployees = filteredEmployees.filter(emp => 
                emp.compliance === complianceFilter.value
            );
        }

        if (workTypeFilter.value) {
            filteredEmployees = filteredEmployees.filter(emp => 
                emp.workType.toLowerCase() === workTypeFilter.value.toLowerCase()
            );
        }

        renderEmployeeTable(filteredEmployees);
    };

    departmentFilter.addEventListener('change', applyFilters);
    statusFilter.addEventListener('change', applyFilters);
    complianceFilter.addEventListener('change', applyFilters);
    workTypeFilter.addEventListener('change', applyFilters);

    // View Employee Modal close
    const viewModal = document.getElementById('viewEmployeeModal');
    const closeViewModal = document.getElementById('closeViewModal');

    closeViewModal.addEventListener('click', () => {
        viewModal.classList.remove('active');
    });

    viewModal.addEventListener('click', (e) => {
        if (e.target === viewModal) {
            viewModal.classList.remove('active');
        }
    });
}

// Open employee details modal
function openEmployeeModal(empId) {
    const employee = employees.find(emp => emp.id === empId);
    if (!employee) return;

    const modal = document.getElementById('viewEmployeeModal');
    modal.classList.add('active');

    // In a real app, you would populate the modal with actual employee data
    console.log('Viewing employee:', employee);
}

// Update date in header
function updateDate() {
    const dateElement = document.querySelector('.date-selector span');
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('en-US', options);
}

updateDate();

console.log('Employee page loaded successfully');