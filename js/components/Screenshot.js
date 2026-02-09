export default function renderScreenshot(store) {
    return `
        <div class="custom-card p-4">
            <div class="text-center py-5">
                <i class="fas fa-camera fa-4x text-primary mb-3"></i>
                <h3 class="fw-bold mb-3">Screenshot Tool</h3>
                <p class="text-secondary mb-4">You can capture a screenshot of your dashboard here.</p>
                <button class="btn btn-primary" onclick="alert('Screenshot functionality to be implemented')">
                    <i class="fas fa-camera me-2"></i>Capture Now
                </button>
            </div>
        </div>
    `;
}
