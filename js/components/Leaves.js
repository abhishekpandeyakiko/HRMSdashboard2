export default function renderLeaves(store) {
    // HR sees all leaves, User sees only theirs (mocked: User sees same list for demo mostly, or filtered)
    const visibleLeaves = store.role === 'HR'
        ? store.leaves
        : store.leaves.filter(l => l.employee === store.currentUser.name);

    const rows = visibleLeaves.map(leave => `
        <tr>
            <td>${leave.employee}</td>
            <td>${leave.type}</td>
            <td>${leave.startDate} to ${leave.endDate}</td>
            <td><span class="badge-soft-${leave.status === 'Approved' ? 'success' : (leave.status === 'Pending' ? 'warning' : 'danger')}">${leave.status}</span></td>
            <td>
                ${store.role === 'HR' && leave.status === 'Pending' ? `
                    <button class="btn btn-sm btn-success me-1"><i class="fas fa-check"></i></button>
                    <button class="btn btn-sm btn-danger"><i class="fas fa-times"></i></button>
                ` : '<span class="text-muted">-</span>'}
            </td>
        </tr>
    `).join('');

    return `
        <div class="custom-card p-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h5 class="mb-0">Leave Requests</h5>
                ${store.role !== 'HR' ? '<button class="btn btn-primary btn-sm">Request Leave</button>' : ''}
            </div>
            <div class="table-responsive">
                <table class="table table-custom">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Type</th>
                            <th>Duration</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="5" class="text-center text-muted">No leave records.</td></tr>'}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}
