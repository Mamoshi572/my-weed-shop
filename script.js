// ========================================
// GREENLEAF KE - COMPLETE CANNABIS E-COMMERCE
// Full Product Database | All Strains | M-Pesa Integration
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌿 GreenLeaf KE - Fully Loaded');
    checkAgeVerification();
    setTimeout(() => GreenLeafApp.init(), 100);
});

// Age verification function
function checkAgeVerification() {
    const ageModal = document.getElementById('ageVerification');
    if (sessionStorage.getItem('age_verified') === 'true') {
        if (ageModal) ageModal.style.display = 'none';
        hideLoadingScreen();
        return true;
    }
    
    if (ageModal) {
        ageModal.style.display = 'flex';
        const confirmBtn = document.getElementById('confirmAge');
        const declineBtn = document.getElementById('declineAge');
        
        if (confirmBtn) {
            const newConfirmBtn = confirmBtn.cloneNode(true);
            confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
            newConfirmBtn.addEventListener('click', () => {
                sessionStorage.setItem('age_verified', 'true');
                ageModal.style.opacity = '0';
                setTimeout(() => {
                    ageModal.style.display = 'none';
                    hideLoadingScreen();
                    GreenLeafApp.init();
                }, 300);
            });
        }
        
        if (declineBtn) {
            const newDeclineBtn = declineBtn.cloneNode(true);
            declineBtn.parentNode.replaceChild(newDeclineBtn, declineBtn);
            newDeclineBtn.addEventListener('click', () => {
                window.location.href = 'https://www.samhsa.gov/';
            });
        }
    }
    return false;
}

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

// Main Application Module
const GreenLeafApp = (function() {
    // Cart data
    let cart = JSON.parse(localStorage.getItem('greenleaf_cart_ke')) || [];
    
    // ========== COMPLETE PRODUCT DATABASE ==========
    const products = [
        // ===== INDICA STRAINS =====
        {
            id: 1, name: "Northern Lights 🌙", category: "flowers", type: "indica",
            price: 6500, rating: 4.9, thc: "18-22%", cbd: "0.3%",
            description: "Legendary pure indica with relaxing full-body effects. Sweet, spicy aroma.",
            shengDesc: "Umelala vibaya? Hii itakufanya usingizi uwe tamu kama mtoto.",
            image: "fas fa-moon", badge: "Best Seller 🔥", effects: ["Relaxed", "Sleepy", "Happy"],
            flavors: ["Sweet", "Spicy", "Earthy"], labTested: true
        },
        {
            id: 2, name: "Granddaddy Purple 💜", category: "flowers", type: "indica",
            price: 7000, rating: 4.8, thc: "20-24%", cbd: "0.2%",
            description: "Famous purple strain with grape and berry flavors. Perfect for evening relaxation.",
            shengDesc: "Hii ni kwa wale wanataka kusota vizuri. Grape flavor iko poa!",
            image: "fas fa-cannabis", badge: "Premium 👑", effects: ["Relaxed", "Euphoric", "Sleepy"],
            flavors: ["Grape", "Berry", "Sweet"], labTested: true
        },
        {
            id: 3, name: "Bubba Kush 🍪", category: "flowers", type: "indica",
            price: 6200, rating: 4.7, thc: "19-23%", cbd: "0.2%",
            description: "Heavy-hitting indica with chocolate and coffee notes. Deep relaxation.",
            shengDesc: "Kama unataka kusota heavy, hii ndio solution. Chocolate flavor!",
            image: "fas fa-leaf", badge: "Popular 💚", effects: ["Relaxed", "Hungry", "Sleepy"],
            flavors: ["Chocolate", "Coffee", "Earthy"], labTested: true
        },
        {
            id: 4, name: "Purple Kush 💜", category: "flowers", type: "indica",
            price: 6800, rating: 4.8, thc: "17-22%", cbd: "0.3%",
            description: "Sweet, earthy indica with powerful body effects. California classic.",
            shengDesc: "Hii strain ni moto! Body high iko next level.",
            image: "fas fa-cannabis", badge: "Top Rated ⭐", effects: ["Relaxed", "Calm", "Happy"],
            flavors: ["Sweet", "Earthy", "Berry"], labTested: true
        },
        {
            id: 5, name: "Afghan Kush 🏔️", category: "flowers", type: "indica",
            price: 5900, rating: 4.6, thc: "20-25%", cbd: "0.1%",
            description: "Pure indica from the mountains of Afghanistan. Earthy, pine aroma.",
            shengDesc: "Original kush from the mountains. Pure quality!",
            image: "fas fa-mountain", badge: "Classic", effects: ["Relaxed", "Sedated", "Happy"],
            flavors: ["Earthy", "Pine", "Spicy"], labTested: true
        },
        
        // ===== SATIVA STRAINS =====
        {
            id: 6, name: "Sour Diesel ⛽", category: "flowers", type: "sativa",
            price: 5800, rating: 4.9, thc: "20-25%", cbd: "0.1%",
            description: "Fast-acting sativa with diesel-like aroma. Energizing and creative.",
            shengDesc: "Unataka energy ya kazi? Hii itakupa moto wa kutosha!",
            image: "fas fa-fire", badge: "Best Seller 🔥", effects: ["Energetic", "Creative", "Uplifted"],
            flavors: ["Diesel", "Pungent", "Citrus"], labTested: true
        },
        {
            id: 7, name: "Green Crack 💚", category: "flowers", type: "sativa",
            price: 5500, rating: 4.7, thc: "18-22%", cbd: "0.1%",
            description: "Mango-flavored sativa with intense energy and focus. Great for daytime.",
            shengDesc: "Green Crack inakupa energy ya kufanya kazi nzima!",
            image: "fas fa-leaf", badge: "Energy Boost ⚡", effects: ["Energetic", "Focused", "Happy"],
            flavors: ["Mango", "Citrus", "Sweet"], labTested: true
        },
        {
            id: 8, name: "Jack Herer 🌟", category: "flowers", type: "sativa",
            price: 7200, rating: 4.9, thc: "18-23%", cbd: "0.2%",
            description: "Award-winning sativa with clear-headed, creative effects. Spicy, pine aroma.",
            shengDesc: "Creative vibes only! Perfect for artists and musicians.",
            image: "fas fa-star", badge: "Award Winner 🏆", effects: ["Creative", "Focused", "Happy"],
            flavors: ["Pine", "Spicy", "Citrus"], labTested: true
        },
        {
            id: 9, name: "Durban Poison ☠️", category: "flowers", type: "sativa",
            price: 6400, rating: 4.8, thc: "19-24%", cbd: "0.1%",
            description: "Pure sativa from South Africa. Sweet, earthy aroma with uplifting effects.",
            shengDesc: "African original! Pure energy and focus.",
            image: "fas fa-cannabis", badge: "African Pride 🌍", effects: ["Energetic", "Uplifted", "Focused"],
            flavors: ["Sweet", "Earthy", "Pine"], labTested: true
        },
        {
            id: 10, name: "Strawberry Cough 🍓", category: "flowers", type: "sativa",
            price: 6200, rating: 4.7, thc: "17-21%", cbd: "0.2%",
            description: "Sweet strawberry-flavored sativa with euphoric, social effects.",
            shengDesc: "Strawberry flavor iko tamu! Social vibes tu.",
            image: "fas fa-cannabis", badge: "Flavor King 👑", effects: ["Euphoric", "Social", "Creative"],
            flavors: ["Strawberry", "Sweet", "Berry"], labTested: true
        },
        
        // ===== HYBRID STRAINS =====
        {
            id: 11, name: "Blue Dream 🌊", category: "flowers", type: "hybrid",
            price: 5500, rating: 4.9, thc: "18-24%", cbd: "0.2%",
            description: "Balanced hybrid with sweet berry aroma. Perfect for any time of day.",
            shengDesc: "Hii ni moto! Balance ya mind and body iko poa.",
            image: "fas fa-cannabis", badge: "Popular 🔥", effects: ["Relaxed", "Creative", "Happy"],
            flavors: ["Berry", "Sweet", "Blueberry"], labTested: true
        },
        {
            id: 12, name: "OG Kush 💪", category: "flowers", type: "hybrid",
            price: 6000, rating: 4.9, thc: "19-26%", cbd: "0.2%",
            description: "Classic strain with earthy pine and sour lemon scent. Heavy effects.",
            shengDesc: "Kama unataka kusota vibaya, hii ndio solution.",
            image: "fas fa-leaf", badge: "Premium 👑", effects: ["Relaxed", "Euphoric", "Sleepy"],
            flavors: ["Pine", "Lemon", "Earthy"], labTested: true
        },
        {
            id: 13, name: "Pineapple Express 🍍", category: "flowers", type: "hybrid",
            price: 5800, rating: 4.8, thc: "18-22%", cbd: "0.2%",
            description: "Tropical flavors with balanced effects. Made famous by the movie.",
            shengDesc: "Fresh kama mananasi. Utapenda taste na effects!",
            image: "fas fa-cannabis", badge: "Movie Star 🎬", effects: ["Happy", "Energetic", "Creative"],
            flavors: ["Pineapple", "Sweet", "Tropical"], labTested: true
        },
        {
            id: 14, name: "Wedding Cake 🎂", category: "flowers", type: "hybrid",
            price: 7200, rating: 4.9, thc: "20-25%", cbd: "0.1%",
            description: "Sweet, creamy hybrid with potent effects. Vanilla and pepper notes.",
            shengDesc: "Sweet like cake! Effects ikaa heavy poa.",
            image: "fas fa-cake-candles", badge: "Luxury ✨", effects: ["Relaxed", "Happy", "Euphoric"],
            flavors: ["Vanilla", "Sweet", "Pepper"], labTested: true
        },
        {
            id: 15, name: "Girl Scout Cookies 🍪", category: "flowers", type: "hybrid",
            price: 7500, rating: 5.0, thc: "21-28%", cbd: "0.1%",
            description: "Legendary hybrid with sweet, earthy aroma. Potent and long-lasting.",
            shengDesc: "The GOAT! Hii strain ni legendary. Utarudi tena!",
            image: "fas fa-cookie-bite", badge: "Legendary 👑", effects: ["Euphoric", "Relaxed", "Creative"],
            flavors: ["Sweet", "Earthy", "Mint"], labTested: true
        },
        
        // ===== EDIBLES =====
        {
            id: 16, name: "Gummy Bears 🍬", category: "edibles", type: "hybrid",
            price: 3500, rating: 4.6, thc: "100mg", cbd: "10mg",
            description: "Mixed fruit flavored gummies. 10mg THC per piece. 10 pieces per pack.",
            shengDesc: "Vitu vya kula kama pipi, but usidanganyike. Start with half!",
            image: "fas fa-candy-cane", badge: "Best Seller 🔥", effects: ["Relaxed", "Happy", "Sleepy"],
            flavors: ["Mixed Fruit", "Sweet"], labTested: true
        },
        {
            id: 17, name: "Chocolate Brownies 🍫", category: "edibles", type: "indica",
            price: 4000, rating: 4.7, thc: "125mg", cbd: "5mg",
            description: "Delicious chocolate brownies. 25mg THC per brownie. 5 pack.",
            shengDesc: "Unataka kula kitu tamu? Hizi brownies ni moto!",
            image: "fas fa-cookie-bite", badge: "Yummy 😋", effects: ["Relaxed", "Sleepy", "Hungry"],
            flavors: ["Chocolate", "Sweet"], labTested: true
        },
        {
            id: 18, name: "Sour Gummies 🍋", category: "edibles", type: "sativa",
            price: 3800, rating: 4.5, thc: "100mg", cbd: "5mg",
            description: "Sour fruit gummies with energizing effects. Perfect for daytime.",
            shengDesc: "Sour taste, but effects ikaa poa. Energy boost!",
            image: "fas fa-candy-cane", badge: "New 🆕", effects: ["Energetic", "Creative", "Happy"],
            flavors: ["Sour", "Citrus"], labTested: true
        },
        {
            id: 19, name: "Caramel Hard Candies 🍯", category: "edibles", type: "hybrid",
            price: 3200, rating: 4.4, thc: "75mg", cbd: "25mg",
            description: "Buttery caramel candies. 15mg THC + 5mg CBD each. 5 pack.",
            shengDesc: "CBD balance inakaa poa. Relaxation without too much high.",
            image: "fas fa-candy-cane", badge: "CBD Rich 💚", effects: ["Relaxed", "Calm", "Balanced"],
            flavors: ["Caramel", "Buttery"], labTested: true
        },
        
        // ===== CONCENTRATES =====
        {
            id: 20, name: "Live Resin 💎", category: "concentrates", type: "hybrid",
            price: 7000, rating: 4.9, thc: "75-85%", cbd: "1-3%",
            description: "Full-spectrum extract with rich terpene profile. High potency.",
            shengDesc: "Hii ni kwa wale wanajua. High-end kabisa!",
            image: "fas fa-vial", badge: "Top Shelf ⭐", effects: ["Potent", "Intense", "Long-lasting"],
            flavors: ["Terpy", "Full-spectrum"], labTested: true
        },
        {
            id: 21, name: "Vape Cartridge 💨", category: "concentrates", type: "hybrid",
            price: 5500, rating: 4.7, thc: "85-90%", cbd: "0.5%",
            description: "510-thread cartridge with premium CO2 oil. Discreet and potent.",
            shengDesc: "Unataka kuvuta bila stress? Hii ndio solution.",
            image: "fas fa-wind", badge: "Portable 📱", effects: ["Fast-acting", "Clean", "Potent"],
            flavors: ["Strain-specific"], labTested: true
        },
        {
            id: 22, name: "Shatter 💎", category: "concentrates", type: "hybrid",
            price: 7500, rating: 4.8, thc: "80-88%", cbd: "0.5%",
            description: "Golden, glass-like concentrate with high terpene content.",
            shengDesc: "Pure gold! Potency iko juu sana.",
            image: "fas fa-gem", badge: "Premium 💎", effects: ["Intense", "Potent", "Clean"],
            flavors: ["Strain-specific"], labTested: true
        },
        
        // ===== ACCESSORIES =====
        {
            id: 23, name: "Glass Pipe 🎨", category: "accessories", type: "accessory",
            price: 4500, rating: 4.5, thc: "N/A", cbd: "N/A",
            description: "Hand-blown glass pipe with intricate design. Durable and stylish.",
            shengDesc: "Accessory ya kuvutia. Design iko poa!",
            image: "fas fa-tools", badge: "Limited", effects: ["N/A"], flavors: ["N/A"], labTested: false
        },
        {
            id: 24, name: "Grinder 4-Piece 🌀", category: "accessories", type: "accessory",
            price: 2800, rating: 4.6, thc: "N/A", cbd: "N/A",
            description: "Premium aluminum grinder with pollen catcher. Magnetic lid.",
            shengDesc: "Kusaga maua inakuwa easy. Pollen catcher iko!",
            image: "fas fa-tools", badge: "Must Have ✅", effects: ["N/A"], flavors: ["N/A"], labTested: false
        },
        {
            id: 25, name: "Rolling Papers Kit 📜", category: "accessories", type: "accessory",
            price: 1500, rating: 4.4, thc: "N/A", cbd: "N/A",
            description: "Premium rolling papers + filters + rolling tray. 50 papers included.",
            shengDesc: "Kwa wale wanapenda kuvuta rolled. Complete kit!",
            image: "fas fa-scroll", badge: "Value Pack 💰", effects: ["N/A"], flavors: ["N/A"], labTested: false
        },
        {
            id: 26, name: "Storage Jar 🔒", category: "accessories", type: "accessory",
            price: 1800, rating: 4.7, thc: "N/A", cbd: "N/A",
            description: "UV-protected glass jar with humidity pack. Keeps flowers fresh.",
            shengDesc: "Keep your maua fresh for longer. Airtight and smell-proof!",
            image: "fas fa-jar", badge: "Essential", effects: ["N/A"], flavors: ["N/A"], labTested: false
        },
        {
            id: 27, name: "Dab Rig 🔥", category: "accessories", type: "accessory",
            price: 8500, rating: 4.8, thc: "N/A", cbd: "N/A",
            description: "Premium glass dab rig with quartz banger. For concentrates.",
            shengDesc: "Kwa wale wanapenda concentrates. Quality glass!",
            image: "fas fa-fire", badge: "Premium 🔥", effects: ["N/A"], flavors: ["N/A"], labTested: false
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
    
    function getEffectsBadges(effects) {
        if (!effects || effects[0] === 'N/A') return '';
        return `<div class="effects-badges">
            ${effects.map(e => `<span class="effect-badge">${e}</span>`).join('')}
        </div>`;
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
    
    // Load Products with Enhanced Display
    function loadProducts(filter = 'all', type = 'all') {
        const container = document.getElementById('productsGrid');
        if (!container) return;
        
        let filtered = products;
        if (filter !== 'all') {
            filtered = filtered.filter(p => p.category === filter);
        }
        if (type !== 'all') {
            filtered = filtered.filter(p => p.type === type);
        }
        
        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-leaf"></i>
                    <h3>No products found</h3>
                    <p>Try a different filter or check back soon!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = filtered.map(product => `
            <div class="product-card" data-category="${product.category}" data-type="${product.type}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-image">
                    <i class="${product.image}"></i>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <p class="sheng-tagline">💚 "${product.shengDesc}"</p>
                    ${getEffectsBadges(product.effects)}
                    <div class="product-meta">
                        <div class="product-details">
                            <span class="thc-label">THC: ${product.thc}</span>
                            <span class="cbd-label">CBD: ${product.cbd}</span>
                        </div>
                        <div class="product-rating">${getRatingStars(product.rating)} (${product.rating})</div>
                    </div>
                    <div class="product-price">${formatKES(product.price)}</div>
                    <div class="product-actions">
                        <button class="add-to-cart" onclick="GreenLeafApp.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Weka Cart
                        </button>
                        <button class="quick-view" onclick="quickView(${product.id})">
                            <i class="fas fa-eye"></i> Quick View
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Quick View Modal
    window.quickView = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.innerHTML = `
            <div class="quick-view-content">
                <button class="quick-view-close">&times;</button>
                <div class="quick-view-grid">
                    <div class="quick-view-image">
                        <i class="${product.image}" style="font-size: 6rem;"></i>
                    </div>
                    <div class="quick-view-info">
                        <h2>${product.name}</h2>
                        <div class="product-rating">${getRatingStars(product.rating)} (${product.rating})</div>
                        <p class="quick-view-desc">${product.description}</p>
                        <p class="quick-view-sheng">💚 "${product.shengDesc}"</p>
                        <div class="quick-view-details">
                            <div><strong>THC:</strong> ${product.thc}</div>
                            <div><strong>CBD:</strong> ${product.cbd}</div>
                            <div><strong>Effects:</strong> ${product.effects?.join(', ') || 'N/A'}</div>
                            <div><strong>Flavors:</strong> ${product.flavors?.join(', ') || 'N/A'}</div>
                            <div><strong>Lab Tested:</strong> ${product.labTested ? '✅ Yes' : 'N/A'}</div>
                        </div>
                        <div class="quick-view-price">${formatKES(product.price)}</div>
                        <button class="btn-primary" onclick="GreenLeafApp.addToCart(${product.id}); document.querySelector('.quick-view-modal').remove();">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.querySelector('.quick-view-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    };
    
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
                    <a href="products.html" class="btn-primary">Browse Products</a>
                </div>
            `;
            summary.innerHTML = '';
            return;
        }
        
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description.substring(0, 60)}...</p>
                    <div class="cart-item-price">${formatKES(item.price)} each</div>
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
        const shipping = subtotal > 10000 ? 0 : 500;
        const total = subtotal + tax + shipping;
        
        summary.innerHTML = `
            <h3>Order Summary 🧾</h3>
            <div class="summary-item"><span>Subtotal</span><span>${formatKES(subtotal)}</span></div>
            <div class="summary-item"><span>Tax (10%)</span><span>${formatKES(tax)}</span></div>
            <div class="summary-item"><span>Shipping 🚚</span><span>${shipping === 0 ? 'FREE' : formatKES(shipping)}</span></div>
            <div class="summary-total"><span>Total 💰</span><span>${formatKES(total)}</span></div>
            <button class="btn-primary" onclick="GreenLeafApp.checkout()">Proceed to Checkout</button>
            <p class="cart-note">💚 Free shipping on orders over KES 10,000</p>
            <p class="cart-note">🚚 Delivery: 1-3 days (Nairobi) | 3-5 days (Other towns)</p>
        `;
    }
    
    // M-Pesa Integration
    let countdownInterval, currentOrderNumber;
    
    function getDeliveryFee() {
        const selected = document.querySelector('input[name="delivery"]:checked');
        return selected && selected.value === 'other' ? 500 : 0;
    }
    
    function checkout() {
        if (cart.length === 0) {
            alert('Cart yako iko empty! Weka bidhaa kwanza.');
            return;
        }
        
        const subtotal = getCartTotal();
        const tax = subtotal * 0.1;
        const shipping = getDeliveryFee();
        const total = subtotal + tax + shipping;
        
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
        
        const loading = document.createElement('div');
        loading.className = 'loading-overlay';
        loading.innerHTML = '<div><i class="fas fa-spinner fa-pulse fa-3x"></i><p>Processing payment... Inangojea M-Pesa confirmation</p></div>';
        document.body.appendChild(loading);
        
        setTimeout(() => {
            loading.remove();
            document.getElementById('mpesaModal').classList.remove('active');
            clearInterval(countdownInterval);
            showSuccessModal();
            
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
    
    // Filter by strain type
    function filterByType(type) {
        loadProducts('all', type);
        document.querySelectorAll('.strain-filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.type === type);
        });
    }
    
    // Carousel
    function initCarousel() {
        const track = document.getElementById('testimonialTrack');
        const slides = document.querySelectorAll('.testimonial-card');
        const prev = document.querySelector('.carousel-btn.prev');
        const next = document.querySelector('.carousel-btn.next');
        const dotsContainer = document.getElementById('carouselDots');
        
        if (!track || slides.length === 0) return;
        
        let current = 0;
        const total = slides.length;
        
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            for (let i = 0; i < total; i++) {
                const dot = document.createElement('span');
                dot.className = 'dot' + (i === 0 ? ' active' : '');
                dot.onclick = () => goToSlide(i);
                dotsContainer.appendChild(dot);
            }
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
    
    // Event Listeners
    function setupEventListeners() {
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        if (menuToggle && navLinks) {
            menuToggle.onclick = () => navLinks.classList.toggle('active');
        }
        
        const searchToggle = document.getElementById('searchToggle');
        const searchBox = document.getElementById('searchBox');
        if (searchToggle && searchBox) {
            searchToggle.onclick = () => searchBox.classList.toggle('active');
            const searchClose = document.getElementById('searchCloseBtn');
            if (searchClose) searchClose.onclick = () => searchBox.classList.remove('active');
        }
        
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function(e) {
                const term = e.target.value.toLowerCase();
                const productCards = document.querySelectorAll('.product-card');
                productCards.forEach(card => {
                    const text = card.textContent.toLowerCase();
                    card.style.display = text.includes(term) || !term ? 'block' : 'none';
                });
            });
        }
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                loadProducts(btn.dataset.filter, 'all');
            };
        });
        
        const backBtn = document.getElementById('backToTop');
        if (backBtn) {
            window.onscroll = () => backBtn.classList.toggle('visible', window.scrollY > 300);
            backBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.onsubmit = (e) => {
                e.preventDefault();
                const success = document.getElementById('newsletterSuccess');
                if (success) {
                    success.style.display = 'block';
                    newsletterForm.reset();
                    setTimeout(() => success.style.display = 'none', 5000);
                }
            };
        }
        
        document.getElementById('confirmPayment')?.addEventListener('click', confirmPayment);
        document.getElementById('cancelPayment')?.addEventListener('click', cancelPayment);
        document.getElementById('closeSuccess')?.addEventListener('click', () => {
            document.getElementById('successModal')?.classList.remove('active');
            window.location.href = 'products.html';
        });
        
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.onclick = () => btn.closest('.modal')?.classList.remove('active');
        });
        
        document.querySelectorAll('.delivery-option').forEach(opt => {
            opt.onclick = function() {
                document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('selected'));
                this.classList.add('selected');
                const radio = this.querySelector('input');
                if (radio) radio.checked = true;
            };
        });
        
        const whatsappBtn = document.getElementById('whatsappFloat');
        if (whatsappBtn) {
            whatsappBtn.onclick = () => {
                window.open('https://wa.me/254700123456?text=Hujambo!%20I%20need%20help%20with%20an%20order%20from%20GreenLeaf%20KE.', '_blank');
            };
        }
        
        // Strain filter buttons
        document.querySelectorAll('.strain-filter-btn')?.forEach(btn => {
            btn.onclick = () => filterByType(btn.dataset.type);
        });
    }
    
    // Initialize
    function init() {
        console.log('🌿 GreenLeaf KE - Fully Functional Cannabis E-Commerce');
        console.log(`📦 ${products.length} products available`);
        updateCartCount();
        setupEventListeners();
        
        if (document.getElementById('productsGrid')) {
            loadProducts('all', 'all');
        }
        if (document.querySelector('.cart-items')) {
            loadCartPage();
        }
        
        initCarousel();
        
        if (sessionStorage.getItem('age_verified') === 'true') {
            hideLoadingScreen();
        }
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