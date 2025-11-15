// Lectures Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const addLectureBtn = document.getElementById('addLectureBtn');
    const lecturesContainer = document.getElementById('lecturesContainer');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const noLecturesMessage = document.getElementById('noLecturesMessage');
    
    console.log('🚀 Lectures page loaded');
    
    // Function to check if user is admin
    function isAdmin() {
        const userRole = localStorage.getItem('userRole');
        return userRole && userRole.toLowerCase() === 'admin';
    }
    
    // Show Add Lecture button if user is admin
    if (addLectureBtn && isAdmin()) {
        addLectureBtn.classList.remove('hidden');
        console.log('✅ Admin user detected, showing Add Lecture button');
    }
    
    // Load lectures from backend
    function loadLectures() {
        console.log('📡 Fetching lectures from API...');
        showLoading();
        
        fetch('/api/lecture/get')
            .then(response => {
                console.log('📨 Response status:', response.status);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(lectures => {
                console.log('✅ Lectures received:', lectures);
                
                if (!lectures || !Array.isArray(lectures) || lectures.length === 0) {
                    showNoLectures();
                    return;
                }

                displayLectures(lectures);
            })
            .catch(error => {
                console.error('❌ Error:', error);
                showError('Failed to load lectures. Please try again.');
            });
    }
    
	// Display lectures in the container
	function displayLectures(lectures) {
	    hideLoading();
	    
	    if (!lecturesContainer) {
	        console.error('❌ lecturesContainer not found');
	        return;
	    }

	    // Clear container
	    lecturesContainer.innerHTML = '';

	    // Create lecture cards for each lecture
	    lectures.forEach(lecture => {
	        const lectureCard = createLectureCard(lecture);
	        lecturesContainer.appendChild(lectureCard);
	    });
	    
	    console.log('✅ All lecture cards created successfully');
	}

	// Create individual lecture card
	function createLectureCard(lecture) {
	    const lectureCard = document.createElement('div');
	    lectureCard.className = 'lecture-card';
	    
	    // Get lecture data with fallbacks
	    const title = lecture.title || lecture.name || 'Untitled Lecture';
	    const description = lecture.description || 'No description available.';
	    const duration = lecture.duration || '45 min';
	    const date = lecture.date || lecture.createdAt || 'Nov 5, 2024';
	    const videoUrl = lecture.video || '#';
	    const thumbnail_image = lecture.thumbnail_Image;
	    
	    lectureCard.innerHTML = `
	        <div class="lecture-thumbnail" onclick="watchLecture('${videoUrl}', '${title}')">
	            ${thumbnail_image ? 
	                `<img src="${thumbnail_image}" alt="${title}" class="lecture-thumbnail-img">` : 
	                `<div class="lecture-thumbnail-placeholder">
	                    <i class="fas fa-video"></i>
	                </div>`
	            }
	            <div class="play-overlay">
	                <i class="fas fa-play-circle"></i>
	            </div>
	            <div class="lecture-duration-badge">${escapeHtml(duration)}</div>
	        </div>
	        <div class="lecture-content">
	            <div class="lecture-meta">
	                <span><i class="far fa-clock"></i> ${escapeHtml(duration)}</span>
	                <span><i class="far fa-calendar"></i> ${escapeHtml(date)}</span>
	            </div>
	            <h3 class="lecture-title">${escapeHtml(title)}</h3>
	            <p class="lecture-desc">${escapeHtml(description)}</p>
	            <a href="#" class="btn btn-outline" onclick="watchLecture('${videoUrl}', '${title}')">Watch Lecture</a>
	        </div>
	    `;

	    return lectureCard;
	}
    
    // Watch lecture function
    window.watchLecture = function(videoUrl, title) {
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        
        if (!token || !userEmail) {
            alert('Please log in to watch this lecture.');
            window.location.href = '/login';
            return;
        }
        
        console.log(`✅ Watching lecture: ${title}`);
        
        // You can redirect to a video player page or open in modal
        if (videoUrl && videoUrl !== '#') {
            window.open(videoUrl, '_blank');
        } else {
            alert(`Preparing to play: ${title}\n(Lecture video will be available soon)`);
        }
    };
    
    // Show loading spinner
    function showLoading() {
        if (loadingSpinner) loadingSpinner.classList.remove('hidden');
        if (lecturesContainer) lecturesContainer.classList.add('hidden');
        if (noLecturesMessage) noLecturesMessage.classList.add('hidden');
    }
    
    // Hide loading spinner
    function hideLoading() {
        if (loadingSpinner) loadingSpinner.classList.add('hidden');
        if (lecturesContainer) lecturesContainer.classList.remove('hidden');
    }
    
    // Show no lectures message
    function showNoLectures() {
        if (noLecturesMessage) noLecturesMessage.classList.remove('hidden');
        if (lecturesContainer) lecturesContainer.classList.add('hidden');
    }
    
    // Hide no lectures message
    function hideNoLectures() {
        if (noLecturesMessage) noLecturesMessage.classList.add('hidden');
        if (lecturesContainer) lecturesContainer.classList.remove('hidden');
    }
    
    // Show error message
    function showError(message) {
        hideLoading();
        if (lecturesContainer) {
            lecturesContainer.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                    <h3>Error Loading Lectures</h3>
                    <p>${message}</p>
                    <button class="btn retry-btn" onclick="location.reload()" style="margin-top: 1rem;">Retry</button>
                </div>
            `;
        }
    }
    
    // Utility function to escape HTML
    function escapeHtml(unsafe) {
        if (!unsafe) return '';
        return unsafe
            .toString()
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
    
    // Update login button based on authentication status
    function updateLoginUI() {
        const loginBtn = document.querySelector('.login-btn');
        if (!loginBtn) return;
        
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        
        if (token || userEmail) {
            loginBtn.textContent = 'Logout';
            loginBtn.href = '#';
            loginBtn.onclick = function(e) {
                e.preventDefault();
                localStorage.removeItem('token');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userRole');
                localStorage.removeItem('user');
                window.location.href = '/lectures';
            };
        } else {
            loginBtn.textContent = 'Login';
            loginBtn.href = '/login';
            loginBtn.onclick = null;
        }
    }
    
    // Initialize the page
    loadLectures();
    updateLoginUI();
});