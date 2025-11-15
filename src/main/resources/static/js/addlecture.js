// Add Lecture Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addLectureForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Check if user is admin
    function checkAdminAccess() {
        const userRole = localStorage.getItem('userRole');
        
        if (!userRole || userRole.toLowerCase() !== 'admin') {
            alert('Access denied. Admin privileges required to add lectures.');
            window.location.href = '/lectures';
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
            window.location.href = '/lectures';
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form first
        if (!validateForm()) {
            return false;
        }
        
        // Show loading state
        const submitText = submitBtn.querySelector('span');
        const spinner = submitBtn.querySelector('.loading-spinner');
        
        submitText.textContent = 'Adding Lecture...';
        spinner.style.display = 'inline-block';
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData();
        formData.append('email', localStorage.getItem('userEmail'));
        formData.append('title', document.getElementById('lectureTitle').value.trim());
        formData.append('description', document.getElementById('lectureDescription').value.trim());
        formData.append('category', document.getElementById('lectureCategory').value);
        formData.append('duration', document.getElementById('lectureDuration').value.trim());
        formData.append('video', document.getElementById('lectureVideoUrl').value.trim());
        formData.append('tag', document.getElementById('lectureTags').value.trim() || '');
        
        // Handle thumbnail file
        const thumbnailFile = document.getElementById('lectureThumbnail').files[0];
        if (thumbnailFile) {
            formData.append('Thumbnail_Image', thumbnailFile);
        }
        
        // Send data to backend
        fetch('/api/lecture/add', {
            method: 'POST',
            body: formData
            // Note: Don't set Content-Type header for FormData, let browser set it with boundary
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text(); // Changed to text() since your endpoint returns String
        })
        .then(data => {
            // Show success message
            alert('Lecture added successfully!');
            
            // Redirect to lectures page
            window.location.href = '/lectures';
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error adding lecture. Please try again.');
            
            // Reset button state
            submitText.textContent = 'Add Lecture';
            spinner.style.display = 'none';
            submitBtn.disabled = false;
        });
    });
    
    // Form validation
    function validateForm() {
        const title = document.getElementById('lectureTitle').value.trim();
        const description = document.getElementById('lectureDescription').value.trim();
        const duration = document.getElementById('lectureDuration').value.trim();
        const category = document.getElementById('lectureCategory').value;
        const videoUrl = document.getElementById('lectureVideoUrl').value.trim();
        const thumbnail = document.getElementById('lectureThumbnail').files[0];
        
        if (!title) {
            alert('Please enter lecture title.');
            document.getElementById('lectureTitle').focus();
            return false;
        }
        
        if (!description) {
            alert('Please enter lecture description.');
            document.getElementById('lectureDescription').focus();
            return false;
        }
        
        if (!duration) {
            alert('Please enter lecture duration.');
            document.getElementById('lectureDuration').focus();
            return false;
        }
        
        if (!category) {
            alert('Please select lecture category.');
            document.getElementById('lectureCategory').focus();
            return false;
        }
        
        if (!videoUrl) {
            alert('Please enter video URL.');
            document.getElementById('lectureVideoUrl').focus();
            return false;
        }
        
        // Validate URL format
        try {
            new URL(videoUrl);
        } catch (_) {
            alert('Please enter a valid video URL.');
            document.getElementById('lectureVideoUrl').focus();
            return false;
        }
        
        // Validate thumbnail file (optional but recommended)
        if (!thumbnail) {
            if (!confirm('No thumbnail image selected. Continue without thumbnail?')) {
                document.getElementById('lectureThumbnail').focus();
                return false;
            }
        } else {
            // Validate file type
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
            if (!allowedTypes.includes(thumbnail.type)) {
                alert('Please select a valid image file (JPEG, PNG, GIF).');
                document.getElementById('lectureThumbnail').focus();
                return false;
            }
            
            // Validate file size (e.g., 5MB max)
            const maxSize = 5 * 1024 * 1024; // 5MB in bytes
            if (thumbnail.size > maxSize) {
                alert('Thumbnail image size should be less than 5MB.');
                document.getElementById('lectureThumbnail').focus();
                return false;
            }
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
                window.location.href = '/lectures';
            };
        }
    }
    
    updateLoginUI();
});