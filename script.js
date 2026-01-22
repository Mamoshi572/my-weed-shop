// Add this at the top of your script.js
document.addEventListener('DOMContentLoaded', function() {
    // Check if age is verified in this session
    if (sessionStorage.getItem('age_verified')) {
        // Hide loading screen immediately
        hideLoadingScreen();
    } else {
        // Show age verification
        const ageModal = document.getElementById('ageVerification');
        if (ageModal) {
            ageModal.style.display = 'flex';
        }
    }
    
    // Initialize rest of app
    setTimeout(function() {
        GreenLeafApp.init();
    }, 100);
});

// Updated hideLoadingScreen function
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.transition = 'opacity 0.3s ease';
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            // Show all content
            document.querySelectorAll('body > *:not(.age-modal):not(.navbar)').forEach(el => {
                el.style.opacity = '1';
                el.style.transition = 'opacity 0.3s ease';
            });
        }, 300);
    }
}
// Main Application Module
const GreenLeafApp = (function() {
    // Cart data structure
    let cart = JSON.parse(localStorage.getItem('greenleaf_cart')) || [];
    let currentUser = null;
    
    // Product database (in a real app, this would come from an API)
    const products = [
        {
            id: 1,
            name: "Blue Dream",
            category: "flowers",
            type: "hybrid",
            price: 55,
            rating: 4.8,
            description: "A sativa-dominant hybrid with sweet berry aroma.",
            image: "fas fa-cannabis",
            badge: "Popular",
            thc: "18-24%",
            cbd: "0.1%"
        },
        {
            id: 2,
            name: "OG Kush",
            category: "flowers",
            type: "hybrid",
            price: 60,
            rating: 4.9,
            description: "Classic strain with earthy pine and sour lemon scent.",
            image: "fas fa-leaf",
            badge: "Premium",
            thc: "19-26%",
            cbd: "0.2%"
        },
        {
            id: 3,
            name: "Sour Diesel",
            category: "flowers",
            type: "sativa",
            price: 50,
            rating: 4.7,
            description: "Fast-acting sativa with energizing effects.",
            image: "fas fa-fire",
            badge: "Best Seller",
            thc: "20-25%",
            cbd: "0.1%"
        },
        {
            id: 4,
            name: "Northern Lights",
            category: "flowers",
            type: "indica",
            price: 65,
            rating: 4.6,
            description: "Pure indica with relaxing full-body effects.",
            image: "fas fa-moon",
            badge: "Award Winning",
            thc: "16-21%",
            cbd: "0.3%"
        },
        {
            id: 5,
            name: "Gummy Bears",
            category: "edibles",
            type: "hybrid",
            price: 35,
            rating: 4.5,
            description: "Mixed fruit flavored gummies, 10mg THC each.",
            image: "fas fa-cookie-bite",
            badge: "New",
            thc: "100mg",
            cbd: "10mg"
        },
        {
            id: 6,
            name: "Live Resin",
            category: "concentrates",
            type: "hybrid",
            price: 70,
            rating: 4.9,
            description: "Full-spectrum extract with rich terpene profile.",
            image: "fas fa-vial",
            badge: "Top Shelf",
            thc: "75-85%",
            cbd: "1-3%"
        },
        {
            id: 7,
            name: "Glass Pipe",
            category: "accessories",
            type: "accessory",
            price: 45,
            rating: 4.4,
            description: "Hand-blown glass pipe with intricate design.",
            image: "fas fa-tools",
            badge: "Sale",
            thc: "N/A",
            cbd: "N/A"
        },
        {
            id: 8,
            name: "Vape Cartridge",
            category: "concentrates",
            type: "hybrid",
            price: 55,
            rating: 4.7,
            description: "510-thread cartridge with premium oil.",
            image: "fas fa-wind",
            badge: "Disposable",
            thc: "85-90%",
            cbd: "0.5%"
        }
    ];
    
    // Initialize application
    function init() {
        console.log('GreenLeaf App Initialized');
        
        // Check age verification
        if (!localStorage.getItem('age_verified')) {
            showAgeVerification();
        } else {
            hideLoadingScreen();
        }
        
        // Initialize cart
        updateCartCount();
        
        // Initialize event listeners
        setupEventListeners();
        
        // Load products if on products page
        if (document.querySelector('.products-grid')) {
            loadProducts();
            setupFiltering();
        }
        
        // Initialize carousel if exists
        if (document.querySelector('.testimonial-carousel')) {
            initCarousel();
        }
        
        // Initialize cart page if exists
        if (document.querySelector('.cart-items')) {
            loadCartPage();
        }
        
        // Setup back to top button
        setupBackToTop();
        
        // Setup newsletter form
        setupNewsletter();
        
        // Setup scroll animations
        setupScrollAnimations();
    }
    
   // Age verification with sessionStorage instead of localStorage
function showAgeVerification() {
    const modal = document.getElementById('ageVerification');
    if (modal) {
        // Use sessionStorage which only lasts for the session
        if (!sessionStorage.getItem('age_verified')) {
            modal.style.display = 'flex';
            
            document.getElementById('confirmAge').addEventListener('click', () => {
                // Store in sessionStorage instead of localStorage
                sessionStorage.setItem('age_verified', 'true');
                hideAgeModal();
                hideLoadingScreen();
            });
            
            document.getElementById('declineAge').addEventListener('click', () => {
                // Redirect to a safe page
                window.location.href = 'https://www.samhsa.gov/';
            });
        } else {
            // Already verified in this session
            hideAgeModal();
            hideLoadingScreen();
        }
    }
}

function hideAgeModal() {
    const modal = document.getElementById('ageVerification');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}
    
    // Loading screen
    function hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }
    
    // Cart functionality
    function addToCart(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                ...product,
                quantity: quantity
            });
        }
        
        saveCart();
        updateCartCount();
        showCartNotification();
        
        // Update cart page if open
        if (document.querySelector('.cart-items')) {
            loadCartPage();
        }
    }
    
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartCount();
        
        if (document.querySelector('.cart-items')) {
            loadCartPage();
        }
    }
    
    function updateQuantity(productId, quantity) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                removeFromCart(productId);
            } else {
                item.quantity = quantity;
                saveCart();
            }
        }
        
        if (document.querySelector('.cart-items')) {
            loadCartPage();
        }
    }
    
    function saveCart() {
        localStorage.setItem('greenleaf_cart', JSON.stringify(cart));
    }
    
    function getCartTotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    function updateCartCount() {
        const countElements = document.querySelectorAll('.cart-count');
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        
        countElements.forEach(el => {
            el.textContent = totalItems;
        });
    }
    
    function showCartNotification() {
        const notification = document.getElementById('cartNotification');
        if (notification) {
            notification.classList.add('show');
            
            // Auto hide after 3 seconds
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
            
            // Close button
            notification.querySelector('.close-notification').addEventListener('click', () => {
                notification.classList.remove('show');
            });
        }
    }
    
    // Product loading and filtering
    function loadProducts(filter = 'all') {
        const container = document.querySelector('.products-grid');
        if (!container) return;
        
        let filteredProducts = products;
        
        if (filter !== 'all') {
            filteredProducts = products.filter(product => product.category === filter);
        }
        
        container.innerHTML = filteredProducts.map(product => `
            <div class="product-card" data-category="${product.category}" data-type="${product.type}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-image">
                    <i class="${product.image}"></i>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-meta">
                        <div class="product-details">
                            <span class="thc-label">THC: ${product.thc}</span>
                            <span class="cbd-label">CBD: ${product.cbd}</span>
                        </div>
                        <div class="product-rating">
                            ${getRatingStars(product.rating)}
                        </div>
                    </div>
                    <div class="product-price">$${product.price}</div>
                    <div class="product-actions">
                        <button class="add-to-cart" onclick="GreenLeafApp.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                        <button class="view-details" onclick="window.location.href='products.html?id=${product.id}'">
                            <i class="fas fa-eye"></i> Details
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function getRatingStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
        
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (halfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }
    
    function setupFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Load filtered products
                const filter = button.getAttribute('data-filter');
                loadProducts(filter);
            });
        });
    }
    
    // Testimonial carousel
    function initCarousel() {
        const track = document.querySelector('.testimonial-track');
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        function goToSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            
            currentSlide = index;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
            
            // Update slides
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === currentSlide);
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });
        
        // Auto slide every 5 seconds
        setInterval(() => goToSlide(currentSlide + 1), 5000);
    }
    
    // Cart page
    function loadCartPage() {
        const container = document.querySelector('.cart-items');
        const summaryContainer = document.querySelector('.cart-summary');
        
        if (!container || !summaryContainer) return;
        
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started!</p>
                    <a href="products.html" class="btn">Browse Products</a>
                </div>
            `;
            return;
        }
        
        // Render cart items
        container.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <i class="${item.image}"></i>
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <div class="cart-item-price">$${item.price}</div>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn minus" onclick="GreenLeafApp.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" onclick="GreenLeafApp.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
                <button class="remove-item" onclick="GreenLeafApp.removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        
        // Render summary
        const subtotal = getCartTotal();
        const tax = subtotal * 0.1; // 10% tax
        const shipping = subtotal > 100 ? 0 : 15;
        const total = subtotal + tax + shipping;
        
        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-item">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Tax (10%)</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-item summary-total">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn checkout-btn" onclick="checkout()">
                <i class="fas fa-lock"></i> Proceed to Checkout
            </button>
            <p class="cart-note">Free shipping on orders over $100</p>
        `;
    }
    
    // Checkout simulation
    function checkout() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // In a real app, this would redirect to a payment processor
        alert('Checkout functionality would be implemented with a payment gateway like Stripe.');
        console.log('Checkout process started:', cart);
    }
    
    // Back to top functionality
    function setupBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        
        if (backToTopBtn) {
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });
            
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    // Newsletter subscription
    function setupNewsletter() {
        const form = document.getElementById('newsletterForm');
        const successMsg = document.getElementById('newsletterSuccess');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const email = form.querySelector('input[type="email"]').value;
                const consent = form.querySelector('input[type="checkbox"]').checked;
                
                if (!consent) {
                    alert('You must agree to receive emails (and be 21+) to subscribe.');
                    return;
                }
                
                // In a real app, you would send this to a server
                console.log('Newsletter subscription:', email);
                
                // Show success message
                if (successMsg) {
                    successMsg.style.display = 'block';
                    form.style.display = 'none';
                    
                    // Reset form after 5 seconds
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                        form.style.display = 'block';
                        form.reset();
                    }, 5000);
                }
            });
        }
    }
    
    // Scroll animations
    function setupScrollAnimations() {
        // Add scroll-triggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);
        
        // Observe elements for scroll animations
        document.querySelectorAll('.product-card, .strain-type, .testimonial-slide').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Setup all event listeners
    function setupEventListeners() {
        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                menuToggle.querySelector('i').classList.toggle('fa-bars');
                menuToggle.querySelector('i').classList.toggle('fa-times');
            });
        }
        
        // Search toggle
        const searchToggle = document.getElementById('searchToggle');
        const searchBox = document.getElementById('searchBox');
        
        if (searchToggle && searchBox) {
            searchToggle.addEventListener('click', () => {
                searchBox.classList.toggle('active');
            });
            
            // Close search when clicking outside
            document.addEventListener('click', (e) => {
                if (!searchToggle.contains(e.target) && !searchBox.contains(e.target)) {
                    searchBox.classList.remove('active');
                }
            });
        }
        
        // Product search
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                console.log('Searching for:', searchTerm);
                // In a full implementation, this would filter products
            });
        }
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    // Add this to hide loading screen properly
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            document.body.classList.add('loaded');
        }, 500);
    }
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // Show age verification if needed
    showAgeVerification();
    
    // If already verified, hide loading immediately
    if (sessionStorage.getItem('age_verified')) {
        hideLoadingScreen();
    }
    
    // Rest of your initialization...
    GreenLeafApp.init();
});
    // Public API
    return {
        init: init,
        addToCart: addToCart,
        removeFromCart: removeFromCart,
        updateQuantity: updateQuantity,
        getCartTotal: getCartTotal,
        updateCartCount: updateCartCount,
        products: products,
        cart: () => cart
    };
})();

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', GreenLeafApp.init);