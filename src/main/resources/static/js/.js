// Authentication JavaScript
class AuthManager {
    constructor() {
        this.currentRole = 'USER';
        this.initializeEventListeners();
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
    }

    selectRole(selectedOption) {
        const roleOptions = document.querySelectorAll('.role-option');
        roleOptions.forEach(option => {
            option.classList.remove('selected');
        });
        selectedOption.classList.add('selected');
        
        const roleInput = selectedOption.querySelector('input');
        this.currentRole = roleInput.value;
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
        const messageElement = document.getElementById('message');

        try {
            const response = await fetch('/public/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                    role: this.currentRole
                })
            });

            if (response.ok) {
                const data = await response.json();
                this.showMessage('Login successful!', 'success');
                
                // Store token and redirect
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', data.username);
                
                // Redirect after successful login
                setTimeout(() => {
                    window.location.href = '/';
                }, 1000);
            } else {
                const error = await response.text();
                this.showMessage(error || 'Login failed!', 'error');
            }
        } catch (error) {
            this.showMessage('Network error. Please try again.', 'error');
        }
    }

    async handleSignup() {
        const email = document.getElementById('email').value;
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const profession = document.getElementById('profession').value;
        const messageElement = document.getElementById('message');

        // Client-side validation
        if (password !== confirmPassword) {
            this.showMessage('Passwords do not match!', 'error');
            return;
        }

        if (password.length < 6) {
            this.showMessage('Password must be at least 6 characters long!', 'error');
            return;
        }

        try {
            const params = new URLSearchParams({
                email: email,
                firstName: firstName,
                lastName: lastName,
                password: password,
                confirmPassword: confirmPassword,
                profession: profession
            });

            const response = await fetch('/RoboticsDoubt/User/sighup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: params
            });

            const result = await response.text();
            
            if (result === 'signup successful') {
                this.showMessage('Signup successful! Redirecting to login...', 'success');
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                this.showMessage(result, 'error');
            }
        } catch (error) {
            this.showMessage('Network error. Please try again.', 'error');
        }
    }

    showMessage(message, type) {
        const messageElement = document.getElementById('message');
        if (messageElement) {
            messageElement.textContent = message;
            messageElement.className = `message ${type}`;
            messageElement.style.display = 'block';
            
            // Auto-hide success messages
            if (type === 'success') {
                setTimeout(() => {
                    messageElement.style.display = 'none';
                }, 5000);
            }
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new AuthManager();
});