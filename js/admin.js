// Admin JavaScript file for StoryWork website
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Sidebar Toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Login Form Validation
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // In a real application, this would validate against a server
            // For demo purposes, we'll use a simple check
            if (username === 'admin' && password === 'password') {
                window.location.href = 'admin-dashboard.html';
            } else {
                alert('Invalid username or password. Please try again.');
            }
        });
    }
    
    // Portfolio Item Management
    const addPortfolioForm = document.getElementById('addPortfolioForm');
    if (addPortfolioForm) {
        addPortfolioForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, this would send data to a server
            alert('Portfolio item added successfully!');
            addPortfolioForm.reset();
        });
    }
    
    // Gallery Photo Management
    const addGalleryForm = document.getElementById('addGalleryForm');
    if (addGalleryForm) {
        addGalleryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, this would send data to a server
            alert('Gallery photo added successfully!');
            addGalleryForm.reset();
        });
    }
    
    // Delete Confirmation
    const deleteButtons = document.querySelectorAll('.delete-btn');
    if (deleteButtons.length > 0) {
        deleteButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                if (confirm('Are you sure you want to delete this item?')) {
                    // In a real application, this would send a delete request to the server
                    const item = this.closest('.item');
                    if (item) {
                        item.remove();
                    }
                }
            });
        });
    }
    
    // Image Preview for Upload Forms
    const imageInputs = document.querySelectorAll('input[type="file"][accept*="image"]');
    if (imageInputs.length > 0) {
        imageInputs.forEach(input => {
            input.addEventListener('change', function() {
                const preview = document.querySelector('.image-preview');
                if (preview && this.files && this.files[0]) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                    }
                    
                    reader.readAsDataURL(this.files[0]);
                }
            });
        });
    }
    
    // Message Management
    const messageItems = document.querySelectorAll('.message-item');
    if (messageItems.length > 0) {
        messageItems.forEach(item => {
            const viewBtn = item.querySelector('.view-btn');
            if (viewBtn) {
                viewBtn.addEventListener('click', function() {
                    const messageContent = item.querySelector('.message-content');
                    if (messageContent) {
                        messageContent.classList.toggle('expanded');
                        this.textContent = messageContent.classList.contains('expanded') ? 'Hide' : 'View';
                    }
                });
            }
        });
    }
});
