export default function renderEmployees(store) {
    const formHtml = store.role === 'HR' ? `
        <div class="col-lg-4 mb-4">
            <div class="custom-card p-4">
                <h5 class="mb-3">Add New Employee</h5>
                <form id="addEmployeeForm">
                    <div class="mb-3">
                        <label class="form-label small text-secondary">Full Name</label>
                        <input type="text" class="form-control" name="name" required placeholder="e.g. John Doe">
                    </div>
                    <div class="mb-3">
                        <label class="form-label small text-secondary">Role</label>
                        <input type="text" class="form-control" name="role" required placeholder="e.g. Developer">
                    </div>
                    <div class="mb-3">
                        <label class="form-label small text-secondary">Department</label>
                        <select class="form-select" name="dept">
                            <option>Engineering</option>
                            <option>Design</option>
                            <option>HR</option>
                            <option>Marketing</option>
                            <option>Sales</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary w-100">
                        <i class="fas fa-plus me-2"></i>Add Employee
                    </button>
                </form>
            </div>
        </div>
    ` : '';

    const listClass = store.role === 'HR' ? 'col-lg-8' : 'col-12';

    const rows = store.employees.map(emp => `
        <tr class="table-row-hover">
            <td>
                <div class="d-flex align-items-center">
                    <div class="profile-pic-sm me-2 text-white">${emp.name.charAt(0)}</div>
                    <span class="text-dark fw-medium">${emp.name}</span>
                </div>
            </td>
            <td><span class="badge bg-light text-dark border">${emp.role}</span></td>
            <td>${emp.dept}</td>
            <td>${emp.joinDate}</td>
            <td>
                <span class="badge-soft-${emp.status === 'Active' ? 'success' : 'warning'}">
                    ${emp.status}
                </span>
            </td>
            ${store.role === 'HR' ? `
            <td class="text-end">
                <button class="btn btn-sm text-secondary"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm text-danger" onclick="window.handleDeleteEmployee(${emp.id})"><i class="fas fa-trash"></i></button>
            </td>` : ''}
        </tr>
    `).join('');

    return `
        <div class="row">
            ${formHtml}
            <div class="${listClass}">
                <div class="custom-card p-4">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h5 class="mb-0">Employee Directory</h5>
                        <button class="btn btn-sm btn-outline-secondary"><i class="fas fa-filter me-2"></i>Filter</button>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-custom mb-0">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Role</th>
                                    <th>Department</th>
                                    <th>Joined</th>
                                    <th>Status</th>
                                    ${store.role === 'HR' ? '<th class="text-end">Actions</th>' : ''}
                                </tr>
                            </thead>
                            <tbody>
                                ${rows}
                            </tbody>
                        </table>
                    </div>
                    ${store.employees.length === 0 ? '<p class="text-center text-muted mt-3">No employees found.</p>' : ''}
                </div>
            </div>
        </div>
    `;
}
