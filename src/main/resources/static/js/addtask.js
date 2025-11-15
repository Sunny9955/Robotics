// Add Task Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addTaskForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Check if user is admin
    function checkAdminAccess() {
        const userRole = localStorage.getItem('userRole');
        
        if (!userRole || userRole.toLowerCase() !== 'admin') {
            alert('Access denied. Admin privileges required to add tasks.');
            window.location.href = '/tasks';
            return false;
        }
        
        return true;
    }
    
    // Check admin access on page load
    if (!checkAdminAccess()) {
        return;
    }
    
    // Cancel button
    cancelBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
            window.location.href = '/tasks';
        }
    });
	// Replace the form submission part:
	form.addEventListener('submit', function(e) {
	    e.preventDefault();
	    
	    if (!validateForm()) {
	        return false;
	    }

	    // Show loading state
	    const submitText = submitBtn.querySelector('span');
	    const spinner = submitBtn.querySelector('.loading-spinner');
	    
	    submitText.textContent = 'Adding Task...';
	    spinner.style.display = 'inline-block';
	    submitBtn.disabled = true;

	    // Create URLSearchParams instead of JSON
	    const formData = new URLSearchParams();
	    formData.append('email', localStorage.getItem('userEmail'));
	    formData.append('title', document.getElementById('taskTitle').value.trim());
	    formData.append('description', document.getElementById('taskDescription').value.trim());
	    formData.append('difficulty', document.getElementById('taskDifficulty').value);
	    formData.append('category', document.getElementById('taskCategory').value);
	    formData.append('duration', document.getElementById('taskDuration').value);
	    formData.append('points', document.getElementById('taskPoints').value);
	    formData.append('instructions', document.getElementById('taskInstructions').value.trim());
	    formData.append('requirements', document.getElementById('taskRequirements').value.trim());

	    // Send data as form data
	    fetch('/api/tasks/add', {
	        method: 'POST',
	        headers: {
	            'Content-Type': 'application/x-www-form-urlencoded',
	        },
	        body: formData
	    })
	    .then(response => {
	        if (!response.ok) {
	            throw new Error('Network response was not ok');
	        }
	        return response.text(); // Change to text() since your backend returns String
	    })
	    .then(data => {
	        alert('Task added successfully!');
	        window.location.href = '/tasks';
	    })
	    .catch(error => {
	        console.error('Error:', error);
	        alert('Error adding task. Please try again.');
	        
	        // Reset button state
	        submitText.textContent = 'Add Task';
	        spinner.style.display = 'none';
	        submitBtn.disabled = false;
	    });
	});
    
    // Form validation
    function validateForm() {
        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const difficulty = document.getElementById('taskDifficulty').value;
        const category = document.getElementById('taskCategory').value;
        const instructions = document.getElementById('taskInstructions').value.trim();
        
        if (!title) {
            alert('Please enter task title.');
            document.getElementById('taskTitle').focus();
            return false;
        }
        
        if (!description) {
            alert('Please enter task description.');
            document.getElementById('taskDescription').focus();
            return false;
        }
        
        if (!difficulty) {
            alert('Please select difficulty level.');
            document.getElementById('taskDifficulty').focus();
            return false;
        }
        
        if (!category) {
            alert('Please select task category.');
            document.getElementById('taskCategory').focus();
            return false;
        }
        
        if (!instructions) {
            alert('Please provide step-by-step instructions.');
            document.getElementById('taskInstructions').focus();
            return false;
        }
        
        return true;
    }
    
    // Update login button based on authentication status
    function updateLoginUI() {
        const loginBtn = document.querySelector('.login-btn');
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        
        if (token || userEmail) {
            loginBtn.textContent = 'Logout';
            loginBtn.href = '#';
            loginBtn.onclick = function(e) {
                e.preventDefault();
                localStorage.clear();
                window.location.href = '/tasks';
            };
        }
    }
    
    updateLoginUI();
});