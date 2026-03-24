// ========================================
// GREENLEAF KE - COMPLETE JAVASCRIPT
// Kenyan Edition with M-Pesa Integration
// ========================================

// Main Application
const GreenLeafApp = (function() {
    // Cart Management
    let cart = JSON.parse(localStorage.getItem('greenleaf_cart_ke')) || [];
    
    // Product Database with KES Prices
    const products = [
        {
            id: 1, name: "Blue Dream 🌊", category: "flowers", type: "hybrid",
            price: 5500, rating: 4.8,
            description: "Sativa-dominant hybrid with sweet berry aroma.",
            shengDesc: "Hii ni moto! Ukivuta utajua maana ya kuelea.",
            image: "fas fa-cannabis", badge: "Popular 🔥",
            thc: "18-24%", cbd: "0.1%"
        },
        {
            id: 2, name: "OG Kush 💪", category: "flowers", type: "hybrid",
            price: 6000, rating: 4.9,
            description: "Classic strain with earthy pine and sour lemon scent.",
            shengDesc: "Kama unataka kusota vibaya, hii ndio solution.",
            image: "fas fa-leaf", badge: "Premium 👑",
            thc: "19-26%", cbd: "0.2%"
        },
        {
            id: 3, name: "Sour Diesel ⛽", category: "flowers", type: "sativa",
            price: 5000, rating: 4.7,
            description: "Fast-acting sativa with energizing effects.",
            shengDesc: "Unataka kufanya kazi? Hii itakupa moto wa kutosha.",
            image: "fas fa-fire", badge: "Best Seller 💚",
            thc: "20-25%", cbd: "0.1%"
        },
        {
            id: 4, name: "Northern Lights 🌙", category: "flowers", type: "indica",
            price: 6500, rating: 4.6,
            description: "Pure indica with relaxing full-body effects.",
            shengDesc: "Umelala vibaya? Hii itakufanya usingizi uwe tamu.",
            image: "fas fa-moon", badge: "Award Winner 🏆",
            thc: "16-21%", cbd: "0.3%"
        },
        {
            id: 5, name: "Gummy Bears 🍬", category: "edibles", type: "hybrid",
            price: 3500, rating: 4.5,
            description: "Mixed fruit flavored gummies, 10mg THC each.",
            shengDesc: "Vitu vya kula kama pipi, but usidanganyike.",
            image: "fas fa-cookie-bite", badge: "New 🆕",
            thc: "100mg", cbd: "10mg"
        },
        {
            id: 6, name: "Live Resin 💎", category: "concentrates", type: "hybrid",
            price: 7000, rating: 4.9,
            description: "Full-spectrum extract with rich terpene profile.",
            shengDesc: "Hii ni kwa wale wanajua. High-end kabisa.",
            image: "fas fa-vial", badge: "Top Shelf ⭐",
            thc: "75-85%", cbd: "1-3%"
        },
        {
            id: 7, name: "Glass Pipe 🎨", category: "accessories", type: "accessory",
            price: 4500, rating: 4.4,
            description: "Hand-blown glass pipe with intricate design.",
            shengDesc: "Accessory ya kuvutia. Design iko poa.",
            image: "fas fa-tools", badge: "Limited",
            thc: "N/A", cbd: "N/A"
        },
        {
            id: 8, name: "Vape Cartridge 💨", category: "concentrates", type: "hybrid",
            price: 5500, rating: 4.7,
            description: "510-thread cartridge with premium oil.",
            shengDesc: "Unataka kuvuta bila stress? Hii ndio solution.",
            image: "fas fa-wind", badge: "Portable 📱",
            thc: "85-90%", cbd: "0.5%"
        },
        {
            id: 9, name: "Pineapple Express 🍍", category: "flowers", type: "hybrid",
            price: 5800, rating: 4.8,
            description: "Tropical flavors with balanced effects.",
            shengDesc: "Fresh kama mananasi. Utapenda taste.",
            image: "fas fa-cannabis", badge: "Customer Choice",
            thc: "18-22%", cbd: "0.2%"
        },
        {
            id: 10, name: "Brownie Bites 🍫", category: "edibles", type: "indica",
            price: 4000, rating: 4.6,
            description: "Delicious chocolate brownies, 25mg THC each.",
            shengDesc: "Unataka kula kitu tamu? Hizi brownies ni moto.",
            image: "fas fa-cookie-bite", badge: "Yummy 😋",
            thc: "125mg", cbd: "5mg"
        }
    ];
    
    // Helper Functions
    function formatKES(amount) {
        return `KES ${amount.toLocaleString()}`;
    }
    
    function getRatingStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5;
        let stars = '';
        for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
        if (half) stars += '<i class="fas fa-star-half-alt"></i>';
        for (let i = 0; i < 5 - full - (half ? 1 : 0); i++) stars += '<i class="far fa-star"></i>';
        return stars;
    }
    
    // Cart Functions
    function saveCart() {
        localStorage.setItem('greenleaf_cart_ke', JSON.stringify(cart));
    }
    
    function updateCartCount() {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
    }
    
    function getCartTotal() {
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    function showCartNotification() {
        const notif = document.getElementById('cartNotification');
        if (notif) {
            notif.classList.add('show');
            setTimeout(() => notif.classList.remove('show'), 3000);
        }
    }
    
    function addToCart(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }
        
        saveCart();
        updateCartCount();
        showCartNotification();
        if (document.querySelector('.cart-items')) loadCartPage();
    }
    
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartCount();
        if (document.querySelector('.cart-items')) loadCartPage();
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
        if (document.querySelector('.cart-items')) loadCartPage();
    }
    
    // Load Products
    function loadProducts(filter = 'all') {
        const container = document.getElementById('productsGrid');
        if (!container) return;
        
        let filtered = products;
        if (filter !== 'all') filtered = products.filter(p => p.category === filter);
        
        container.innerHTML = filtered.map(product => `
            <div class="product-card" data-category="${product.category}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-image">
                    <i class="${product.image}"></i>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <p class="sheng-tagline">💚 "${product.shengDesc}"</p>
                    <div class="product-meta">
                        <div class="product-details">
                            <span class="thc-label">THC: ${product.thc}</span>
                            <span class="cbd-label">CBD: ${product.cbd}</span>
                        </div>
                        <div class="product-rating">${getRatingStars(product.rating)}</div>
                    </div>
                    <div class="product-price">${formatKES(product.price)}</div>
                    <div class="product-actions">
                        <button class="add-to-cart" onclick="GreenLeafApp.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Weka Cart
                        </button>
                        <button class="view-details" onclick="viewProduct(${product.id})">
                            <i class="fas fa-eye"></i> Angalia
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Load Cart Page
    function loadCartPage() {
        const container = document.querySelector('.cart-items');
        const summary = document.querySelector('.cart-summary');
        if (!container || !summary) return;
        
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Cart yako iko empty 😢</h3>
                    <p>Weka bidhaa kwanza ndo uanze!</p>
                    <a href="products.html" class="btn-primary">Nunua Sasa</a>
                </div>
            `;
            return;
        }
        
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <div class="cart-item-price">${formatKES(item.price)}</div>
                </div>
                <div class="quantity-controls">
                    <button onclick="GreenLeafApp.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="GreenLeafApp.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">${formatKES(item.price * item.quantity)}</div>
                <button class="remove-item" onclick="GreenLeafApp.removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        
        const subtotal = getCartTotal();
        const tax = subtotal * 0.1;
        const shipping = getDeliveryFee();
        const total = subtotal + tax + shipping;
        
        summary.innerHTML = `
            <h3>Order Summary 🧾</h3>
            <div class="summary-item"><span>Subtotal</span><span>${formatKES(subtotal)}</span></div>
            <div class="summary-item"><span>Tax (10%)</span><span>${formatKES(tax)}</span></div>
            <div class="summary-item"><span>Shipping 🚚</span><span>${shipping === 0 ? 'FREE' : formatKES(shipping)}</span></div>
            <div class="summary-total"><span>Total 💰</span><span>${formatKES(total)}</span></div>
            <button class="btn-primary" onclick="GreenLeafApp.checkout()">Checkout Sasa</button>
            <p class="cart-note">💚 Free shipping on orders over KES 10,000</p>
        `;
    }
    
    function getDeliveryFee() {
        const selected = document.querySelector('input[name="delivery"]:checked');
        return selected && selected.value === 'other' ? 500 : 0;
    }
    
    // M-Pesa Integration
    let countdownInterval;
    let currentOrderNumber;
    let currentAmount;
    
    function checkout() {
        if (cart.length === 0) {
            alert('Cart yako iko empty! Weka bidhaa kwanza.');
            return;
        }
        
        const subtotal = getCartTotal();
        const tax = subtotal * 0.1;
        const shipping = getDeliveryFee();
        const total = subtotal + tax + shipping;
        currentAmount = total;
        
        showMpesaModal(total);
    }
    
    function showMpesaModal(amount) {
        const modal = document.getElementById('mpesaModal');
        const amountDisplay = document.getElementById('mpesaAmount');
        const accountSpan = document.getElementById('accountNumber');
        
        currentOrderNumber = 'GLK' + Date.now().toString().slice(-8);
        accountSpan.textContent = currentOrderNumber;
        amountDisplay.textContent = formatKES(amount);
        
        modal.classList.add('active');
        startCountdown(300);
    }
    
    function startCountdown(seconds) {
        const timer = document.getElementById('countdownTimer');
        if (countdownInterval) clearInterval(countdownInterval);
        
        countdownInterval = setInterval(() => {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            timer.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            
            if (seconds <= 0) {
                clearInterval(countdownInterval);
                cancelPayment();
            }
            seconds--;
        }, 1000);
    }
    
    function confirmPayment() {
        const mpesaNumber = document.getElementById('mpesaNumber').value;
        const mpesaRegex = /^(07|01)\d{8}$/;
        
        if (!mpesaRegex.test(mpesaNumber)) {
            alert('Tafadhali ingiza namba sahihi ya M-Pesa (e.g., 0712345678)');
            return;
        }
        
        // Simulate payment processing
        const loading = document.createElement('div');
        loading.className = 'loading-overlay';
        loading.innerHTML = '<div><i class="fas fa-spinner fa-pulse fa-3x"></i><p>Processing payment... Inangojea M-Pesa confirmation</p></div>';
        document.body.appendChild(loading);
        
        setTimeout(() => {
            loading.remove();
            document.getElementById('mpesaModal').classList.remove('active');
            clearInterval(countdownInterval);
            showSuccessModal();
            
            // Clear cart
            cart = [];
            saveCart();
            updateCartCount();
        }, 2000);
    }
    
    function showSuccessModal() {
        const modal = document.getElementById('successModal');
        const orderSpan = document.getElementById('orderNumber');
        const deliverySpan = document.getElementById('deliveryEstimate');
        const selected = document.querySelector('input[name="delivery"]:checked');
        const isNairobi = selected && selected.value === 'nairobi';
        
        orderSpan.textContent = currentOrderNumber;
        deliverySpan.textContent = isNairobi ? '1-2 days' : '3-5 days';
        
        modal.classList.add('active');
    }
    
    function cancelPayment() {
        if (confirm('Cancel payment? Cart yako itasave.')) {
            document.getElementById('mpesaModal').classList.remove('active');
            if (countdownInterval) clearInterval(countdownInterval);
        }
    }
    
    // Event Listeners
    function setupEventListeners() {
        // Mobile menu
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        if (menuToggle && navLinks) {
            menuToggle.onclick = () => navLinks.classList.toggle('active');
        }
        
        // Search
        const searchToggle = document.getElementById('searchToggle');
        const searchBox = document.getElementById('searchBox');
        if (searchToggle && searchBox) {
            searchToggle.onclick = () => searchBox.classList.toggle('active');
            document.getElementById('searchCloseBtn')?.onclick = () => searchBox.classList.remove('active');
        }
        
        // Filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                loadProducts(btn.dataset.filter);
            };
        });
        
        // Back to top
        const backBtn = document.getElementById('backToTop');
        if (backBtn) {
            window.onscroll = () => {
                backBtn.classList.toggle('visible', window.scrollY > 300);
            };
            backBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Newsletter
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.onsubmit = (e) => {
                e.preventDefault();
                const success = document.getElementById('newsletterSuccess');
                success.style.display = 'block';
                newsletterForm.reset();
                setTimeout(() => success.style.display = 'none', 5000);
            };
        }
        
        // M-Pesa modals
        document.getElementById('confirmPayment')?.addEventListener('click', confirmPayment);
        document.getElementById('cancelPayment')?.addEventListener('click', cancelPayment);
        document.getElementById('closeSuccess')?.addEventListener('click', () => {
            document.getElementById('successModal').classList.remove('active');
            window.location.href = 'products.html';
        });
        
        // Close modals on X click
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.onclick = () => btn.closest('.modal').classList.remove('active');
        });
        
        // Delivery option selection
        document.querySelectorAll('.delivery-option').forEach(opt => {
            opt.onclick = function() {
                document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('selected'));
                this.classList.add('selected');
                const radio = this.querySelector('input');
                if (radio) radio.checked = true;
            };
        });
        
        // WhatsApp
        const whatsappBtn = document.getElementById('whatsappFloat');
        if (whatsappBtn) {
            whatsappBtn.onclick = () => {
                window.open('https://wa.me/254700123456?text=Hujambo!%20I%20need%20help%20with%20an%20order%20from%20GreenLeaf%20KE.', '_blank');
            };
        }
        
        // Age verification
        const ageModal = document.getElementById('ageVerification');
        if (ageModal && !sessionStorage.getItem('age_verified')) {
            ageModal.style.display = 'flex';
            document.getElementById('confirmAge').onclick = () => {
                sessionStorage.setItem('age_verified', 'true');
                ageModal.style.opacity = '0';
                setTimeout(() => {
                    ageModal.style.display = 'none';
                    hideLoadingScreen();
                }, 300);
            };
            document.getElementById('declineAge').onclick = () => {
                window.location.href = 'https://www.samhsa.gov/';
            };
        } else if (ageModal) {
            ageModal.style.display = 'none';
            hideLoadingScreen();
        }
        
        // Carousel
        initCarousel();
    }
    
    function hideLoadingScreen() {
        const loading = document.getElementById('loadingScreen');
        if (loading) {
            loading.style.opacity = '0';
            setTimeout(() => {
                loading.style.display = 'none';
                document.body.classList.add('loaded');
            }, 500);
        }
    }
    
    function initCarousel() {
        const track = document.getElementById('testimonialTrack');
        const slides = document.querySelectorAll('.testimonial-card');
        const prev = document.querySelector('.carousel-btn.prev');
        const next = document.querySelector('.carousel-btn.next');
        const dotsContainer = document.getElementById('carouselDots');
        
        if (!track || slides.length === 0) return;
        
        let current = 0;
        const total = slides.length;
        
        // Create dots
        dotsContainer.innerHTML = '';
        for (let i = 0; i < total; i++) {
            const dot = document.createElement('span');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.onclick = () => goToSlide(i);
            dotsContainer.appendChild(dot);
        }
        
        function goToSlide(index) {
            current = (index + total) % total;
            track.style.transform = `translateX(-${current * 100}%)`;
            document.querySelectorAll('.dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === current);
            });
        }
        
        if (prev) prev.onclick = () => goToSlide(current - 1);
        if (next) next.onclick = () => goToSlide(current + 1);
        
        setInterval(() => goToSlide(current + 1), 5000);
    }
    
    function viewProduct(id) {
        window.location.href = `products.html?id=${id}`;
    }
    
    // Initialize
    function init() {
        console.log('🇰🇪 GreenLeaf KE - Kenyan Edition Loaded!');
        updateCartCount();
        setupEventListeners();
        
        if (document.getElementById('productsGrid')) {
            loadProducts('all');
        }
        if (document.querySelector('.cart-items')) {
            loadCartPage();
        }
        
        // Add CSS for loading overlay
        const style = document.createElement('style');
        style.textContent = `
            .loading-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10002;
                color: white;
                text-align: center;
            }
            .loading-overlay div {
                background: var(--bg-card);
                padding: 40px;
                border-radius: 20px;
            }
            .loading-overlay i {
                font-size: 3rem;
                margin-bottom: 20px;
                color: var(--lime-500);
            }
            .cart-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px 0;
                border-bottom: 1px solid rgba(139,92,246,0.2);
                flex-wrap: wrap;
                gap: 16px;
            }
            .cart-item-info {
                flex: 2;
            }
            .quantity-controls {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .quantity-controls button {
                width: 30px;
                height: 30px;
                background: var(--bg-dark);
                border: 1px solid rgba(139,92,246,0.3);
                border-radius: 6px;
                color: white;
                cursor: pointer;
            }
            .remove-item {
                background: none;
                border: none;
                color: var(--coral-500);
                font-size: 1.2rem;
                cursor: pointer;
            }
            .summary-item, .summary-total {
                display: flex;
                justify-content: space-between;
                padding: 12px 0;
                border-bottom: 1px solid rgba(139,92,246,0.2);
            }
            .summary-total {
                font-size: 1.2rem;
                font-weight: bold;
                border-bottom: none;
                margin-top: 12px;
            }
            .cart-note {
                margin-top: 16px;
                font-size: 0.8rem;
                color: var(--text-muted);
                text-align: center;
            }
            .empty-cart {
                text-align: center;
                padding: 60px 20px;
            }
            .empty-cart i {
                font-size: 4rem;
                color: var(--text-muted);
                margin-bottom: 20px;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Public API
    return {
        init,
        addToCart,
        removeFromCart,
        updateQuantity,
        checkout,
        getCartTotal,
        updateCartCount,
        products
    };
})();

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', GreenLeafApp.init);