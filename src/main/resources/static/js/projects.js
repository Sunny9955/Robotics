// Projects Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const addProjectBtn = document.getElementById('addProjectBtn');
    const projectsContainer = document.getElementById('projectsContainer');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const noProjectsMessage = document.getElementById('noProjectsMessage');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    let allProjects = [];
    let visibleProjects = 6;
    
    
    // Function to check if user is admin
    function isAdmin() {
        const userRole = localStorage.getItem('userRole');
        return userRole && userRole.toLowerCase() === 'admin';
    }
    
    // Show Add Project button if user is admin
    if (addProjectBtn && isAdmin()) {
        addProjectBtn.classList.remove('hidden');
       
    }
    
    // Load projects from backend
    function loadProjects() {
        showLoading();
        
        fetch('/api/projects/getAllproject')
            .then(response => {
               
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(projects => {
                
                if (!projects || !Array.isArray(projects) || projects.length === 0) {
                    showNoProjects();
                    return;
                }

                allProjects = projects;
                displayProjects(projects);
            })
            .catch(error => {
                
                showError('Failed to load projects. Please try again.');
            });
    }
    
    // Display projects in the container
    function displayProjects(projects) {
        hideLoading();
        
        if (!projectsContainer) {
            
            return;
        }

        // Clear container
        projectsContainer.innerHTML = '';

        // Show only first 6 projects initially
        const projectsToShow = projects.slice(0, visibleProjects);
        
        // Create project cards for each project
        projectsToShow.forEach(project => {
            const projectCard = createProjectCard(project);
            projectsContainer.appendChild(projectCard);
        });

        // Show/hide load more button
        if (loadMoreBtn) {
            if (projects.length > visibleProjects) {
                loadMoreBtn.classList.remove('hidden');
            } else {
                loadMoreBtn.classList.add('hidden');
            }
        }
        // Initialize filtering functionality
        initializeFiltering();
    }
    
    // Create individual project card
    function createProjectCard(project) {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        // Get project data with fallbacks - CORRECTED FIELD NAMES
        const title = project.Name || project.name || 'Untitled Project';
        const description = project.description || 'No description available.';
        const level = project.difficulty_level || project.difficultyLevel || project.level || 'beginner';
        const category = project.category || 'robotics';
        const duration = project.duration || '2-4 weeks';
        
        const levelClass = getLevelClass(level);
        const enrolled = Math.floor(Math.random() * 3000) + 500;
        const rating = (Math.random() * 0.5 + 4.5).toFixed(1);
        const color = getRandomColor();

        projectCard.setAttribute('data-level', level.toLowerCase());
        projectCard.setAttribute('data-category', category.toLowerCase());

        projectCard.innerHTML = `
            <div class="project-img" style="background-color: ${color};">
                ${escapeHtml(title)}
            </div>
            <div class="project-content">
                <div class="project-meta">
                    <span><i class="far fa-clock"></i> ${escapeHtml(duration)}</span>
                    <span class="project-level ${levelClass}">${escapeHtml(level)}</span>
                </div>
                <h3 class="project-title">${escapeHtml(title)}</h3>
                <p class="project-desc">${escapeHtml(description)}</p>
                <div class="project-stats">
                    <div class="project-stat">
                        <i class="fas fa-users"></i> ${enrolled.toLocaleString()} enrolled
                    </div>
                    <div class="project-stat">
                        <i class="fas fa-star"></i> ${rating}/5
                    </div>
                </div>
                <a href="#" class="project-link">View Project <i class="fas fa-arrow-right"></i></a>
            </div>
        `;

        // Add click event to project link
        const projectLink = projectCard.querySelector('.project-link');
        if (projectLink) {
            projectLink.addEventListener('click', function(e) {
                e.preventDefault();
                viewProject(project.id, title);
            });
        }

        return projectCard;
    }
    
    // Get CSS class for project level
    function getLevelClass(level) {
        if (!level) return 'level-beginner';
        
        const levelLower = level.toLowerCase();
        if (levelLower.includes('beginner')) return 'level-beginner';
        if (levelLower.includes('intermediate')) return 'level-intermediate';
        if (levelLower.includes('advanced') || levelLower.includes('expert')) return 'level-advanced';
        return 'level-beginner';
    }
    
    // Get random color for project image
    function getRandomColor() {
        const colors = ['#3498db', '#e74c3c', '#9b59b6', '#2ecc71', '#f39c12', '#1abc9c', '#34495e', '#8e44ad'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // View project function
    function viewProject(projectId, projectTitle) {
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        
        if (!token || !userEmail) {
            alert('Please log in to view this project.');
            window.location.href = '/login';
            return;
        }
        
        alert(`Viewing project: ${projectTitle}`);
    }
    
    // Initialize filtering functionality
    function initializeFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Show/hide projects based on filter
                projectCards.forEach(card => {
                    if (filterValue === 'all') {
                        card.style.display = 'block';
                    } else if (filterValue === 'beginner' || filterValue === 'intermediate' || filterValue === 'advanced') {
                        if (card.getAttribute('data-level') === filterValue) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    } else {
                        if (card.getAttribute('data-category') === filterValue) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
    
    // Load more projects functionality
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Show next 3 projects
            const nextProjects = allProjects.slice(visibleProjects, visibleProjects + 3);
            
            nextProjects.forEach(project => {
                const projectCard = createProjectCard(project);
                if (projectsContainer) {
                    projectsContainer.appendChild(projectCard);
                }
            });
            
            visibleProjects += 3;
            
            // Hide button if all projects are visible
            if (visibleProjects >= allProjects.length) {
                loadMoreBtn.classList.add('hidden');
            }
            
            // Re-initialize filtering for new cards
            initializeFiltering();
        });
    }
    
    // Show loading spinner
    function showLoading() {
        if (loadingSpinner) loadingSpinner.classList.remove('hidden');
        if (projectsContainer) projectsContainer.classList.add('hidden');
        if (noProjectsMessage) noProjectsMessage.classList.add('hidden');
    }
    
    // Hide loading spinner
    function hideLoading() {
        if (loadingSpinner) loadingSpinner.classList.add('hidden');
        if (projectsContainer) projectsContainer.classList.remove('hidden');
    }
    
    // Show no projects message
    function showNoProjects() {
        if (noProjectsMessage) noProjectsMessage.classList.remove('hidden');
        if (projectsContainer) projectsContainer.classList.add('hidden');
        if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
    }
    
    // Hide no projects message
    function hideNoProjects() {
        if (noProjectsMessage) noProjectsMessage.classList.add('hidden');
        if (projectsContainer) projectsContainer.classList.remove('hidden');
    }
    
    // Show error message
    function showError(message) {
        hideLoading();
        if (projectsContainer) {
            projectsContainer.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                    <h3>Error Loading Projects</h3>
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
                window.location.href = '/projects';
            };
        } else {
            loginBtn.textContent = 'Login';
            loginBtn.href = '/login';
            loginBtn.onclick = null;
        }
    }
    
    // Initialize the page
    loadProjects();
    updateLoginUI();
});