// Complete Authentication & Profile Management JavaScript
class AuthManager {
    constructor() {
        this.currentRole = 'USER';
        this.userData = null;
        this.initializeEventListeners();
        this.checkExistingAuth();
        this.updateNavigation();
    }

    initializeEventListeners() {
        // Role selection
        const roleOptions = document.querySelectorAll('.role-option');
        if (roleOptions.length > 0) {
            roleOptions.forEach(option => {
                option.addEventListener('click', () => {
                    this.selectRole(option);
                });
            });
            
            // Initialize first role as selected by default
            if (roleOptions.length > 0 && !document.querySelector('.role-option.selected')) {
                roleOptions[0].classList.add('selected');
                const firstRoleInput = roleOptions[0].querySelector('input');
                if (firstRoleInput) {
                    this.currentRole = firstRoleInput.value;
                    firstRoleInput.checked = true;
                }
            }
        }

        // Password confirmation check
        const confirmPasswordInput = document.getElementById('confirmPassword');
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', () => {
                this.checkPasswordMatch();
            });
        }

        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.addEventListener('input', () => {
                this.checkPasswordMatch();
            });
        }

        // Form submissions
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup();
            });
        }

        // Profile edit functionality
        const editProfileBtn = document.getElementById('editProfileBtn');
        if (editProfileBtn) {
            editProfileBtn.addEventListener('click', () => {
                this.toggleEditMode();
            });
        }

        const saveProfileBtn = document.getElementById('saveProfileBtn');
        if (saveProfileBtn) {
            saveProfileBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveProfile();
            });
        }

        const cancelEditBtn = document.getElementById('cancelEditBtn');
        if (cancelEditBtn) {
            cancelEditBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.cancelEdit();
            });
        }

        // Logout functionality
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Profile button events
        this.attachProfileButtonEvents();
    }

    attachProfileButtonEvents() {
        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.goToProfile();
            });
        }
    }

    updateNavigation() {
        const token = localStorage.getItem('token');
        const navbar = document.querySelector('.navbar');
        
        if (token && navbar) {
            let profileBtn = document.getElementById('profileBtn');
            
            if (!profileBtn) {
                // Create profile button if it doesn't exist
                profileBtn = document.createElement('a');
                profileBtn.id = 'profileBtn';
                profileBtn.className = 'profile-btn';
                profileBtn.href = '#';
                profileBtn.style.marginLeft = '15px';
                
                // Insert profile button before hamburger menu
                const hamburger = document.querySelector('.hamburger');
                if (hamburger) {
                    navbar.insertBefore(profileBtn, hamburger);
                } else {
                    // If no hamburger, add at the end
                    const navLinks = document.querySelector('.nav-links');
                    navbar.insertBefore(profileBtn, navLinks.nextSibling);
                }
                
                // Attach event listener
                profileBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.goToProfile();
                });
            }
            
            // Update profile button text with user name
            if (this.userData) {
                const firstName = this.userData.firstName || 'User';
                profileBtn.innerHTML = `<i class="fas fa-user"></i> ${firstName}`;
            } else {
                // If user data not loaded yet, show default
                profileBtn.innerHTML = '<i class="fas fa-user"></i> Profile';
                
                // Try to load user data to update the button
                this.loadUserProfileForButton();
            }
            
        } else if (!token) {
            // Remove profile button if exists and user is logged out
            const profileBtn = document.getElementById('profileBtn');
            if (profileBtn) {
                profileBtn.remove();
            }
        }
    }

    async loadUserProfileForButton() {
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('userEmail') || localStorage.getItem('username');
        
        if (!token || !email) return;

        try {
            const response = await fetch(`/getProfile?email=${encodeURIComponent(email)}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const userData = await response.json();
                this.userData = userData;
                
                // Update profile button with user's first name
                const profileBtn = document.getElementById('profileBtn');
                if (profileBtn && userData.firstName) {
                    profileBtn.innerHTML = `<i class="fas fa-user"></i> ${userData.firstName}`;
                }
            }
        } catch (error) {
            console.error('Error loading user data for button:', error);
        }
    }

    goToProfile() {
        const token = localStorage.getItem('token');
        if (token) {
            window.location.href = '/profile';
        } else {
            window.location.href = '/login';
        }
    }

    checkExistingAuth() {
        const token = localStorage.getItem('token');
        const currentPath = window.location.pathname;
        
        if (token && (currentPath === '/login' || currentPath === '/signup' || currentPath === '/')) {
            // User already logged in, redirect to profile
            window.location.href = '/profile';
        } else if (token && currentPath === '/profile') {
            // Load profile data
            this.loadUserProfile();
        }
    }

    selectRole(selectedOption) {
        const roleOptions = document.querySelectorAll('.role-option');
        roleOptions.forEach(option => {
            option.classList.remove('selected');
        });
        selectedOption.classList.add('selected');
        
        const roleInput = selectedOption.querySelector('input');
        if (roleInput) {
            roleInput.checked = true;
            this.currentRole = roleInput.value;
            console.log('Selected role:', this.currentRole); // Debug log
        }
    }

    checkPasswordMatch() {
        const password = document.getElementById('password')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;
        const matchElement = document.getElementById('passwordMatch');
        
        if (!matchElement) return;

        if (confirmPassword === '') {
            matchElement.textContent = '';
            matchElement.className = 'password-match';
            return;
        }

        if (password === confirmPassword) {
            matchElement.textContent = '✓ Passwords match';
            matchElement.className = 'password-match valid';
        } else {
            matchElement.textContent = '✗ Passwords do not match';
            matchElement.className = 'password-match invalid';
        }
    }

    async handleLogin() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Get selected role from radio buttons
        const selectedRoleRadio = document.querySelector('input[name="role"]:checked');
        if (!selectedRoleRadio) {
            this.showMessage('Please select a role!', 'error');
            return;
        }
        const selectedRole = selectedRoleRadio.value.toLowerCase();

        // Basic validation
        if (!email || !password) {
            this.showMessage('Please fill in all fields!', 'error');
            return;
        }

        this.showLoading(true, 'Signing in...');

        try {
            const response = await fetch('/public/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                    role: selectedRole.toUpperCase()
                })
            });

            if (response.ok) {
                const data = await response.json();
                this.showMessage('Login successful! Loading your profile...', 'success');
                
                // Store authentication data
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', email);
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userRole', selectedRole);
                
                // Load user profile data first
                await this.loadUserProfileForButton();
                
                // Update navigation - add profile button with user name
                this.updateNavigation();
                
                setTimeout(() => {
                    window.location.href = '/profile';
                }, 1000);
                
            } else {
                const error = await response.text();
                this.showMessage(error || 'Login failed! Please check your credentials.', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showMessage('Network error. Please check your connection and try again.', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async handleSignup() {
        const email = document.getElementById('email').value;
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const profession = document.getElementById('profession').value;

        // Client-side validation
        if (!firstName || !lastName || !email || !password || !confirmPassword || !profession) {
            this.showMessage('Please fill in all required fields!', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showMessage('Passwords do not match!', 'error');
            return;
        }

        if (password.length < 6) {
            this.showMessage('Password must be at least 6 characters long!', 'error');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showMessage('Please enter a valid email address!', 'error');
            return;
        }

        // Get selected role properly with validation
        const selectedRoleRadio = document.querySelector('input[name="role"]:checked');
        if (!selectedRoleRadio) {
            this.showMessage('Please select a role!', 'error');
            return;
        }
        
        const selectedRole = selectedRoleRadio.value.toLowerCase();
        console.log('Final selected role for signup:', selectedRole); // Debug log

        this.showLoading(true, 'Creating your account...');

        try {
            const params = new URLSearchParams({
                email: email,
                firstName: firstName,
                lastName: lastName,
                password: password,
                confirmPassword: confirmPassword,
                profession: profession
            });
            
            let response;
            let endpoint = '';
            
            if (selectedRole === 'user') {
                endpoint = '/RoboticsDoubt/User/sighup';
            } else if (selectedRole === 'admin') {
                endpoint = '/RoboticsDoubt/admin/sighup';
            } else {
                throw new Error('Invalid role selected');
            }

            console.log('Making request to:', endpoint); // Debug log
            
            response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: params
            });

            const result = await response.text();
            console.log('Signup response:', result); // Debug log
            
            if (result === 'signup successful' || result.includes('success')) {
                this.showMessage('Account created successfully! Redirecting to login...', 'success');
                
                // Store basic user info
                localStorage.setItem('userEmail', email);
                
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                this.showMessage(result || 'Signup failed. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Signup error:', error);
            this.showMessage('Network error. Please try again.', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async loadUserProfile() {
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('userEmail') || localStorage.getItem('username');
        
        if (!token || !email) {
            console.log('No authentication data found');
            return;
        }

        try {
            // Show loading state on profile page
            if (window.location.pathname === '/profile') {
                this.showLoading(true, 'Loading your profile...');
            }

            const response = await fetch(`/getProfile?email=${encodeURIComponent(email)}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const userData = await response.json();
                this.userData = userData;
                
                // Update profile button with user's first name
                const profileBtn = document.getElementById('profileBtn');
                if (profileBtn && userData.firstName) {
                    profileBtn.innerHTML = `<i class="fas fa-user"></i> ${userData.firstName}`;
                }
                
                // Update profile page if we're on the profile page
                if (window.location.pathname === '/profile') {
                    this.populateProfileData(userData);
                    this.initializeProgressBars();
                }
                
                console.log('Profile data loaded:', userData);
            } else {
                throw new Error('Failed to fetch profile data');
            }
        } catch (error) {
            console.error('Error loading profile:', error);
            
            // Fallback to stored data or show error
            if (window.location.pathname === '/profile') {
                this.showMessage('Failed to load profile data. Showing available information.', 'error');
                this.loadFallbackData();
            }
        } finally {
            this.showLoading(false);
        }
    }

    populateProfileData(userData) {
        if (!userData) return;

        // Update sidebar
        const avatarElement = document.getElementById('userAvatar');
        const nameElement = document.getElementById('userName');
        const emailElement = document.getElementById('userEmail');
        const roleElement = document.getElementById('userRole');
        
        if (avatarElement) {
            avatarElement.textContent = this.getInitials(userData.firstName, userData.lastName);
        }
        if (nameElement) {
            nameElement.textContent = `${userData.firstName} ${userData.lastName}`;
        }
        if (emailElement) {
            emailElement.textContent = userData.email;
        }
        if (roleElement) {
            roleElement.textContent = this.getRoleDisplay(userData.profession);
        }
        
        // Update stats
        const completedProjectsElement = document.getElementById('completedProjects');
        const enrolledCoursesElement = document.getElementById('enrolledCourses');
        const userLevelElement = document.getElementById('userLevel');
        
        if (completedProjectsElement) {
            completedProjectsElement.textContent = userData.completedProjects || 0;
        }
        if (enrolledCoursesElement) {
            enrolledCoursesElement.textContent = userData.enrolledCourses || 0;
        }
        if (userLevelElement) {
            userLevelElement.textContent = this.calculateLevel(userData.completedProjects || 0);
        }

        // Update personal info display
        this.updateDisplayInfo(userData);

        // Fill edit form
        this.fillEditForm(userData);
    }

    updateDisplayInfo(userData) {
        const elements = {
            'displayFirstName': userData.firstName,
            'displayLastName': userData.lastName,
            'displayEmail': userData.email,
            'displayProfession': this.getProfessionDisplay(userData.profession),
            'displayJoinDate': this.formatDate(userData.createdAt),
            'displayLevel': this.calculateLevel(userData.completedProjects || 0)
        };

        for (const [id, value] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        }
    }

    fillEditForm(userData) {
        const elements = {
            'editFirstName': userData.firstName,
            'editLastName': userData.lastName,
            'editEmail': userData.email,
            'editProfession': userData.profession
        };

        for (const [id, value] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element) {
                element.value = value;
            }
        }
    }

    loadFallbackData() {
        // Fallback data if API fails
        const fallbackData = {
            firstName: 'User',
            lastName: 'Demo',
            email: localStorage.getItem('userEmail') || 'user@example.com',
            profession: 'STUDENT',
            createdAt: new Date().toISOString(),
            completedProjects: 0,
            enrolledCourses: 0
        };
        
        this.populateProfileData(fallbackData);
    }

    initializeProgressBars() {
        setTimeout(() => {
            const progressBars = document.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
        }, 500);
    }

    toggleEditMode() {
        const displayInfo = document.getElementById('displayInfo');
        const editForm = document.getElementById('editForm');
        const editBtn = document.getElementById('editProfileBtn');

        if (displayInfo && editForm && editBtn) {
            const isEditing = displayInfo.style.display === 'none';
            
            if (isEditing) {
                // Cancel editing
                displayInfo.style.display = 'block';
                editForm.style.display = 'none';
                editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Profile';
                editBtn.classList.remove('cancel-btn');
            } else {
                // Start editing
                displayInfo.style.display = 'none';
                editForm.style.display = 'block';
                editBtn.innerHTML = '<i class="fas fa-times"></i> Cancel Editing';
                editBtn.classList.add('cancel-btn');
            }
        }
    }

    async saveProfile() {
        const formData = {
            firstName: document.getElementById('editFirstName').value,
            lastName: document.getElementById('editLastName').value,
            email: document.getElementById('editEmail').value,
            profession: document.getElementById('editProfession').value
        };

        // Basic validation
        if (!formData.firstName || !formData.lastName || !formData.email) {
            this.showMessage('Please fill in all required fields!', 'error');
            return;
        }

        if (!this.validateEmail(formData.email)) {
            this.showMessage('Please enter a valid email address!', 'error');
            return;
        }

        this.showLoading(true, 'Updating profile...');

        try {
            // Simulate API call - replace with your actual update endpoint
            const response = await this.updateProfileAPI(formData);
            
            if (response.success) {
                // Update local data
                this.userData = { ...this.userData, ...formData };
                this.populateProfileData(this.userData);
                this.toggleEditMode();
                this.showMessage('Profile updated successfully!', 'success');
                
                // Update profile button with new first name
                const profileBtn = document.getElementById('profileBtn');
                if (profileBtn && formData.firstName) {
                    profileBtn.innerHTML = `<i class="fas fa-user"></i> ${formData.firstName}`;
                }
                
                // Update localStorage if email changed
                if (formData.email !== this.userData.email) {
                    localStorage.setItem('userEmail', formData.email);
                }
            } else {
                this.showMessage('Failed to update profile. Please try again.', 'error');
            }
        } catch (error) {
            this.showMessage('Network error. Please try again.', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async updateProfileAPI(formData) {
        // Simulate API call - replace with your actual update endpoint
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ 
                    success: true, 
                    message: 'Profile updated successfully',
                    data: formData 
                });
            }, 1500);
        });
    }

    cancelEdit() {
        // Reset form to original data
        if (this.userData) {
            this.fillEditForm(this.userData);
        }
        this.toggleEditMode();
    }

    handleLogout() {
        // Clear all stored data
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userRole');
        this.userData = null;
        
        // Update navigation - remove profile button
        this.updateNavigation();
        
        // Redirect to login
        window.location.href = '/login';
    }

    // Utility functions
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    getInitials(firstName, lastName) {
        return (firstName?.charAt(0) || 'U') + (lastName?.charAt(0) || 'S');
    }

    getRoleDisplay(role) {
        const roles = {
            'STUDENT': 'Student',
            'ENGINEER': 'Engineer', 
            'RESEARCHER': 'Researcher',
            'HOBBYIST': 'Hobbyist',
            'EDUCATOR': 'Educator',
            'OTHER': 'Member'
        };
        return roles[role] || 'Member';
    }

    getProfessionDisplay(profession) {
        const professions = {
            'STUDENT': 'Student',
            'ENGINEER': 'Robotics Engineer',
            'RESEARCHER': 'Researcher',
            'HOBBYIST': 'Robotics Hobbyist',
            'EDUCATOR': 'Educator',
            'OTHER': 'Tech Enthusiast'
        };
        return professions[profession] || 'Tech Enthusiast';
    }

    calculateLevel(completedProjects) {
        if (completedProjects >= 10) return 'Advanced';
        if (completedProjects >= 5) return 'Intermediate';
        return 'Beginner';
    }

    formatDate(dateString) {
        if (!dateString) return 'Recently joined';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            return 'Recently joined';
        }
    }

    showLoading(show, message = 'Loading...') {
        let loadingElement = document.getElementById('authLoading');
        
        if (show && !loadingElement) {
            loadingElement = document.createElement('div');
            loadingElement.id = 'authLoading';
            loadingElement.innerHTML = `
                <div style="
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.7);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 9999;
                    color: white;
                ">
                    <div style="
                        background: white;
                        padding: 30px;
                        border-radius: 10px;
                        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                        text-align: center;
                        color: #333;
                    ">
                        <i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: var(--secondary); margin-bottom: 15px;"></i>
                        <div style="font-weight: 600;">${message}</div>
                    </div>
                </div>
            `;
            document.body.appendChild(loadingElement);
        } else if (!show && loadingElement) {
            loadingElement.remove();
        }
    }

    showMessage(message, type) {
        let messageElement = document.getElementById('authMessage');
        
        if (!messageElement) {
            messageElement = document.createElement('div');
            messageElement.id = 'authMessage';
            messageElement.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 600;
                z-index: 10000;
                transition: all 0.3s ease;
                max-width: 300px;
            `;
            document.body.appendChild(messageElement);
        }

        messageElement.textContent = message;
        messageElement.style.backgroundColor = type === 'success' ? '#28a745' : '#dc3545';
        messageElement.style.display = 'block';

        setTimeout(() => {
            messageElement.style.display = 'none';
        }, type === 'success' ? 4000 : 6000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new AuthManager();
});