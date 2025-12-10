// Main JavaScript functionality

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        displayArticles(articles);
        setupSearch();
        setupPagination();
    } else if (currentPage === 'category.html') {
        displayCategoryArticles();
        setupSearch();
        setupPagination();
    } else if (currentPage.includes('article-')) {
        displayArticleDetail();
    }
    
    setupMobileMenu();
    setupAnimations();
}

// Display articles on homepage
function displayArticles(articlesToShow, page = 1) {
    const articlesGrid = document.getElementById('articlesGrid');
    if (!articlesGrid) return;
    
    const articlesPerPage = 6;
    const startIndex = (page - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const paginatedArticles = articlesToShow.slice(startIndex, endIndex);
    
    articlesGrid.innerHTML = '';
    
    if (paginatedArticles.length === 0) {
        articlesGrid.innerHTML = '<p class="loading">No articles found.</p>';
        return;
    }
    
    paginatedArticles.forEach(article => {
        const articleCard = createArticleCard(article);
        articlesGrid.appendChild(articleCard);
    });
    
    // Update pagination
    updatePagination(articlesToShow.length, articlesPerPage, page);
}

// Create article card element
function createArticleCard(article) {
    const card = document.createElement('a');
    card.href = `article-${article.id}.html`;
    card.className = 'article-card';
    
    const date = new Date(article.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="article-image" loading="lazy">
        <div class="article-content">
            <div class="article-category">${article.categoryName}</div>
            <h3 class="article-title">${article.title}</h3>
            <p class="article-excerpt">${article.excerpt}</p>
            <div class="article-meta">
                <span>${formattedDate}</span>
                <span>Read More →</span>
            </div>
        </div>
    `;
    
    return card;
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        const query = e.target.value.toLowerCase().trim();
        
        searchTimeout = setTimeout(() => {
            if (query.length === 0) {
                displayArticles(articles);
                return;
            }
            
            const filteredArticles = articles.filter(article => {
                return article.title.toLowerCase().includes(query) ||
                       article.excerpt.toLowerCase().includes(query) ||
                       article.categoryName.toLowerCase().includes(query) ||
                       article.content.toLowerCase().includes(query);
            });
            
            displayArticles(filteredArticles);
        }, 300);
    });
}

// Setup pagination
function setupPagination() {
    // Pagination is handled in displayArticles
}

function updatePagination(totalArticles, articlesPerPage, currentPage) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    
    const totalPages = Math.ceil(totalArticles / articlesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            Previous
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `
                <button onclick="goToPage(${i})" class="${i === currentPage ? 'active' : ''}">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += `<span>...</span>`;
        }
    }
    
    // Next button
    paginationHTML += `
        <button onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            Next
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Global function for pagination
window.goToPage = function(page) {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    let articlesToShow = articles;
    if (query.length > 0) {
        articlesToShow = articles.filter(article => {
            return article.title.toLowerCase().includes(query) ||
                   article.excerpt.toLowerCase().includes(query) ||
                   article.categoryName.toLowerCase().includes(query) ||
                   article.content.toLowerCase().includes(query);
        });
    }
    
    displayArticles(articlesToShow, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Display category articles
function displayCategoryArticles() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    
    if (!category || !categories[category]) {
        window.location.href = 'index.html';
        return;
    }
    
    const categoryArticles = articles.filter(article => article.category === category);
    const categoryName = categories[category];
    
    // Update page title
    const sectionTitle = document.querySelector('.section-title');
    if (sectionTitle) {
        sectionTitle.textContent = categoryName;
    }
    
    displayArticles(categoryArticles);
}

// Display article detail
function displayArticleDetail() {
    const currentPage = window.location.pathname.split('/').pop();
    const articleId = parseInt(currentPage.replace('article-', '').replace('.html', ''));
    const article = articles.find(a => a.id === articleId);
    
    if (!article) {
        window.location.href = 'index.html';
        return;
    }
    
    const date = new Date(article.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Update article header
    const articleHeader = document.querySelector('.article-header');
    if (articleHeader) {
        articleHeader.innerHTML = `
            <div class="article-category">${article.categoryName}</div>
            <h1 class="article-title">${article.title}</h1>
            <div class="article-meta">
                <span>${formattedDate}</span>
            </div>
            <img src="${article.image}" alt="${article.title}" style="width: 100%; max-width: 800px; height: auto; margin: 2rem auto 0; display: block; object-fit: cover;">
        `;
    }
    
    // Update article body
    const articleBody = document.querySelector('.article-body');
    if (articleBody) {
        articleBody.innerHTML = article.content;
        
        // Add product section if products exist
        if (article.products && article.products.length > 0) {
            const productSection = document.createElement('div');
            productSection.className = 'product-section';
            productSection.innerHTML = `
                <h2>Recommended Products</h2>
                <div class="product-grid">
                    ${article.products.map(product => `
                        <div class="product-card">
                            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                            <h3 class="product-name">${product.name}</h3>
                            <p class="product-description">${product.description}</p>
                            <a href="${product.link}" class="product-link">Learn More</a>
                        </div>
                    `).join('')}
                </div>
            `;
            articleBody.appendChild(productSection);
        }
    }
    
    // Update page title
    document.title = `${article.title} - LifeCurvebond`;
}

// Setup mobile menu
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
}

// Setup animations
function setupAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe article cards and category cards
    document.querySelectorAll('.article-card, .category-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

