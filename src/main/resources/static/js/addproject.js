// Add Project Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addProjectForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const submitBtn = document.getElementById('submitBtn');
    const fileInput = document.getElementById('projectImage');
    const filePreview = document.querySelector('.file-upload-preview');
   
    
    // File upload preview
    fileInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // Update preview with image
                filePreview.innerHTML = `
                    <img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 4px;">
                    <p style="margin-top: 10px;">${file.name}</p>
                    <span>Click to change image</span>
                `;
            };
            
            reader.readAsDataURL(file);
        }
    });
    
    // Cancel button
    cancelBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
            window.location.href = 'projects.html';
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form first
        if (!validateForm()) {
            return false;
        }
        
        // Get user email
        const userEmail = localStorage.getItem('userEmail');
        if (!userEmail) {
			alert('Please login to add a project.');
			        window.location.href = '/login';
        }
        
        // Show loading state
        const submitText = submitBtn.querySelector('span');
        const spinner = submitBtn.querySelector('.loading-spinner');
        
        submitText.textContent = 'Adding Project...';
        spinner.style.display = 'inline-block';
        submitBtn.disabled = true;
        
        // Create FormData object with all required fields for Spring Controller
        const formData = new FormData();
        
        // Add all fields that match your Spring controller parameters
        formData.append('email', userEmail);
        formData.append('Name', document.getElementById('projectName').value.trim());
        formData.append('description', document.getElementById('projectDescription').value.trim());
        formData.append('purpose', document.getElementById('projectPurpose').value.trim());
        formData.append('Difficulty_Level', document.getElementById('projectLevel').value);
        formData.append('Category', document.getElementById('projectCategory').value);
        formData.append('tags', document.getElementById('projectTags').value.trim());
        formData.append('duration', document.getElementById('projectDuration').value);
        formData.append('file', document.getElementById('projectImage').files[0]);
        
        // Send data to backend
        fetch('/api/projects/add', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text();
        })
        .then(data => {
            // Show success message
            alert('Project added successfully!');
            
            // Redirect to projects page
            window.location.href = '/projects';
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error adding project. Please try again.');
            
            // Reset button state
            submitText.textContent = 'Add Project';
            spinner.style.display = 'none';
            submitBtn.disabled = false;
        });
    });
    
    // Form validation - check all required fields for Spring Controller
    function validateForm() {
        const name = document.getElementById('projectName').value.trim();
        const description = document.getElementById('projectDescription').value.trim();
        const purpose = document.getElementById('projectPurpose').value.trim();
        const level = document.getElementById('projectLevel').value;
        const category = document.getElementById('projectCategory').value;
        const duration = document.getElementById('projectDuration').value;
        const image = document.getElementById('projectImage').files.length;
        
        if (!name) {
            alert('Please enter project name.');
            document.getElementById('projectName').focus();
            return false;
        }
        
        if (!description) {
            alert('Please enter project description.');
            document.getElementById('projectDescription').focus();
            return false;
        }
        
        if (!purpose) {
            alert('Please enter project purpose.');
            document.getElementById('projectPurpose').focus();
            return false;
        }
        
        if (!level) {
            alert('Please select difficulty level.');
            document.getElementById('projectLevel').focus();
            return false;
        }
        
        if (!category) {
            alert('Please select project category.');
            document.getElementById('projectCategory').focus();
            return false;
        }
        
        if (!duration || duration < 1) {
            alert('Please enter valid duration (at least 1 week).');
            document.getElementById('projectDuration').focus();
            return false;
        }
        
        if (!image) {
            alert('Please upload project image.');
            return false;
        }
        
        return true;
    }
});