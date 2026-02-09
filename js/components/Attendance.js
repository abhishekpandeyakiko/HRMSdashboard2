export default function renderAttendance(store) {
    return `
        <div class="row">
            <div class="col-12">
                <div class="custom-card p-4">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h5 class="mb-0">Attendance Records</h5>
                        <div class="d-flex gap-2">
                            <input type="date" class="form-control form-control-sm">
                            <button class="btn btn-sm btn-primary">
                                <i class="fas fa-download me-2"></i>Export
                            </button>
                        </div>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-custom mb-0">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Date</th>
                                    <th>Check In</th>
                                    <th>Check Out</th>
                                    <th>Status</th>
                                    <th>Work Hours</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="table-row-hover">
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <div class="profile-pic-sm me-2 text-white" style="background: #10b981;">JD</div>
                                            <span class="text-dark fw-medium">John Doe</span>
                                        </div>
                                    </td>
                                    <td>2023-10-25</td>
                                    <td>09:00 AM</td>
                                    <td>06:00 PM</td>
                                    <td><span class="badge-soft-success">Present</span></td>
                                    <td>9h 0m</td>
                                </tr>
                                <tr class="table-row-hover">
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <div class="profile-pic-sm me-2 text-white" style="background: #ef4444;">JS</div>
                                            <span class="text-dark fw-medium">Jane Smith</span>
                                        </div>
                                    </td>
                                    <td>2023-10-25</td>
                                    <td>09:15 AM</td>
                                    <td>06:10 PM</td>
                                    <td><span class="badge-soft-warning">Late</span></td>
                                    <td>8h 55m</td>
                                </tr>
                                <tr class="table-row-hover">
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <div class="profile-pic-sm me-2 text-white" style="background: #f59e0b;">MJ</div>
                                            <span class="text-dark fw-medium">Mike Johnson</span>
                                        </div>
                                    </td>
                                    <td>2023-10-25</td>
                                    <td>-</td>
                                    <td>-</td>
                                    <td><span class="badge-soft-danger">Absent</span></td>
                                    <td>-</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}
