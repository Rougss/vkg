/**
 * BOUTIQUE BAYA - JavaScript Application
 * HTML/CSS/JS Version
 */

// Application State
const AppState = {
    cart: JSON.parse(localStorage.getItem('boutique-baya-cart') || '[]'),
    favorites: JSON.parse(localStorage.getItem('boutique-baya-favorites') || '[]'),
    theme: localStorage.getItem('boutique-baya-theme') || 'light',
    searchQuery: '',
    selectedCategory: 'all',
    sortBy: 'name'
};

// Mock Product Data
const PRODUCTS = [
    {
        id: "1",
        name: "Perles de Rein Traditionnelles en Pierres Naturelles",
        price: 45.99,
        originalPrice: 59.99,
        image: "assets/images/prayer-beads.jpg",
        category: "Perles de Rein",
        isNew: true,
        description: "Perles artisanales en pierres naturelles, parfaites pour la méditation et le bien-être spirituel."
    },
    {
        id: "2",
        name: "Brume Apaisante Rose & Lavande",
        price: 32.50,
        image: "assets/images/aromatic-mist.jpg",
        category: "Brumes",
        description: "Brume aromatique aux essences florales pour une ambiance relaxante."
    },
    {
        id: "3",
        name: "Encens Premium Bois de Santal",
        price: 28.99,
        originalPrice: 35.99,
        image: "assets/images/incense-sticks.jpg",
        category: "Encens",
        description: "Encens artisanal au bois de santal pour vos moments de méditation."
    },
    {
        id: "4",
        name: "Perles Améthyste Véritable",
        price: 52.00,
        image: "assets/images/prayer-beads.jpg",
        category: "Perles de Rein",
        description: "Perles en améthyste authentique pour un bien-être optimal."
    },
    {
        id: "5",
        name: "Brume Énergisante Eucalyptus",
        price: 29.99,
        image: "assets/images/aromatic-mist.jpg",
        category: "Brumes",
        isNew: true,
        description: "Mélange d'huiles essentielles revigorantes pour dynamiser votre journée."
    },
    {
        id: "6",
        name: "Encens Fleur de Jasmin",
        price: 24.50,
        image: "assets/images/incense-sticks.jpg",
        category: "Encens",
        description: "Parfum délicat de fleurs de jasmin pour une détente profonde."
    },
    {
        id: "7",
        name: "Perles Quartz Rose",
        price: 48.50,
        image: "assets/images/prayer-beads.jpg",
        category: "Perles de Rein",
        description: "Perles en quartz rose pour l'amour de soi et la compassion."
    },
    {
        id: "8",
        name: "Brume Purifiante Sauge Blanche",
        price: 35.00,
        image: "assets/images/aromatic-mist.jpg",
        category: "Brumes",
        description: "Brume purifiante à la sauge blanche pour nettoyer les énergies."
    },
    {
        id: "9",
        name: "Encens Myrrhe Authentique",
        price: 31.99,
        originalPrice: 39.99,
        image: "assets/images/incense-sticks.jpg",
        category: "Encens",
        description: "Encens de myrrhe pure pour les rituels spirituels."
    }
];

// DOM Elements
const DOM = {
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileMenu: document.getElementById('mobileMenu'),
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),
    searchForm: document.getElementById('searchForm'),
    searchInput: document.getElementById('searchInput'),
    newsletterForm: document.getElementById('newsletterForm'),
    featuredProducts: document.getElementById('featuredProducts'),
    body: document.body
};

// Utility Functions
const Utils = {
    formatPrice: (price) => price.toFixed(2) + '€',
    
    getDiscountPercent: (originalPrice, currentPrice) => {
        if (!originalPrice) return 0;
        return Math.round((1 - currentPrice / originalPrice) * 100);
    },
    
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    showNotification: (message, type = 'success') => {
        // Simple notification system
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary);
            color: var(--primary-foreground);
            padding: 1rem 1.5rem;
            border-radius: var(--radius);
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
};

// Theme Management
const ThemeManager = {
    init() {
        this.applyTheme(AppState.theme);
        this.updateThemeIcon();
        
        if (DOM.themeToggle) {
            DOM.themeToggle.addEventListener('click', () => this.toggle());
        }
    },
    
    toggle() {
        AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(AppState.theme);
        this.updateThemeIcon();
        this.saveTheme();
        console.log('Theme toggled:', AppState.theme);
    },
    
    applyTheme(theme) {
        DOM.body.setAttribute('data-theme', theme);
    },
    
    updateThemeIcon() {
        const icon = DOM.themeToggle?.querySelector('i');
        if (icon) {
            icon.setAttribute('data-feather', AppState.theme === 'light' ? 'moon' : 'sun');
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }
    },
    
    saveTheme() {
        localStorage.setItem('boutique-baya-theme', AppState.theme);
    }
};

// Mobile Menu Management
const MobileMenuManager = {
    init() {
        if (DOM.mobileMenuBtn && DOM.mobileMenu) {
            DOM.mobileMenuBtn.addEventListener('click', () => this.toggle());
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.header') && DOM.mobileMenu.classList.contains('active')) {
                    this.close();
                }
            });
            
            // Close menu when window is resized to desktop
            window.addEventListener('resize', () => {
                if (window.innerWidth >= 768) {
                    this.close();
                }
            });
        }
    },
    
    toggle() {
        if (DOM.mobileMenu.classList.contains('active')) {
            this.close();
        } else {
            this.open();
        }
    },
    
    open() {
        DOM.mobileMenu.classList.add('active');
        DOM.mobileMenuBtn.querySelector('i').setAttribute('data-feather', 'x');
        feather.replace();
        console.log('Mobile menu opened');
    },
    
    close() {
        DOM.mobileMenu.classList.remove('active');
        DOM.mobileMenuBtn.querySelector('i').setAttribute('data-feather', 'menu');
        feather.replace();
        console.log('Mobile menu closed');
    }
};

// Cart Management
const CartManager = {
    init() {
        this.updateCartDisplay();
        this.bindEvents();
    },
    
    bindEvents() {
        // Bind add to cart buttons when products are rendered
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart')) {
                e.preventDefault();
                const productId = e.target.closest('.add-to-cart').dataset.productId;
                this.addToCart(productId);
            }
        });
    },
    
    addToCart(productId) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;
        
        const existingItem = AppState.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            AppState.cart.push({
                ...product,
                quantity: 1,
                addedAt: Date.now()
            });
        }
        
        this.saveCart();
        this.updateCartDisplay();
        Utils.showNotification(`${product.name} ajouté au panier`);
        console.log('Added to cart:', product.name);
    },
    
    removeFromCart(productId) {
        AppState.cart = AppState.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartDisplay();
        console.log('Removed from cart:', productId);
    },
    
    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        
        const item = AppState.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            this.saveCart();
            this.updateCartDisplay();
            console.log('Updated quantity:', productId, quantity);
        }
    },
    
    clearCart() {
        AppState.cart = [];
        this.saveCart();
        this.updateCartDisplay();
        console.log('Cart cleared');
    },
    
    getCartTotal() {
        return AppState.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    getCartItemsCount() {
        return AppState.cart.reduce((count, item) => count + item.quantity, 0);
    },
    
    updateCartDisplay() {
        const count = this.getCartItemsCount();
        
        if (DOM.cartCount) {
            DOM.cartCount.textContent = count;
            DOM.cartCount.classList.toggle('hidden', count === 0);
        }
    },
    
    saveCart() {
        localStorage.setItem('boutique-baya-cart', JSON.stringify(AppState.cart));
    }
};

// Favorites Management
const FavoritesManager = {
    init() {
        this.bindEvents();
    },
    
    bindEvents() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.toggle-favorite')) {
                e.preventDefault();
                const productId = e.target.closest('.toggle-favorite').dataset.productId;
                this.toggleFavorite(productId);
            }
        });
    },
    
    toggleFavorite(productId) {
        const index = AppState.favorites.indexOf(productId);
        
        if (index > -1) {
            AppState.favorites.splice(index, 1);
            Utils.showNotification('Retiré des favoris');
        } else {
            AppState.favorites.push(productId);
            Utils.showNotification('Ajouté aux favoris');
        }
        
        this.saveFavorites();
        this.updateFavoriteButtons();
        console.log('Toggled favorite:', productId);
    },
    
    isFavorite(productId) {
        return AppState.favorites.includes(productId);
    },
    
    updateFavoriteButtons() {
        document.querySelectorAll('.toggle-favorite').forEach(btn => {
            const productId = btn.dataset.productId;
            const heart = btn.querySelector('i');
            
            if (this.isFavorite(productId)) {
                btn.classList.add('active');
                heart.setAttribute('data-feather', 'heart');
                heart.style.fill = 'currentColor';
            } else {
                btn.classList.remove('active');
                heart.setAttribute('data-feather', 'heart');
                heart.style.fill = 'none';
            }
        });
        
        feather.replace();
    },
    
    saveFavorites() {
        localStorage.setItem('boutique-baya-favorites', JSON.stringify(AppState.favorites));
    }
};

// Product Management
const ProductManager = {
    init() {
        this.renderFeaturedProducts();
        this.bindEvents();
    },
    
    bindEvents() {
        // Search functionality
        if (DOM.searchForm) {
            DOM.searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSearch();
            });
        }
        
        if (DOM.searchInput) {
            DOM.searchInput.addEventListener('input', Utils.debounce(() => {
                this.handleSearch();
            }, 300));
        }
        
        // Category and sorting (for products page)
        document.addEventListener('click', (e) => {
            if (e.target.closest('.category-filter')) {
                e.preventDefault();
                const category = e.target.dataset.category;
                this.filterByCategory(category);
            }
            
            if (e.target.closest('.sort-button')) {
                e.preventDefault();
                const sortBy = e.target.dataset.sort;
                this.sortProducts(sortBy);
            }
        });
    },
    
    handleSearch() {
        AppState.searchQuery = DOM.searchInput?.value || '';
        console.log('Search query:', AppState.searchQuery);
        
        if (window.location.pathname.includes('products.html')) {
            this.renderProducts();
        }
    },
    
    filterByCategory(category) {
        AppState.selectedCategory = category;
        console.log('Category selected:', category);
        
        // Update active category button
        document.querySelectorAll('.category-filter').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
        
        this.renderProducts();
    },
    
    sortProducts(sortBy) {
        AppState.sortBy = sortBy;
        console.log('Sort changed:', sortBy);
        
        // Update active sort button
        document.querySelectorAll('.sort-button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.sort === sortBy);
        });
        
        this.renderProducts();
    },
    
    getFilteredProducts() {
        let filtered = [...PRODUCTS];
        
        // Apply category filter
        if (AppState.selectedCategory !== 'all') {
            filtered = filtered.filter(product => product.category === AppState.selectedCategory);
        }
        
        // Apply search filter
        if (AppState.searchQuery) {
            const query = AppState.searchQuery.toLowerCase();
            filtered = filtered.filter(product => 
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
        }
        
        // Apply sorting
        filtered.sort((a, b) => {
            switch (AppState.sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'name':
                default:
                    return a.name.localeCompare(b.name);
            }
        });
        
        return filtered;
    },
    
    renderFeaturedProducts() {
        if (!DOM.featuredProducts) return;
        
        const featuredProducts = PRODUCTS.slice(0, 4);
        DOM.featuredProducts.innerHTML = featuredProducts.map(product => 
            this.createProductCard(product)
        ).join('');
        
        // Update favorite buttons after rendering
        setTimeout(() => {
            FavoritesManager.updateFavoriteButtons();
        }, 100);
    },
    
    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;
        
        const products = this.getFilteredProducts();
        
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div class="no-products">
                    <p>Aucun produit trouvé.</p>
                </div>
            `;
            return;
        }
        
        productsGrid.innerHTML = products.map(product => 
            this.createProductCard(product)
        ).join('');
        
        // Update results count
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = `${products.length} produit${products.length !== 1 ? 's' : ''}`;
        }
        
        // Update favorite buttons after rendering
        setTimeout(() => {
            FavoritesManager.updateFavoriteButtons();
        }, 100);
    },
    
    createProductCard(product) {
        const discountPercent = Utils.getDiscountPercent(product.originalPrice, product.price);
        
        return `
            <article class="product-card" data-product-id="${product.id}">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-image" 
                         onerror="this.src='assets/images/placeholder.jpg'">
                    
                    <div class="product-badges">
                        ${product.isNew ? '<span class="product-badge new">Nouveau</span>' : ''}
                        ${discountPercent > 0 ? `<span class="product-badge discount">-${discountPercent}%</span>` : ''}
                    </div>
                    
                    <button class="product-favorite toggle-favorite" data-product-id="${product.id}" 
                            aria-label="Ajouter aux favoris">
                        <i data-feather="heart"></i>
                    </button>
                    
                    <div class="product-add-to-cart">
                        <button class="btn btn-primary btn-full add-to-cart" data-product-id="${product.id}">
                            <i data-feather="plus"></i>
                            Ajouter au panier
                        </button>
                    </div>
                </div>
                
                <div class="product-content">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                </div>
                
                <div class="product-footer">
                    <div class="product-price">
                        <span class="product-price-current">${Utils.formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="product-price-original">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                </div>
            </article>
        `;
    }
};

// Form Management
const FormManager = {
    init() {
        this.bindEvents();
    },
    
    bindEvents() {
        // Newsletter form
        if (DOM.newsletterForm) {
            DOM.newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSubmit();
            });
        }
        
        // Contact form (if exists)
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactSubmit();
            });
        }
    },
    
    handleNewsletterSubmit() {
        const emailInput = DOM.newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (email) {
            Utils.showNotification('Merci pour votre inscription !');
            emailInput.value = '';
            console.log('Newsletter signup:', email);
        }
    },
    
    handleContactSubmit() {
        Utils.showNotification('Message envoyé avec succès !');
        console.log('Contact form submitted');
    }
};

// Page-specific functionality
const PageManager = {
    init() {
        const path = window.location.pathname;
        
        if (path.includes('index.html') || path === '/') {
            this.initHomePage();
        } else if (path.includes('products.html')) {
            this.initProductsPage();
        } else if (path.includes('cart.html')) {
            this.initCartPage();
        }
    },
    
    initHomePage() {
        console.log('Initializing home page');
        ProductManager.renderFeaturedProducts();
    },
    
    initProductsPage() {
        console.log('Initializing products page');
        ProductManager.renderProducts();
    },
    
    initCartPage() {
        console.log('Initializing cart page');
        this.renderCartPage();
    },
    
    renderCartPage() {
        const cartContainer = document.getElementById('cartContainer');
        if (!cartContainer) return;
        
        if (AppState.cart.length === 0) {
            cartContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <i data-feather="shopping-bag"></i>
                    </div>
                    <h2>Votre panier est vide</h2>
                    <p>Découvrez notre collection de produits de bien-être et ajoutez vos favoris au panier</p>
                    <a href="products.html" class="btn btn-primary btn-large">Continuer mes achats</a>
                </div>
            `;
            feather.replace();
            return;
        }
        
        const subtotal = CartManager.getCartTotal();
        const shipping = subtotal >= 50 ? 0 : 5.99;
        const total = subtotal + shipping;
        
        cartContainer.innerHTML = `
            <div class="cart-content">
                <div class="cart-items">
                    ${AppState.cart.map(item => this.createCartItem(item)).join('')}
                </div>
                
                <div class="cart-summary">
                    <div class="summary-card">
                        <h3>Résumé de la commande</h3>
                        
                        <div class="summary-line">
                            <span>Sous-total</span>
                            <span>${Utils.formatPrice(subtotal)}</span>
                        </div>
                        
                        <div class="summary-line">
                            <span>Livraison</span>
                            <span>${shipping === 0 ? 'Gratuite' : Utils.formatPrice(shipping)}</span>
                        </div>
                        
                        ${subtotal < 50 ? `
                            <div class="shipping-notice">
                                Ajoutez ${Utils.formatPrice(50 - subtotal)} pour bénéficier de la livraison gratuite
                            </div>
                        ` : ''}
                        
                        <div class="summary-total">
                            <span>Total</span>
                            <span>${Utils.formatPrice(total)}</span>
                        </div>
                        
                        <button class="btn btn-primary btn-full btn-large checkout-btn">
                            Passer la commande
                        </button>
                        
                        <a href="products.html" class="btn btn-outline btn-full">
                            Continuer mes achats
                        </a>
                        
                        <div class="trust-badges">
                            <div class="trust-badge">
                                <span>🔒</span>
                                <span>Paiement sécurisé</span>
                            </div>
                            <div class="trust-badge">
                                <span>📦</span>
                                <span>Livraison sous 2-3 jours</span>
                            </div>
                            <div class="trust-badge">
                                <span>↩️</span>
                                <span>Retour gratuit 30 jours</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.bindCartEvents();
        feather.replace();
    },
    
    createCartItem(item) {
        return `
            <div class="cart-item" data-product-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/placeholder.jpg'">
                </div>
                
                <div class="cart-item-details">
                    <div class="cart-item-header">
                        <div>
                            <h4 class="cart-item-name">${item.name}</h4>
                            <span class="cart-item-category">${item.category}</span>
                        </div>
                        <button class="cart-item-remove" data-product-id="${item.id}" aria-label="Supprimer">
                            <i data-feather="trash-2"></i>
                        </button>
                    </div>
                    
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn quantity-decrease" data-product-id="${item.id}" aria-label="Diminuer">
                                <i data-feather="minus"></i>
                            </button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn quantity-increase" data-product-id="${item.id}" aria-label="Augmenter">
                                <i data-feather="plus"></i>
                            </button>
                        </div>
                        
                        <div class="cart-item-price">
                            <div class="item-total">${Utils.formatPrice(item.price * item.quantity)}</div>
                            <div class="item-unit-price">${Utils.formatPrice(item.price)} / unité</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    bindCartEvents() {
        // Quantity controls
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quantity-increase')) {
                const productId = e.target.closest('.quantity-increase').dataset.productId;
                const item = AppState.cart.find(item => item.id === productId);
                if (item) {
                    CartManager.updateQuantity(productId, item.quantity + 1);
                    this.renderCartPage();
                }
            }
            
            if (e.target.closest('.quantity-decrease')) {
                const productId = e.target.closest('.quantity-decrease').dataset.productId;
                const item = AppState.cart.find(item => item.id === productId);
                if (item) {
                    CartManager.updateQuantity(productId, item.quantity - 1);
                    this.renderCartPage();
                }
            }
            
            if (e.target.closest('.cart-item-remove')) {
                const productId = e.target.closest('.cart-item-remove').dataset.productId;
                CartManager.removeFromCart(productId);
                this.renderCartPage();
            }
            
            if (e.target.closest('.checkout-btn')) {
                this.handleCheckout();
            }
        });
    },
    
    handleCheckout() {
        Utils.showNotification('Redirection vers le paiement...');
        console.log('Proceeding to checkout with items:', AppState.cart);
        // Here you would redirect to payment processing
    }
};

// Initialize Application
function initApp() {
    console.log('Initializing Boutique Baya application...');
    
    // Initialize all managers
    ThemeManager.init();
    MobileMenuManager.init();
    CartManager.init();
    FavoritesManager.init();
    ProductManager.init();
    FormManager.init();
    PageManager.init();
    
    console.log('Application initialized successfully');
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}