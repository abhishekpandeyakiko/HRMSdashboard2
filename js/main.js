import { store } from './store.js';
import renderDashboard, { initDashboardChart } from './components/Dashboard.js';
import renderEmployees from './components/Employees.js';
import renderAttendance from './components/Attendance.js';
import renderLeaves from './components/Leaves.js';
import renderProjects from './components/Projects.js';
import renderProfile from './components/Profile.js';
import renderSettings from './components/Settings.js';



document.addEventListener('DOMContentLoaded', function () {
    // --- DOM Elements ---
    const elMenuToggle = document.getElementById('menu-toggle');
    const elMainContent = document.getElementById('main-content');
    const elPageTitle = document.getElementById('page-title');
    const elHeaderUsername = document.getElementById('header-username');

    // Navigation Links
    const linkDashboard = document.getElementById('nav-dashboard');
    const linkEmployees = document.getElementById('nav-employees');
    const linkAttendance = document.getElementById('nav-attendance');
    const linkLeaves = document.getElementById('nav-leaves');
    const linkProjects = document.getElementById('nav-projects');
    const linkProfile = document.getElementById('nav-profile');
    const linkSettings = document.getElementById('nav-settings');



    // Role Switcher
    const radioHR = document.getElementById('roleHR');
    const radioUser = document.getElementById('roleUser');

    // --- Global Handlers (for click events on rendered HTML) ---
    // Since we re-render HTML strings, we need a way to bind events or use delegation.
    // For simplicity with this architecture, we attach specific globals or use delegation on main container.

    window.handleDeleteEmployee = function (id) {
        if (confirm('Are you sure you want to delete this employee?')) {
            store.deleteEmployee(id);
            renderApp();
        }
    };

    // --- Event Listeners ---

    // Toggle Sidebar
    elMenuToggle.onclick = function () {
        document.getElementById('wrapper').classList.toggle('toggled');
    };

    // Role Switching
    radioHR.addEventListener('change', () => { if (radioHR.checked) handleRoleSwitch('HR'); });
    radioUser.addEventListener('change', () => { if (radioUser.checked) handleRoleSwitch('USER'); });

    function handleRoleSwitch(newRole) {
        store.setRole(newRole);
        elHeaderUsername.textContent = store.currentUser.name;

        // Visual updates
        if (newRole === 'HR') {
            linkEmployees.style.display = 'block';
        } else {
            linkEmployees.style.display = 'none';
        }

        // Redirect if on restricted page
        if (store.activeTab === 'employees' && newRole === 'USER') {
            navigateTo('dashboard');
        } else {
            renderApp();
        }
    }

    // Navigation
    const navMap = {
        'dashboard': linkDashboard,
        'employees': linkEmployees,
        'attendance': linkAttendance,
        'leaves': linkLeaves,
        'projects': linkProjects,
        'profile': linkProfile,
        'settings': linkSettings


    };

    Object.keys(navMap).forEach(key => {
        navMap[key].onclick = (e) => {
            e.preventDefault();
            navigateTo(key);
        };
    });

    function navigateTo(tabId) {
        store.activeTab = tabId;

        // Update Active Class
        Object.values(navMap).forEach(link => link.classList.remove('active'));
        if (navMap[tabId]) navMap[tabId].classList.add('active');

        renderApp();
    }

    function renderApp() {
        const tab = store.activeTab;
        let html = '';

        if (tab === 'dashboard') {
            elPageTitle.textContent = 'Dashboard Overview';
            html = renderDashboard(store);
        } else if (tab === 'employees') {
            elPageTitle.textContent = 'Employee Management';
            html = renderEmployees(store);
        } else if (tab === 'attendance') {
            elPageTitle.textContent = 'Attendance Overview';
            html = renderAttendance(store);
        } else if (tab === 'leaves') {
            elPageTitle.textContent = 'Leave Management';
            html = renderLeaves(store);
        } else if (tab === 'projects') {
            elPageTitle.textContent = 'Team Projects';
            html = renderProjects(store);
        } else if (tab === 'profile') {
            elPageTitle.textContent = 'My Profile';
            html = renderProfile(store);
        } else if (tab === 'settings') {
            elPageTitle.textContent = 'Platform Settings';
            html = renderSettings(store);
        }

        elMainContent.innerHTML = `<div class="animate-in">${html}</div>`;

        // Post-render lifecycle hooks
        if (tab === 'dashboard') {
            initDashboardChart();
        }

        if (tab === 'employees' && store.role === 'HR') {
            const form = document.getElementById('addEmployeeForm');
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    store.addEmployee({
                        id: Date.now(),
                        name: formData.get('name'),
                        role: formData.get('role'),
                        dept: formData.get('dept'),
                        status: 'Active',
                        joinDate: new Date().toISOString().split('T')[0]
                    });
                    renderApp();
                });
            }
        }
    }

    // Initial Load
    renderApp();
});
