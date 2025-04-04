// Hashtag functionality for StoryWork website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize hashtag system
    initHashtagSystem();
    
    // Initialize search modal
    initSearchModal();
});

// Initialize hashtag system
function initHashtagSystem() {
    // Get all hashtag links
    const hashtagLinks = document.querySelectorAll('.hashtag');
    
    // Add click event to hashtag links
    hashtagLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tag = this.getAttribute('data-tag');
            filterContentByTag(tag);
        });
    });
    
    // Get all content items with tags
    const taggedItems = document.querySelectorAll('[data-tags]');
    
    // Create a list of all unique tags
    let allTags = [];
    taggedItems.forEach(item => {
        const tags = item.getAttribute('data-tags').split(',');
        tags.forEach(tag => {
            if (!allTags.includes(tag.trim())) {
                allTags.push(tag.trim());
            }
        });
    });
    
    // Populate hashtag cloud dynamically if it's empty
    const hashtagCloud = document.querySelector('.hashtag-cloud');
    if (hashtagCloud && hashtagCloud.children.length === 0) {
        allTags.forEach(tag => {
            const hashtagLink = document.createElement('a');
            hashtagLink.href = '#';
            hashtagLink.className = 'hashtag';
            hashtagLink.setAttribute('data-tag', tag);
            hashtagLink.textContent = '#' + tag;
            hashtagLink.addEventListener('click', function(e) {
                e.preventDefault();
                filterContentByTag(tag);
            });
            hashtagCloud.appendChild(hashtagLink);
        });
    }
}

// Filter content by tag
function filterContentByTag(tag) {
    // Get all content items with tags
    const taggedItems = document.querySelectorAll('[data-tags]');
    
    // Show/hide items based on tag
    taggedItems.forEach(item => {
        const tags = item.getAttribute('data-tags').split(',');
        if (tags.map(t => t.trim()).includes(tag)) {
            item.style.display = '';
            // Add highlight animation
            item.classList.add('tag-highlight');
            setTimeout(() => {
                item.classList.remove('tag-highlight');
            }, 1500);
        } else {
            item.style.display = 'none';
        }
    });
    
    // Update active state in hashtag cloud
    const hashtagLinks = document.querySelectorAll('.hashtag');
    hashtagLinks.forEach(link => {
        if (link.getAttribute('data-tag') === tag) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Show "clear filter" button if not already present
    let clearButton = document.querySelector('.clear-filter');
    if (!clearButton) {
        clearButton = document.createElement('button');
        clearButton.className = 'clear-filter';
        clearButton.innerHTML = 'Clear Filter <i class="fas fa-times"></i>';
        clearButton.addEventListener('click', clearTagFilter);
        
        const hashtagSection = document.querySelector('.hashtag-section');
        if (hashtagSection) {
            hashtagSection.appendChild(clearButton);
        }
    }
}

// Clear tag filter
function clearTagFilter() {
    // Show all tagged items
    const taggedItems = document.querySelectorAll('[data-tags]');
    taggedItems.forEach(item => {
        item.style.display = '';
    });
    
    // Remove active state from hashtags
    const hashtagLinks = document.querySelectorAll('.hashtag');
    hashtagLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Remove clear button
    const clearButton = document.querySelector('.clear-filter');
    if (clearButton) {
        clearButton.remove();
    }
}

// Initialize search modal
function initSearchModal() {
    const searchToggle = document.getElementById('searchToggle');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const searchResults = document.getElementById('searchResults');
    
    // Open search modal
    if (searchToggle) {
        searchToggle.addEventListener('click', function() {
            searchModal.classList.add('active');
            setTimeout(() => {
                searchInput.focus();
            }, 300);
        });
    }
    
    // Close search modal
    if (searchClose) {
        searchClose.addEventListener('click', function() {
            searchModal.classList.remove('active');
        });
    }
    
    // Close modal on outside click
    if (searchModal) {
        searchModal.addEventListener('click', function(e) {
            if (e.target === searchModal) {
                searchModal.classList.remove('active');
            }
        });
    }
    
    // Search functionality
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Perform search
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        // Clear previous results
        searchResults.innerHTML = '';
        
        if (query === '') {
            searchResults.innerHTML = '<p class="no-results">Please enter a search term</p>';
            return;
        }
        
        // Remove # if present
        const searchTag = query.startsWith('#') ? query.substring(1) : query;
        
        // Get all content items with tags
        const taggedItems = document.querySelectorAll('[data-tags]');
        let results = [];
        
        // Find matching items
        taggedItems.forEach(item => {
            const tags = item.getAttribute('data-tags').split(',').map(t => t.trim());
            if (tags.some(tag => tag.includes(searchTag))) {
                // Create result object
                let result = {
                    element: item,
                    type: getItemType(item),
                    title: getItemTitle(item),
                    image: getItemImage(item),
                    url: getItemUrl(item)
                };
                results.push(result);
            }
        });
        
        // Display results
        if (results.length > 0) {
            results.forEach(result => {
                const resultItem = document.createElement('div');
                resultItem.className = 'search-result-item';
                resultItem.innerHTML = `
                    <div class="result-image">
                        <img src="${result.image}" alt="${result.title}">
                    </div>
                    <div class="result-info">
                        <h4>${result.title}</h4>
                        <p>${result.type}</p>
                    </div>
                `;
                resultItem.addEventListener('click', function() {
                    window.location.href = result.url;
                });
                searchResults.appendChild(resultItem);
            });
        } else {
            searchResults.innerHTML = '<p class="no-results">No results found for "' + query + '"</p>';
        }
    }
    
    // Helper functions for search results
    function getItemType(item) {
        if (item.classList.contains('portfolio-item')) return 'Portfolio';
        if (item.classList.contains('video-item')) return 'Video';
        if (item.classList.contains('gallery-item')) return 'Gallery';
        return 'Content';
    }
    
    function getItemTitle(item) {
        const titleElement = item.querySelector('.portfolio-title, .video-title, .gallery-title');
        return titleElement ? titleElement.textContent : 'Untitled';
    }
    
    function getItemImage(item) {
        const imageElement = item.querySelector('img');
        return imageElement ? imageElement.src : '';
    }
    
    function getItemUrl(item) {
        if (item.tagName === 'A') return item.href;
        
        // For video items, return the video page with the item ID
        if (item.classList.contains('video-item')) {
            const videoId = item.getAttribute('data-video-id') || '1';
            return `portfolio.html?video=${videoId}`;
        }
        
        // For gallery items, return the gallery page with the item ID
        if (item.classList.contains('gallery-item')) {
            const galleryId = item.getAttribute('data-gallery-id') || '1';
            return `gallery.html?item=${galleryId}`;
        }
        
        return '#';
    }
}
