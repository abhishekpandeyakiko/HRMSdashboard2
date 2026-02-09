export default function renderProfile(store) {
    const u = store.currentUser;
    return `
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="custom-card p-5 text-center mb-4">
                    <div class="d-flex flex-column align-items-center">
                        <div class="profile-pic-lg mb-3">
                            ${u.name.charAt(0)}
                        </div>
                        <h2 class="fw-bold text-dark mb-1">${u.name}</h2>
                        <p class="text-primary mb-2">${u.role}</p>
                        <span class="badge bg-light text-dark border mb-4">${u.dept}</span>
                        
                        <div class="d-flex gap-2">
                            <button class="btn btn-outline-secondary px-4">Message</button>
                            <button class="btn btn-primary px-4">Edit Profile</button>
                        </div>
                    </div>
                </div>

                <div class="custom-card p-4">
                    <h5 class="mb-4 text-dark border-bottom pb-2">Personal Information</h5>
                    <div class="row g-4">
                        <div class="col-md-6">
                            <label class="small text-secondary d-block mb-1">Email Address</label>
                            <p class="text-dark fw-medium mb-0">${u.email}</p>
                        </div>
                        <div class="col-md-6">
                            <label class="small text-secondary d-block mb-1">Phone Number</label>
                            <p class="text-dark fw-medium mb-0">${u.phone}</p>
                        </div>
                        <div class="col-md-6">
                            <label class="small text-secondary d-block mb-1">Location</label>
                            <p class="text-dark fw-medium mb-0">${u.location}</p>
                        </div>
                        <div class="col-md-6">
                            <label class="small text-secondary d-block mb-1">Employee Status</label>
                            <p class="text-success fw-bold mb-0">Active</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
