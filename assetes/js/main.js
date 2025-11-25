
        // Initialize charts when the page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Department Distribution Chart
            const departmentCtx = document.getElementById('departmentChart').getContext('2d');
            const departmentChart = new Chart(departmentCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'IT'],
                    datasets: [{
                        data: [65, 30, 45, 15, 25, 35, 32],
                        backgroundColor: [
                            '#3498db', '#2ecc71', '#e74c3c', '#f39c12', 
                            '#9b59b6', '#1abc9c', '#34495e'
                        ],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                usePointStyle: true
                            }
                        }
                    }
                }
            });

            // Attendance Trend Chart
            const attendanceCtx = document.getElementById('attendanceChart').getContext('2d');
            const attendanceChart = new Chart(attendanceCtx, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Present',
                        data: [240, 242, 238, 245, 243, 120, 50],
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        tension: 0.4,
                        fill: true
                    }, {
                        label: 'Expected',
                        data: [245, 245, 245, 245, 245, 130, 60],
                        borderColor: '#95a5a6',
                        borderDash: [5, 5],
                        tension: 0.4,
                        fill: false
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 0,
                            max: 250
                        }
                    }
                }
            });

            // Gender Distribution Chart
            const genderCtx = document.getElementById('genderChart').getContext('2d');
            const genderChart = new Chart(genderCtx, {
                type: 'pie',
                data: {
                    labels: ['Male', 'Female', 'Other'],
                    datasets: [{
                        data: [142, 98, 7],
                        backgroundColor: [
                            '#3498db', '#e74c3c', '#f39c12'
                        ],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 15,
                                usePointStyle: true
                            }
                        }
                    }
                }
            });

            // Add some interactivity to cards
            const statCards = document.querySelectorAll('.professional-card');
            statCards.forEach(card => {
                card.addEventListener('click', function() {
                    this.classList.toggle('shadow-lg');
                });
            });
        });
   


          // Sidebar Toggle
  document.getElementById('toggleSidebar').addEventListener('click', function() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');

    // Toggle collapsed class for sidebar
    sidebar.classList.toggle('collapsed');

    // Adjust main content margin
    mainContent.classList.toggle('expanded');
  });


  // Add this script to your existing JavaScript section
document.addEventListener('DOMContentLoaded', function() {
    // Sidebar toggle functionality
    const toggleSidebar = document.getElementById('toggleSidebar');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('main');
    
    if (toggleSidebar && sidebar) {
        toggleSidebar.addEventListener('click', function() {
            sidebar.classList.toggle('d-md-block');
            sidebar.classList.toggle('collapsed');
            
            // Toggle main content width
            if (sidebar.classList.contains('d-md-block')) {
                mainContent.classList.remove('col-md-12');
                mainContent.classList.add('col-md-9', 'ms-sm-auto', 'col-lg-10');
            } else {
                mainContent.classList.remove('col-md-9', 'ms-sm-auto', 'col-lg-10');
                mainContent.classList.add('col-md-12');
            }
            
            // Update button icon
            const icon = this.querySelector('i');
            if (icon) {
                if (sidebar.classList.contains('d-md-block')) {
                    icon.classList.remove('bi-list');
                    icon.classList.add('bi-x');
                } else {
                    icon.classList.remove('bi-x');
                    icon.classList.add('bi-list');
                }
            }
        });
    }
    
    // Your existing chart code remains here...
    // Department Distribution Chart
    const departmentCtx = document.getElementById('departmentChart').getContext('2d');
    const departmentChart = new Chart(departmentCtx, {
        type: 'doughnut',
        data: {
            labels: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'IT'],
            datasets: [{
                data: [65, 30, 45, 15, 25, 35, 32],
                backgroundColor: [
                    '#3498db', '#2ecc71', '#e74c3c', '#f39c12', 
                    '#9b59b6', '#1abc9c', '#34495e'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                }
            }
        }
    });

    // Attendance Trend Chart
    const attendanceCtx = document.getElementById('attendanceChart').getContext('2d');
    const attendanceChart = new Chart(attendanceCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Present',
                data: [240, 242, 238, 245, 243, 120, 50],
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Expected',
                data: [245, 245, 245, 245, 245, 130, 60],
                borderColor: '#95a5a6',
                borderDash: [5, 5],
                tension: 0.4,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 0,
                    max: 250
                }
            }
        }
    });

    // Gender Distribution Chart
    const genderCtx = document.getElementById('genderChart').getContext('2d');
    const genderChart = new Chart(genderCtx, {
        type: 'pie',
        data: {
            labels: ['Male', 'Female', 'Other'],
            datasets: [{
                data: [142, 98, 7],
                backgroundColor: [
                    '#3498db', '#e74c3c', '#f39c12'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        usePointStyle: true
                    }
                }
            }
        }
    });

    // Add some interactivity to cards
    const statCards = document.querySelectorAll('.professional-card');
    statCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('shadow-lg');
        });
    });
});



// Enhanced sidebar toggle with smooth animations
document.addEventListener('DOMContentLoaded', function() {
    const toggleSidebar = document.getElementById('toggleSidebar');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('main');
    
    if (toggleSidebar && sidebar) {
        let isSidebarOpen = true;
        
        toggleSidebar.addEventListener('click', function() {
            isSidebarOpen = !isSidebarOpen;
            
            if (isSidebarOpen) {
                // Open sidebar
                sidebar.style.transform = 'translateX(0)';
                sidebar.style.opacity = '1';
                mainContent.classList.remove('col-md-12');
                mainContent.classList.add('col-md-9', 'ms-sm-auto', 'col-lg-10');
                
                // Change icon to close
                const icon = this.querySelector('i');
                if (icon) {
                    icon.classList.remove('bi-list');
                    icon.classList.add('bi-x');
                }
            } else {
                // Close sidebar
                sidebar.style.transform = 'translateX(-100%)';
                sidebar.style.opacity = '0';
                mainContent.classList.remove('col-md-9', 'ms-sm-auto', 'col-lg-10');
                mainContent.classList.add('col-md-12');
                
                // Change icon to menu
                const icon = this.querySelector('i');
                if (icon) {
                    icon.classList.remove('bi-x');
                    icon.classList.add('bi-list');
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth <= 768) {
                if (isSidebarOpen) {
                    sidebar.style.transform = 'translateX(-100%)';
                    sidebar.style.opacity = '0';
                    isSidebarOpen = false;
                    
                    const icon = toggleSidebar.querySelector('i');
                    if (icon) {
                        icon.classList.remove('bi-x');
                        icon.classList.add('bi-list');
                    }
                }
            }
        });
    }
    
    // Your existing chart code...
});

