// Admin panel enhancements for section management and hashtag functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize section management functionality
    initSectionManagement();
    
    // Initialize hashtag management functionality
    initHashtagManagement();
});

// Initialize section management functionality
function initSectionManagement() {
    // Only run on admin section management page
    if (!document.querySelector('.section-management')) return;
    
    // Get section list container
    const sectionList = document.querySelector('.section-list');
    if (!sectionList) return;
    
    // Initialize drag and drop for sections
    initDragAndDrop();
    
    // Add event listener for add section button
    const addSectionBtn = document.querySelector('#addSectionBtn');
    if (addSectionBtn) {
        addSectionBtn.addEventListener('click', function() {
            showAddSectionModal();
        });
    }
    
    // Add event listeners for edit and delete buttons
    document.querySelectorAll('.edit-section-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.closest('.section-item').getAttribute('data-id');
            const sectionName = this.closest('.section-item').querySelector('.section-name').textContent;
            const sectionType = this.closest('.section-item').getAttribute('data-type');
            const sectionVisible = this.closest('.section-item').getAttribute('data-visible') === 'true';
            
            showEditSectionModal(sectionId, sectionName, sectionType, sectionVisible);
        });
    });
    
    document.querySelectorAll('.delete-section-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.closest('.section-item').getAttribute('data-id');
            const sectionName = this.closest('.section-item').querySelector('.section-name').textContent;
            
            showDeleteSectionConfirmation(sectionId, sectionName);
        });
    });
}

// Initialize drag and drop functionality for sections
function initDragAndDrop() {
    const sectionItems = document.querySelectorAll('.section-item');
    
    sectionItems.forEach(item => {
        item.setAttribute('draggable', 'true');
        
        item.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.getAttribute('data-id'));
            this.classList.add('dragging');
        });
        
        item.addEventListener('dragend', function() {
            this.classList.remove('dragging');
        });
        
        item.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        item.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });
        
        item.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            
            const draggedId = e.dataTransfer.getData('text/plain');
            const dropId = this.getAttribute('data-id');
            
            if (draggedId !== dropId) {
                reorderSections(draggedId, dropId);
            }
        });
    });
}

// Reorder sections after drag and drop
function reorderSections(draggedId, dropId) {
    const sectionList = document.querySelector('.section-list');
    const draggedItem = document.querySelector(`.section-item[data-id="${draggedId}"]`);
    const dropItem = document.querySelector(`.section-item[data-id="${dropId}"]`);
    
    if (draggedItem && dropItem) {
        // Get the position of the dragged and drop items
        const draggedPos = Array.from(sectionList.children).indexOf(draggedItem);
        const dropPos = Array.from(sectionList.children).indexOf(dropItem);
        
        // Reorder in the DOM
        if (draggedPos < dropPos) {
            sectionList.insertBefore(draggedItem, dropItem.nextSibling);
        } else {
            sectionList.insertBefore(draggedItem, dropItem);
        }
        
        // Update order in storage
        updateSectionOrder();
        
        // Show success message
        showNotification('Section order updated successfully', 'success');
    }
}

// Update section order in storage
function updateSectionOrder() {
    const sectionList = document.querySelector('.section-list');
    const sections = Array.from(sectionList.children);
    
    const sectionOrder = sections.map(section => section.getAttribute('data-id'));
    
    // In a real implementation, this would be sent to a server
    // For now, we'll store it in localStorage
    localStorage.setItem('sectionOrder', JSON.stringify(sectionOrder));
}

// Show add section modal
function showAddSectionModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Add New Section</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <form id="addSectionForm">
                    <div class="form-group">
                        <label for="sectionName">Section Name</label>
                        <input type="text" id="sectionName" required>
                    </div>
                    <div class="form-group">
                        <label for="sectionType">Section Type</label>
                        <select id="sectionType" required>
                            <option value="portfolio">Portfolio</option>
                            <option value="gallery">Gallery</option>
                            <option value="video">Video</option>
                            <option value="about">About</option>
                            <option value="contact">Contact</option>
                            <option value="custom">Custom</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sectionVisible">Visible</label>
                        <input type="checkbox" id="sectionVisible" checked>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Add Section</button>
                        <button type="button" class="btn btn-secondary cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Close modal on close button click
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on cancel button click
    modal.querySelector('.cancel-btn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle form submission
    modal.querySelector('#addSectionForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const sectionName = modal.querySelector('#sectionName').value;
        const sectionType = modal.querySelector('#sectionType').value;
        const sectionVisible = modal.querySelector('#sectionVisible').checked;
        
        addNewSection(sectionName, sectionType, sectionVisible);
        closeModal(modal);
    });
}

// Show edit section modal
function showEditSectionModal(sectionId, sectionName, sectionType, sectionVisible) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Edit Section</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <form id="editSectionForm">
                    <input type="hidden" id="sectionId" value="${sectionId}">
                    <div class="form-group">
                        <label for="sectionName">Section Name</label>
                        <input type="text" id="sectionName" value="${sectionName}" required>
                    </div>
                    <div class="form-group">
                        <label for="sectionType">Section Type</label>
                        <select id="sectionType" required>
                            <option value="portfolio" ${sectionType === 'portfolio' ? 'selected' : ''}>Portfolio</option>
                            <option value="gallery" ${sectionType === 'gallery' ? 'selected' : ''}>Gallery</option>
                            <option value="video" ${sectionType === 'video' ? 'selected' : ''}>Video</option>
                            <option value="about" ${sectionType === 'about' ? 'selected' : ''}>About</option>
                            <option value="contact" ${sectionType === 'contact' ? 'selected' : ''}>Contact</option>
                            <option value="custom" ${sectionType === 'custom' ? 'selected' : ''}>Custom</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sectionVisible">Visible</label>
                        <input type="checkbox" id="sectionVisible" ${sectionVisible ? 'checked' : ''}>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Save Changes</button>
                        <button type="button" class="btn btn-secondary cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Close modal on close button click
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on cancel button click
    modal.querySelector('.cancel-btn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle form submission
    modal.querySelector('#editSectionForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const sectionId = modal.querySelector('#sectionId').value;
        const sectionName = modal.querySelector('#sectionName').value;
        const sectionType = modal.querySelector('#sectionType').value;
        const sectionVisible = modal.querySelector('#sectionVisible').checked;
        
        updateSection(sectionId, sectionName, sectionType, sectionVisible);
        closeModal(modal);
    });
}

// Show delete section confirmation
function showDeleteSectionConfirmation(sectionId, sectionName) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Delete Section</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <p>Are you sure you want to delete the section "${sectionName}"?</p>
                <p class="warning">This action cannot be undone.</p>
                <div class="form-actions">
                    <button type="button" class="btn btn-danger delete-confirm-btn">Delete</button>
                    <button type="button" class="btn btn-secondary cancel-btn">Cancel</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Close modal on close button click
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on cancel button click
    modal.querySelector('.cancel-btn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle delete confirmation
    modal.querySelector('.delete-confirm-btn').addEventListener('click', () => {
        deleteSection(sectionId);
        closeModal(modal);
    });
}

// Close modal with animation
function closeModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.remove();
    }, 300);
}

// Add new section
function addNewSection(name, type, visible) {
    // Generate a unique ID for the new section
    const sectionId = 'section_' + Date.now();
    
    // Create new section element
    const sectionItem = document.createElement('div');
    sectionItem.className = 'section-item';
    sectionItem.setAttribute('data-id', sectionId);
    sectionItem.setAttribute('data-type', type);
    sectionItem.setAttribute('data-visible', visible);
    sectionItem.setAttribute('draggable', 'true');
    sectionItem.innerHTML = `
        <div class="section-drag-handle">
            <i class="fas fa-grip-lines"></i>
        </div>
        <div class="section-info">
            <span class="section-name">${name}</span>
            <span class="section-type">${type}</span>
            <span class="section-visibility">${visible ? 'Visible' : 'Hidden'}</span>
        </div>
        <div class="section-actions">
            <button class="edit-section-btn"><i class="fas fa-edit"></i></button>
            <button class="delete-section-btn"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    // Add to section list
    const sectionList = document.querySelector('.section-list');
    sectionList.appendChild(sectionItem);
    
    // Add event listeners for the new section
    sectionItem.addEventListener('dragstart', function(e) {
        e.dataTransfer.setData('text/plain', this.getAttribute('data-id'));
        this.classList.add('dragging');
    });
    
    sectionItem.addEventListener('dragend', function() {
        this.classList.remove('dragging');
    });
    
    sectionItem.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('drag-over');
    });
    
    sectionItem.addEventListener('dragleave', function() {
        this.classList.remove('drag-over');
    });
    
    sectionItem.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');
        
        const draggedId = e.dataTransfer.getData('text/plain');
        const dropId = this.getAttribute('data-id');
        
        if (draggedId !== dropId) {
            reorderSections(draggedId, dropId);
        }
    });
    
    sectionItem.querySelector('.edit-section-btn').addEventListener('click', function() {
        const sectionId = this.closest('.section-item').getAttribute('data-id');
        const sectionName = this.closest('.section-item').querySelector('.section-name').textContent;
        const sectionType = this.closest('.section-item').getAttribute('data-type');
        const sectionVisible = this.closest('.section-item').getAttribute('data-visible') === 'true';
        
        showEditSectionModal(sectionId, sectionName, sectionType, sectionVisible);
    });
    
    sectionItem.querySelector('.delete-section-btn').addEventListener('click', function() {
        const sectionId = this.closest('.section-item').getAttribute('data-id');
        const sectionName = this.closest('.section-item').querySelector('.section-name').textContent;
        
        showDeleteSectionConfirmation(sectionId, sectionName);
    });
    
    // Update section order
    updateSectionOrder();
    
    // Show success message
    showNotification('Section added successfully', 'success');
}

// Update section
function updateSection(id, name, type, visible) {
    const sectionItem = document.querySelector(`.section-item[data-id="${id}"]`);
    
    if (sectionItem) {
        sectionItem.setAttribute('data-type', type);
        sectionItem.setAttribute('data-visible', visible);
        
        sectionItem.querySelector('.section-name').textContent = name;
        sectionItem.querySelector('.section-type').textContent = type;
        sectionItem.querySelector('.section-visibility').textContent = visible ? 'Visible' : 'Hidden';
        
        // Show success message
        showNotification('Section updated successfully', 'success');
    }
}

// Delete section
function deleteSection(id) {
    const sectionItem = document.querySelector(`.section-item[data-id="${id}"]`);
    
    if (sectionItem) {
        sectionItem.remove();
        
        // Update section order
        updateSectionOrder();
        
        // Show success message
        showNotification('Section deleted successfully', 'success');
    }
}

// Initialize hashtag management functionality
function initHashtagManagement() {
    // Only run on admin hashtag management page
    if (!document.querySelector('.hashtag-management')) return;
    
    // Add event listener for add hashtag button
    const addHashtagBtn = document.querySelector('#addHashtagBtn');
    if (addHashtagBtn) {
        addHashtagBtn.addEventListener('click', function() {
            showAddHashtagModal();
        });
    }
    
    // Add event listeners for edit and delete buttons
    document.querySelectorAll('.edit-hashtag-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const hashtagId = this.closest('.hashtag-item').getAttribute('data-id');
            const hashtagName = this.closest('.hashtag-item').querySelector('.hashtag-name').textContent.substring(1); // Remove # prefix
            
            showEditHashtagModal(hashtagId, hashtagName);
        });
    });
    
    document.querySelectorAll('.delete-hashtag-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const hashtagId = this.closest('.hashtag-item').getAttribute('data-id');
            const hashtagName = this.closest('.hashtag-item').querySelector('.hashtag-name').textContent;
            
            showDeleteHashtagConfirmation(hashtagId, hashtagName);
        });
    });
}

// Show add hashtag modal
function showAddHashtagModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Add New Hashtag</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <form id="addHashtagForm">
                    <div class="form-group">
                        <label for="hashtagName">Hashtag Name (without #)</label>
                        <input type="text" id="hashtagName" required>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Add Hashtag</button>
                        <button type="button" class="btn btn-secondary cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Close modal on close button click
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on cancel button click
    modal.querySelector('.cancel-btn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle form submission
    modal.querySelector('#addHashtagForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const hashtagName = modal.querySelector('#hashtagName').value;
        
        addNewHashtag(hashtagName);
        closeModal(modal);
    });
}

// Show edit hashtag modal
function showEditHashtagModal(hashtagId, hashtagName) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Edit Hashtag</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <form id="editHashtagForm">
                    <input type="hidden" id="hashtagId" value="${hashtagId}">
                    <div class="form-group">
                        <label for="hashtagName">Hashtag Name (without #)</label>
                        <input type="text" id="hashtagName" value="${hashtagName}" required>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Save Changes</button>
                        <button type="button" class="btn btn-secondary cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Close modal on close button click
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on cancel button click
    modal.querySelector('.cancel-btn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle form submission
    modal.querySelector('#editHashtagForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const hashtagId = modal.querySelector('#hashtagId').value;
        const hashtagName = modal.querySelector('#hashtagName').value;
        
        updateHashtag(hashtagId, hashtagName);
        closeModal(modal);
    });
}

// Show delete hashtag confirmation
function showDeleteHashtagConfirmation(hashtagId, hashtagName) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Delete Hashtag</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <p>Are you sure you want to delete the hashtag "${hashtagName}"?</p>
                <p class="warning">This action cannot be undone.</p>
                <div class="form-actions">
                    <button type="button" class="btn btn-danger delete-confirm-btn">Delete</button>
                    <button type="button" class="btn btn-secondary cancel-btn">Cancel</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Close modal on close button click
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on cancel button click
    modal.querySelector('.cancel-btn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle delete confirmation
    modal.querySelector('.delete-confirm-btn').addEventListener('click', () => {
        deleteHashtag(hashtagId);
        closeModal(modal);
    });
}

// Add new hashtag
function addNewHashtag(name) {
    // Generate a unique ID for the new hashtag
    const hashtagId = 'hashtag_' + Date.now();
    
    // Create new hashtag element
    const hashtagItem = document.createElement('div');
    hashtagItem.className = 'hashtag-item';
    hashtagItem.setAttribute('data-id', hashtagId);
    hashtagItem.innerHTML = `
        <span class="hashtag-name">#${name}</span>
        <div class="hashtag-actions">
            <button class="edit-hashtag-btn"><i class="fas fa-edit"></i></button>
            <button class="delete-hashtag-btn"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    // Add to hashtag list
    const hashtagList = document.querySelector('.hashtag-list');
    hashtagList.appendChild(hashtagItem);
    
    // Add event listeners for the new hashtag
    hashtagItem.querySelector('.edit-hashtag-btn').addEventListener('click', function() {
        const hashtagId = this.closest('.hashtag-item').getAttribute('data-id');
        const hashtagName = this.closest('.hashtag-item').querySelector('.hashtag-name').textContent.substring(1); // Remove # prefix
        
        showEditHashtagModal(hashtagId, hashtagName);
    });
    
    hashtagItem.querySelector('.delete-hashtag-btn').addEventListener('click', function() {
        const hashtagId = this.closest('.hashtag-item').getAttribute('data-id');
        const hashtagName = this.closest('.hashtag-item').querySelector('.hashtag-name').textContent;
        
        showDeleteHashtagConfirmation(hashtagId, hashtagName);
    });
    
    // Show success message
    showNotification('Hashtag added successfully', 'success');
}

// Update hashtag
function updateHashtag(id, name) {
    const hashtagItem = document.querySelector(`.hashtag-item[data-id="${id}"]`);
    
    if (hashtagItem) {
        hashtagItem.querySelector('.hashtag-name').textContent = `#${name}`;
        
        // Show success message
        showNotification('Hashtag updated successfully', 'success');
    }
}

// Delete hashtag
function deleteHashtag(id) {
    const hashtagItem = document.querySelector(`.hashtag-item[data-id="${id}"]`);
    
    if (hashtagItem) {
        hashtagItem.remove();
        
        // Show success message
        showNotification('Hashtag deleted successfully', 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification with animation
    setTimeout(() => {
        notification.classList.add('active');
    }, 10);
    
    // Auto-hide notification after 3 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 3000);
    
    // Close notification on close button click
    notification.querySelector('.notification-close').addEventListener('click', () => {
        hideNotification(notification);
    });
}

// Hide notification with animation
function hideNotification(notification) {
    notification.classList.remove('active');
    setTimeout(() => {
        notification.remove();
    }, 300);
}
