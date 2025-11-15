// Tasks Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const addTaskBtn = document.getElementById('addTaskBtn');
    const tasksContainer = document.getElementById('tasksContainer');
    
    console.log('🚀 DOM Content Loaded - Starting tasks page');
    
    // Function to check if user is admin
    function isAdmin() {
        const userRole = localStorage.getItem('userRole');
        
        if (userRole && userRole.toLowerCase() === 'admin') {
            return true;
        }
        
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                const user = JSON.parse(userData);
                if (user.role && user.role.toLowerCase() === 'admin') {
                    return true;
                }
            } catch (e) {
                console.log('Error parsing user data:', e);
            }
        }
        
        return false;
    }
    
    // Show Add Task button if user is admin
    if (addTaskBtn && isAdmin()) {
        addTaskBtn.classList.remove('hidden');
        console.log('✅ Admin user detected, showing Add Task button');
    }
    
    // Load tasks from backend
    function loadTasks() {
        
        // Show loading state directly in tasks container
        if (tasksContainer) {
            tasksContainer.innerHTML = `
                <div style="text-align: center; padding: 3rem; font-size: 1.2rem; color: #666; grid-column: 1 / -1;">
                    <i class="fas fa-spinner fa-spin"></i> Loading tasks...
                </div>
            `;
        }
        
        fetch('/api/tasks/gettask')
            .then(response => {
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                return response.json();
            })
            .then(tasks => {
              
                
                displayTasks(tasks);
            })
            .catch(error => {
                showError('Failed to load tasks. Please try again later.');
            });
    }
    
    // Display tasks in the container
    function displayTasks(tasks) {
        if (!tasksContainer) {
            return;
        }
        
        
        // Clear container
        tasksContainer.innerHTML = '';
        
        if (!tasks || tasks.length === 0) {
            tasksContainer.innerHTML = `
                <div style="text-align: center; padding: 4rem 2rem; color: #666; grid-column: 1 / -1;">
                    <i class="fas fa-tasks" style="font-size: 4rem; margin-bottom: 1rem; color: #ddd;"></i>
                    <h3>No Tasks Available</h3>
                    <p>There are no tasks available at the moment. Please check back later.</p>
                </div>
            `;
            return;
        }
        
        // Create task cards for each task
        tasks.forEach((task, index) => {
            const taskCard = createTaskCard(task);
            tasksContainer.appendChild(taskCard);
        });
        
        // Animate progress bars after tasks are loaded
        setTimeout(animateProgressBars, 100);
    }
    
    // Create individual task card
    function createTaskCard(task) {
        
        
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        
        // Get difficulty class
        const difficultyClass = getDifficultyClass(task.difficulty);
       
        // Calculate random progress for demo
        const progress = Math.floor(Math.random() * 70) + 15;
        
        // Use the actual task data from backend
        const taskTitle = task.title || 'Untitled Task';
        const taskDescription = task.description || 'No description available.';
        const taskDifficulty = task.difficulty || 'Easy';
        const taskId = task.id || task.taskId || '';
        
       
        
        taskCard.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(taskTitle)}</h3>
                <span class="task-difficulty ${difficultyClass}">${escapeHtml(taskDifficulty)}</span>
            </div>
            <p class="task-desc">${escapeHtml(taskDescription)}</p>
            <div class="task-progress">
                <div class="progress-bar">
                    <div class="progress-fill" data-progress="${progress}"></div>
                </div>
                <div class="progress-text">${progress}% of students completed</div>
            </div>
            <a href="#" class="btn start-task-btn" data-task-id="${taskId}">Start Task</a>
        `;
        
        // Add click event to start task button
        const startBtn = taskCard.querySelector('.start-task-btn');
        startBtn.addEventListener('click', function(e) {
            e.preventDefault();
            startTask(taskId, taskTitle);
        });
        
        return taskCard;
    }
    
    // Get CSS class for difficulty level
    function getDifficultyClass(difficulty) {
        if (!difficulty) {
            return 'easy';
        }
        
        const diff = difficulty.toLowerCase();
        
        if (diff.includes('easy') || diff.includes('beginner')) return 'easy';
        if (diff.includes('medium') || diff.includes('intermediate')) return 'medium';
        if (diff.includes('hard') || diff.includes('advanced') || diff.includes('expert')) return 'hard';
        
        return 'easy';
    }
    
    // Start task function
    function startTask(taskId, taskTitle) {
        
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        
        if (!token || !userEmail) {
            alert('Please log in to start this task.');
            window.location.href = '/login';
            return;
        }
        
        alert(`Starting task: ${taskTitle}`);
    }
    
    // Animate progress bars
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        progressBars.forEach((bar, index) => {
            const progress = bar.getAttribute('data-progress');
            if (progress) {
                bar.style.width = progress + '%';
            }
        });
        
    }
    
    // Show error message
    function showError(message) {
        
        if (!tasksContainer) return;
        
        tasksContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem 2rem; color: #d32f2f; grid-column: 1 / -1;">
                <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>Error Loading Tasks</h3>
                <p>${message}</p>
                <button class="btn retry-btn" onclick="location.reload()" style="margin-top: 1rem;">Retry</button>
            </div>
        `;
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
        console.log('🔐 Updating login UI...');
        
        const loginBtn = document.querySelector('.login-btn');
        if (!loginBtn) {
            console.error('❌ Login button not found!');
            return;
        }
        
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        
        
        if (token || userEmail) {
            console.log('✅ User is logged in, showing logout button');
            loginBtn.textContent = 'Logout';
            loginBtn.href = '#';
            loginBtn.onclick = function(e) {
                e.preventDefault();
                console.log('🚪 User logging out...');
                localStorage.removeItem('token');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userRole');
                localStorage.removeItem('user');
                window.location.href = '/tasks';
            };
        } else {
            console.log('❌ User is not logged in, showing login button');
            loginBtn.textContent = 'Login';
            loginBtn.href = '/login';
            loginBtn.onclick = null;
        }
    }
    
    // Initialize the page
    loadTasks();
    updateLoginUI();
    
});