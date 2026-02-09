export default function renderProjects(store) {
    const projectCards = store.projects.map(p => `
        <div class="col-md-4">
            <div class="custom-card p-4 h-100">
                <div class="d-flex justify-content-between mb-3">
                    <span class="badge bg-secondary">${p.dept}</span>
                    <span class="badge-soft-${p.status === 'Completed' ? 'success' : (p.status === 'In Progress' ? 'info' : 'warning')}">${p.status}</span>
                </div>
                <h5>${p.name}</h5>
                <p class="text-secondary small mb-3">Due: ${p.dl}</p>
                <div class="progress" style="height: 6px; background-color: #e5e7eb;">
                    <div class="progress-bar bg-primary" role="progressbar" style="width: ${p.progress}%"></div>
                </div>
                <div class="d-flex justify-content-end mt-3">
                    <span class="small text-muted">${p.progress}% Complete</span>
                </div>
            </div>
        </div>
    `).join('');

    return `
        <div class="row g-4">
            ${projectCards}
            <div class="col-md-4">
                 <div class="custom-card p-4 h-100 border-dashed d-flex flex-column align-items-center justify-content-center text-center text-muted" style="border-style: dashed !important; cursor: pointer; min-height: 200px;">
                    <i class="fas fa-plus fa-2x mb-2"></i>
                    <p>Create New Project</p>
                </div>
            </div>
        </div>
    `;
}
