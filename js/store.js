export const store = {
    role: 'HR', // 'HR' or 'USER'
    activeTab: 'dashboard',
    employees: [
        { id: 1, name: 'Alice Johnson', role: 'Frontend Dev', dept: 'Engineering', status: 'Active', joinDate: '2023-01-15' },
        { id: 2, name: 'Bob Smith', role: 'Product Manager', dept: 'Product', status: 'On Leave', joinDate: '2022-11-01' },
        { id: 3, name: 'Charlie Brown', role: 'UX Designer', dept: 'Design', status: 'Active', joinDate: '2023-03-10' },
        { id: 4, name: 'Diana Prince', role: 'HR Specialist', dept: 'HR', status: 'Active', joinDate: '2021-06-20' },
        { id: 5, name: 'Evan Wright', role: 'Backend Dev', dept: 'Engineering', status: 'Active', joinDate: '2023-07-01' },
    ],
    currentUser: {
        name: 'Alex Admin',
        role: 'Senior HR Manager',
        dept: 'Human Resources',
        email: 'alex.admin@company.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, USA'
    },
    leaves: [
        { id: 101, employee: 'Bob Smith', type: 'Sick Leave', startDate: '2026-02-01', endDate: '2026-02-05', status: 'Approved' },
        { id: 102, employee: 'Alice Johnson', type: 'Vacation', startDate: '2026-03-10', endDate: '2026-03-20', status: 'Pending' },
    ],
    projects: [
        { id: 201, name: 'SJVN', dept: 'Engineering', dl: '2026-04-01', status: 'In Progress', progress: 65 },
        { id: 202, name: 'CBC', dept: 'Operations', dl: '2026-05-15', status: 'Planning', progress: 15 },
        { id: 203, name: 'Narcotics Control Bureau', dept: 'Government', dl: '2026-03-31', status: 'Completed', progress: 100 },
    ],

    // Actions
    setRole(newRole) {
        this.role = newRole;
        if (newRole === 'HR') {
            this.currentUser = {
                name: 'Alex Admin',
                role: 'Senior HR Manager',
                dept: 'Human Resources',
                email: 'alex.admin@company.com',
                phone: '+1 (555) 123-4567',
                location: 'New York, USA'
            };
        } else {
            this.currentUser = {
                name: 'John Developer',
                role: 'Software Engineer',
                dept: 'Engineering',
                email: 'john.dev@company.com',
                phone: '+1 (555) 987-6543',
                location: 'San Francisco, USA'
            };
        }
    },

    addEmployee(emp) {
        this.employees.unshift(emp);
    },

    deleteEmployee(id) {
        this.employees = this.employees.filter(e => e.id !== id);
    }
};
