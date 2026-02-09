export default function renderSettings(store) {
    return `
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="custom-card p-4">
                    <h5 class="mb-4 border-bottom pb-2">Account Settings</h5>
                    <form>
                        <div class="mb-3">
                            <label class="form-label text-secondary small">Notification Email</label>
                            <input type="email" class="form-control" value="${store.currentUser.email}">
                        </div>
                        <div class="mb-3">
                            <label class="form-label text-secondary small">Language</label>
                            <select class="form-select">
                                <option>English (US)</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                        </div>
                        <div class="form-check form-switch mb-3">
                            <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked" checked>
                            <label class="form-check-label text-dark" for="flexSwitchCheckChecked">Email Notifications</label>
                        </div>
                        <div class="form-check form-switch mb-4">
                            <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked2">
                            <label class="form-check-label text-dark" for="flexSwitchCheckChecked2">Two-Factor Authentication</label>
                        </div>
                        <button type="button" class="btn btn-primary">Save Changes</button>
                    </form>
                </div>
                 <div class="custom-card p-4 mt-4">
                    <h5 class="mb-4 border-bottom pb-2 text-danger">Danger Zone</h5>
                    <p class="text-secondary small">Irreversible actions regarding your account.</p>
                    <button class="btn btn-outline-danger">Deactivate Account</button>
                </div>
            </div>
        </div>
    `;
}
