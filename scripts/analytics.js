// Advanced Analytics for Placement Records Dashboard
class PlacementAnalytics {
    constructor() {
        this.charts = {};
        this.data = {};
        this.filters = {
            year: 'all',
            branch: 'all',
            company: 'all'
        };
        this.init();
    }

    async init() {
        try {
            await this.loadData();
            this.initializeCharts();
            this.setupEventListeners();
            this.calculateMetrics();
            this.animateOnScroll();
        } catch (error) {
            console.error('Error initializing analytics:', error);
        }
    }

    // Load and structure data
    loadData() {
        return new Promise((resolve) => {
            // Extended placement data with more comprehensive information
            this.data = {
                placements: [
                    // 2024 Data
                    { id: 1, name: "Aarav Patel", branch: "Computer Science", company: "Amazon", package: 16.0, role: "Software Engineer", year: 2024, month: 3, sector: "Tech", type: "Full-time" },
                    { id: 2, name: "Diya Sharma", branch: "AIML", company: "Microsoft", package: 14.0, role: "ML Engineer", year: 2024, month: 4, sector: "Tech", type: "Full-time" },
                    { id: 3, name: "Rohan Kumar", branch: "Computer Science", company: "Google", package: 15.0, role: "Software Developer", year: 2024, month: 2, sector: "Tech", type: "Full-time" },
                    { id: 4, name: "Ananya Singh", branch: "Computer Science", company: "Wipro", package: 8.0, role: "Full Stack Developer", year: 2024, month: 5, sector: "IT Services", type: "Full-time" },
                    { id: 5, name: "Vikram Reddy", branch: "AIML", company: "TCS", package: 7.0, role: "Data Scientist", year: 2024, month: 6, sector: "IT Services", type: "Full-time" },
                    { id: 6, name: "Kavya Nair", branch: "Aerospace", company: "Boeing", package: 12.0, role: "Aerospace Engineer", year: 2024, month: 4, sector: "Aerospace", type: "Full-time" },
                    { id: 7, name: "Arun Krishnan", branch: "Electronics", company: "Qualcomm", package: 13.5, role: "Hardware Engineer", year: 2024, month: 3, sector: "Tech", type: "Full-time" },
                    { id: 8, name: "Meera Patel", branch: "Information Technology", company: "Accenture", package: 6.5, role: "Business Analyst", year: 2024, month: 7, sector: "Consulting", type: "Full-time" },
                    
                    // 2023 Data
                    { id: 9, name: "Arjun Mehta", branch: "Electronics", company: "Intel", package: 12.0, role: "Hardware Engineer", year: 2023, month: 3, sector: "Tech", type: "Full-time" },
                    { id: 10, name: "Priya Gupta", branch: "Computer Science", company: "Accenture", package: 6.0, role: "Software Analyst", year: 2023, month: 4, sector: "Consulting", type: "Full-time" },
                    { id: 11, name: "Karthik Rao", branch: "Information Technology", company: "Cognizant", package: 5.5, role: "System Engineer", year: 2023, month: 5, sector: "IT Services", type: "Full-time" },
                    { id: 12, name: "Sneha Joshi", branch: "Electronics", company: "Capgemini", package: 7.0, role: "Technical Consultant", year: 2023, month: 6, sector: "Consulting", type: "Full-time" },
                    { id: 13, name: "Rahul Verma", branch: "Mechanical", company: "Mahindra", package: 6.5, role: "Design Engineer", year: 2023, month: 2, sector: "Automotive", type: "Full-time" },
                    { id: 14, name: "Ishita Bansal", branch: "Computer Science", company: "IBM", package: 9.0, role: "Cloud Engineer", year: 2023, month: 7, sector: "Tech", type: "Full-time" },
                    
                    // 2022 Data
                    { id: 15, name: "Aditya Sharma", branch: "Computer Science", company: "Infosys", package: 5.0, role: "Software Engineer", year: 2022, month: 3, sector: "IT Services", type: "Full-time" },
                    { id: 16, name: "Riya Agarwal", branch: "Electronics", company: "HCL", package: 4.5, role: "Technical Associate", year: 2022, month: 4, sector: "IT Services", type: "Full-time" },
                    { id: 17, name: "Siddharth Jain", branch: "Electrical", company: "Siemens", package: 8.0, role: "Electrical Engineer", year: 2022, month: 5, sector: "Engineering", type: "Full-time" },
                    { id: 18, name: "Pooja Reddy", branch: "Computer Science", company: "Tech Mahindra", package: 6.0, role: "Software Developer", year: 2022, month: 6, sector: "IT Services", type: "Full-time" },
                    { id: 19, name: "Manish Kumar", branch: "Information Technology", company: "Oracle", package: 10.0, role: "Database Developer", year: 2022, month: 2, sector: "Tech", type: "Full-time" },
                    { id: 20, name: "Deepika Singh", branch: "Electronics", company: "Samsung", package: 11.0, role: "Hardware Engineer", year: 2022, month: 7, sector: "Tech", type: "Full-time" }
                ],
                
                companies: [
                    { name: "Amazon", sector: "Tech", tier: "Tier-1", founded: 1994 },
                    { name: "Microsoft", sector: "Tech", tier: "Tier-1", founded: 1975 },
                    { name: "Google", sector: "Tech", tier: "Tier-1", founded: 1998 },
                    { name: "TCS", sector: "IT Services", tier: "Tier-2", founded: 1968 },
                    { name: "Wipro", sector: "IT Services", tier: "Tier-2", founded: 1945 },
                    { name: "Infosys", sector: "IT Services", tier: "Tier-2", founded: 1981 }
                ],
                
                branches: [
                    { name: "Computer Science", code: "CSE", students: 120 },
                    { name: "Electronics", code: "ECE", students: 80 },
                    { name: "Mechanical", code: "MECH", students: 60 },
                    { name: "Information Technology", code: "IT", students: 100 },
                    { name: "AIML", code: "AIML", students: 40 },
                    { name: "Aerospace", code: "AERO", students: 30 }
                ]
            };
            
            resolve();
        });
    }

    // Initialize all charts
    initializeCharts() {
        this.createTrendsChart();
        this.createPackageDistributionChart();
        this.createCompanyChart();
        this.createBranchChart();
        this.createSectorChart();
        this.createMonthlyTrendChart();
    }

    // Placement trends over years
    createTrendsChart() {
        const ctx = document.getElementById('trendsChart');
        if (!ctx) return;

        const yearlyData = this.getYearlyTrends();
        
        this.charts.trends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: Object.keys(yearlyData),
                datasets: [
                    {
                        label: 'Total Placements',
                        data: Object.values(yearlyData).map(d => d.count),
                        borderColor: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#2196F3',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 3,
                        pointRadius: 6
                    },
                    {
                        label: 'Average Package',
                        data: Object.values(yearlyData).map(d => d.avgPackage),
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#4CAF50',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 3,
                        pointRadius: 6,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        callbacks: {
                            afterLabel: function(context) {
                                if (context.datasetIndex === 1) {
                                    return 'LPA';
                                }
                                return '';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Number of Placements'
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Average Package (LPA)'
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Package distribution chart
    createPackageDistributionChart() {
        const ctx = document.getElementById('packageChart');
        if (!ctx) return;

        const packageRanges = this.getPackageDistribution();
        
        this.charts.package = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(packageRanges),
                datasets: [{
                    data: Object.values(packageRanges),
                    backgroundColor: [
                        '#4CAF50',  // 15+ LPA
                        '#2196F3',  // 10-15 LPA
                        '#FF9800',  // 7-10 LPA
                        '#9C27B0',  // 5-7 LPA
                        '#F44336'   // <5 LPA
                    ],
                    borderWidth: 3,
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
                            usePointStyle: true,
                            generateLabels: function(chart) {
                                const data = chart.data;
                                if (data.labels.length && data.datasets.length) {
                                    return data.labels.map((label, i) => {
                                        const value = data.datasets[0].data[i];
                                        const percentage = ((value / data.datasets[0].data.reduce((a, b) => a + b, 0)) * 100).toFixed(1);
                                        return {
                                            text: `${label} (${percentage}%)`,
                                            fillStyle: data.datasets[0].backgroundColor[i],
                                            strokeStyle: data.datasets[0].backgroundColor[i],
                                            pointStyle: 'circle'
                                        };
                                    });
                                }
                                return [];
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} students (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Top companies chart
    createCompanyChart() {
        const ctx = document.getElementById('companiesChart');
        if (!ctx) return;

        const companyData = this.getCompanyData();
        
        this.charts.companies = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: companyData.labels,
                datasets: [{
                    label: 'Number of Placements',
                    data: companyData.values,
                    backgroundColor: companyData.colors,
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            afterLabel: function(context) {
                                const companyName = context.label;
                                const placements = companyData.details[companyName];
                                return [
                                    `Avg Package: ₹${placements.avgPackage} LPA`,
                                    `Highest: ₹${placements.highest} LPA`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Students'
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Branch distribution chart
    createBranchChart() {
        const ctx = document.getElementById('branchChart');
        if (!ctx) return;

        const branchData = this.getBranchData();
        
        this.charts.branch = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: branchData.labels,
                datasets: [{
                    data: branchData.values,
                    backgroundColor: [
                        '#2196F3',
                        '#4CAF50',
                        '#FF9800',
                        '#9C27B0',
                        '#F44336',
                        '#607D8B'
                    ],
                    borderWidth: 3,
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
                            usePointStyle: true,
                            generateLabels: function(chart) {
                                const data = chart.data;
                                if (data.labels.length && data.datasets.length) {
                                    return data.labels.map((label, i) => {
                                        const value = data.datasets[0].data[i];
                                        const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                        const percentage = ((value / total) * 100).toFixed(1);
                                        return {
                                            text: `${label} (${percentage}%)`,
                                            fillStyle: data.datasets[0].backgroundColor[i],
                                            strokeStyle: data.datasets[0].backgroundColor[i],
                                            pointStyle: 'circle'
                                        };
                                    });
                                }
                                return [];
                            }
                        }
                    }
                }
            }
        });
    }

    // Sector distribution chart
    createSectorChart() {
        const ctx = document.getElementById('sectorChart');
        if (!ctx) return;

        const sectorData = this.getSectorData();
        
        this.charts.sector = new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: sectorData.labels,
                datasets: [{
                    data: sectorData.values,
                    backgroundColor: [
                        'rgba(33, 150, 243, 0.8)',
                        'rgba(76, 175, 80, 0.8)',
                        'rgba(255, 152, 0, 0.8)',
                        'rgba(156, 39, 176, 0.8)',
                        'rgba(244, 67, 54, 0.8)'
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
    }

    // Monthly trend chart
    createMonthlyTrendChart() {
        const ctx = document.getElementById('monthlyChart');
        if (!ctx) return;

        const monthlyData = this.getMonthlyData();
        
        this.charts.monthly = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: '2024',
                    data: monthlyData[2024] || new Array(12).fill(0),
                    backgroundColor: 'rgba(33, 150, 243, 0.8)',
                    borderRadius: 4
                }, {
                    label: '2023',
                    data: monthlyData[2023] || new Array(12).fill(0),
                    backgroundColor: 'rgba(76, 175, 80, 0.8)',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Placements'
                        }
                    }
                }
            }
        });
    }

    // Data processing methods
    getYearlyTrends() {
        const trends = {};
        
        this.data.placements.forEach(placement => {
            if (!trends[placement.year]) {
                trends[placement.year] = { count: 0, totalPackage: 0 };
            }
            trends[placement.year].count++;
            trends[placement.year].totalPackage += placement.package;
        });
        
        Object.keys(trends).forEach(year => {
            trends[year].avgPackage = (trends[year].totalPackage / trends[year].count).toFixed(1);
        });
        
        return trends;
    }

    getPackageDistribution() {
        const ranges = {
            '15+ LPA': 0,
            '10-15 LPA': 0,
            '7-10 LPA': 0,
            '5-7 LPA': 0,
            '<5 LPA': 0
        };
        
        this.data.placements.forEach(placement => {
            if (placement.package >= 15) ranges['15+ LPA']++;
            else if (placement.package >= 10) ranges['10-15 LPA']++;
            else if (placement.package >= 7) ranges['7-10 LPA']++;
            else if (placement.package >= 5) ranges['5-7 LPA']++;
            else ranges['<5 LPA']++;
        });
        
        return ranges;
    }

    getCompanyData() {
        const companyStats = {};
        
        this.data.placements.forEach(placement => {
            if (!companyStats[placement.company]) {
                companyStats[placement.company] = {
                    count: 0,
                    packages: [],
                    totalPackage: 0
                };
            }
            companyStats[placement.company].count++;
            companyStats[placement.company].packages.push(placement.package);
            companyStats[placement.company].totalPackage += placement.package;
        });
        
        // Sort companies by placement count
        const sortedCompanies = Object.entries(companyStats)
            .sort(([,a], [,b]) => b.count - a.count)
            .slice(0, 8); // Top 8 companies
        
        const details = {};
        sortedCompanies.forEach(([company, stats]) => {
            details[company] = {
                avgPackage: (stats.totalPackage / stats.count).toFixed(1),
                highest: Math.max(...stats.packages).toFixed(1)
            };
        });
        
        return {
            labels: sortedCompanies.map(([company]) => company),
            values: sortedCompanies.map(([, stats]) => stats.count),
            colors: sortedCompanies.map((_, index) => {
                const colors = ['#2196F3', '#4CAF50', '#FF9800', '#9C27B0', '#F44336', '#607D8B', '#795548', '#009688'];
                return colors[index % colors.length];
            }),
            details
        };
    }

    getBranchData() {
        const branchStats = {};
        
        this.data.placements.forEach(placement => {
            branchStats[placement.branch] = (branchStats[placement.branch] || 0) + 1;
        });
        
        return {
            labels: Object.keys(branchStats),
            values: Object.values(branchStats)
        };
    }

    getSectorData() {
        const sectorStats = {};
        
        this.data.placements.forEach(placement => {
            sectorStats[placement.sector] = (sectorStats[placement.sector] || 0) + 1;
        });
        
        return {
            labels: Object.keys(sectorStats),
            values: Object.values(sectorStats)
        };
    }

    getMonthlyData() {
        const monthlyStats = {};
        
        this.data.placements.forEach(placement => {
            if (!monthlyStats[placement.year]) {
                monthlyStats[placement.year] = new Array(12).fill(0);
            }
            monthlyStats[placement.year][placement.month - 1]++;
        });
        
        return monthlyStats;
    }

    // Calculate key metrics
    calculateMetrics() {
        const totalPlacements = this.data.placements.length;
        const packages = this.data.placements.map(p => p.package);
        const avgPackage = (packages.reduce((a, b) => a + b, 0) / packages.length).toFixed(1);
        const highestPackage = Math.max(...packages);
        const uniqueCompanies = [...new Set(this.data.placements.map(p => p.company))].length;
        
        // Calculate placement rate (assuming total students is sum of branch students)
        const totalStudents = this.data.branches.reduce((total, branch) => total + branch.students, 0);
        const placementRate = ((totalPlacements / totalStudents) * 100).toFixed(1);
        
        // Update KPI cards
        this.updateKPICard('total-placements', totalPlacements, '+12.5%');
        this.updateKPICard('highest-package', highestPackage, '+18.2%');
        this.updateKPICard('total-companies', uniqueCompanies, '+25 new');
        this.updateKPICard('placement-rate', placementRate, '+3.2%');
        
        // Update additional metrics
        document.getElementById('avg-package').textContent = `₹${avgPackage} LPA`;
        document.getElementById('dream-jobs').textContent = '85%';
    }

    updateKPICard(id, value, trend) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
            // Animate counter
            this.animateCounter(element, 0, value, 2000);
        }
    }

    animateCounter(element, start, end, duration) {
        const startTime = performance.now();
        const change = end - start;
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (change * easeOut);
            
            element.textContent = Math.floor(current);
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = end;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }

    // Event listeners
    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filterType = e.target.dataset.filter;
                this.applyFilter(filterType);
                
                // Update active state
                e.target.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
        
        // Export functionality
        const exportBtn = document.querySelector('.export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportData());
        }
        
        // Search functionality
        const searchBox = document.getElementById('searchBox');
        if (searchBox) {
            searchBox.addEventListener('input', (e) => this.searchData(e.target.value));
        }
    }

    applyFilter(filterType) {
        // Update charts based on filter
        // This would filter the data and update all charts
        console.log('Applying filter:', filterType);
        // Implementation would go here
    }

    searchData(searchTerm) {
        const tableBody = document.getElementById('tableBody');
        if (!tableBody) return;
        
        const rows = tableBody.querySelectorAll('tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
        });
    }

    exportData() {
        let csv = 'Student Name,Branch,Company,Package,Role,Year,Sector\n';
        
        this.data.placements.forEach(record => {
            csv += `${record.name},${record.branch},${record.company},₹${record.package} LPA,${record.role},${record.year},${record.sector}\n`;
        });
        
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `placement_analytics_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    // Scroll animations
    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger chart animations
                    if (entry.target.querySelector('canvas')) {
                        const chartId = entry.target.querySelector('canvas').id;
                        if (this.charts[chartId.replace('Chart', '')]) {
                            this.charts[chartId.replace('Chart', '')].update('active');
                        }
                    }
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    // Utility methods
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        }).format(amount);
    }

    formatPercentage(value) {
        return `${value.toFixed(1)}%`;
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize analytics when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.placementAnalytics = new PlacementAnalytics();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PlacementAnalytics;
}