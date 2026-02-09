export default function renderDashboard(store) {
    return `
        <div class="row g-4 mb-4">
            <div class="col-md-3">
                <div class="custom-card p-3 d-flex align-items-center justify-content-between">
                    <div>
                        <p class="mb-0 text-secondary small">Total Staff</p>
                        <h3 class="fw-bold mb-0">${store.employees.length}</h3>
                    </div>
                    <div class="card-icon-bg bg-primary bg-opacity-10 text-primary">
                        <i class="fas fa-users"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="custom-card p-3 d-flex align-items-center justify-content-between">
                    <div>
                        <p class="mb-0 text-secondary small">Present Today</p>
                        <h3 class="fw-bold mb-0">${Math.floor(store.employees.length * 0.8)}</h3>
                    </div>
                    <div class="card-icon-bg bg-success bg-opacity-10 text-success">
                        <i class="fas fa-user-check"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="custom-card p-3 d-flex align-items-center justify-content-between">
                    <div>
                        <p class="mb-0 text-secondary small">Pending Leaves</p>
                        <h3 class="fw-bold mb-0">${store.leaves.filter(l => l.status === 'Pending').length}</h3>
                    </div>
                    <div class="card-icon-bg bg-warning bg-opacity-10 text-warning">
                        <i class="fas fa-clock"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="custom-card p-3 d-flex align-items-center justify-content-between">
                    <div>
                        <p class="mb-0 text-secondary small">Active Projects</p>
                        <h3 class="fw-bold mb-0">${store.projects.filter(p => p.status === 'In Progress').length}</h3>
                    </div>
                    <div class="card-icon-bg bg-info bg-opacity-10 text-info">
                        <i class="fas fa-tasks"></i>
                    </div>
                </div>
            </div>
        </div>

        <div class="row g-4">
            <div class="col-lg-8">
                <div class="custom-card p-4 h-100">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h5 class="mb-0">Employee Attendance & Hiring</h5>
                        <select class="form-select w-auto form-select-sm">
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <!-- Canvas for Chart.js -->
                    <div style="height: 300px; width: 100%;">
                        <canvas id="attendanceChart"></canvas>
                    </div>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="custom-card p-4 h-100">
                    <h5 class="mb-4">Recent Activity</h5>
                    <div class="d-flex flex-column gap-3">
                        <div class="d-flex align-items-center gap-3">
                            <div class="bg-primary rounded-circle p-1" style="width:10px; height:10px;"></div>
                            <div>
                                <p class="mb-0 small fw-bold">New Policy Published</p>
                                <small class="text-secondary" style="font-size:0.7rem">2 hours ago</small>
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-3">
                            <div class="bg-success rounded-circle p-1" style="width:10px; height:10px;"></div>
                            <div>
                                <p class="mb-0 small fw-bold">Sarah updated profile</p>
                                <small class="text-secondary" style="font-size:0.7rem">5 hours ago</small>
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-3">
                            <div class="bg-warning rounded-circle p-1" style="width:10px; height:10px;"></div>
                            <div>
                                <p class="mb-0 small fw-bold">Meeting with Design Team</p>
                                <small class="text-secondary" style="font-size:0.7rem">Yesterday</small>
                            </div>
                        </div>
                         <div class="d-flex align-items-center gap-3">
                            <div class="bg-info rounded-circle p-1" style="width:10px; height:10px;"></div>
                            <div>
                                <p class="mb-0 small fw-bold">Project "Alpha" deadline approaching</p>
                                <small class="text-secondary" style="font-size:0.7rem">2 days ago</small>
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-outline-secondary w-100 mt-4 btn-sm">View All History</button>
                </div>
            </div>
        </div>
    `;
}

export function initDashboardChart() {
    const ctx = document.getElementById('attendanceChart');
    if (!ctx) return;

    new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'New Hires',
                    data: [2, 1, 3, 2, 4, 3, 5, 2, 3, 4, 1, 2],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Resignations',
                    data: [0, 1, 0, 0, 1, 0, 1, 0, 2, 0, 0, 1],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#94a3b8' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                y: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                }
            }
        }
    });
}
