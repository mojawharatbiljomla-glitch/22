// Global Variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];
let currentTheme = localStorage.getItem('theme') || 'light';
let settings = JSON.parse(localStorage.getItem('settings')) || {
    minOrder: 300,
    shippingCost: 30,
    freeShipping: 500,
    phone: '+212 6XX XXX XXX',
    email: 'info@jewelry-wholesale.com',
    address: 'المغرب - الدار البيضاء',
    shippingRules: [
        { min: 300, max: 599, cost: 45 },
        { min: 600, max: 2999, cost: 30 },
        { min: 3000, max: Infinity, cost: 0 }
    ],
    colors: {
        primary: '#FFD700',
        secondary: '#FFA500',
        background: '#1a1a2e',
        text: '#ffffff'
    }
};

// Theme Management
function initTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const header = document.getElementById('header');
    
    if (currentTheme === 'dark') {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        header.classList.remove('bg-white');
        header.classList.add('bg-dark', 'text-white');
        themeToggle.innerHTML = '<i class="fas fa-sun text-xl"></i>';
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        header.classList.remove('bg-dark');
        header.classList.add('bg-white');
        themeToggle.innerHTML = '<i class="fas fa-moon text-xl"></i>';
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    initTheme();
}

// Product Data
const sampleProducts = [
    {
        id: 1,
        name: "ساعة نسائية فاخرة",
        category: "watches-women",
        price: 350,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=300&h=300&fit=crop",
        description: "ساعة يد نسائية بتصميم عصري وفاخر"
    },
    {
        id: 2,
        name: "ساعة رجالية كلاسيكية",
        category: "watches-men",
        price: 450,
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=300&h=300&fit=crop",
        description: "ساعة يد رجالية بتصميم كلاسيكي أنيق"
    },
    {
        id: 3,
        name: "خاتم ذهبي مرصع",
        category: "jewelry",
        price: 250,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop",
        description: "خاتم ذهبي مرصع بالأحجار الكريمة"
    },
    {
        id: 4,
        name: "نظارات شمسية نسائية",
        category: "glasses",
        price: 180,
        image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=300&h=300&fit=crop",
        description: "نظارات شمسية نسائية بإطار عصري"
    },
    {
        id: 5,
        name: "سوار ذهبي أنيق",
        category: "jewelry",
        price: 320,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=300&fit=crop",
        description: "سوار ذهبي أنيق بتصميم كلاسيكي"
    },
    {
        id: 6,
        name: "ساعة نسائية رياضية",
        category: "watches-women",
        price: 280,
        image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=300&h=300&fit=crop",
        description: "ساعة يد نسائية رياضية مقاومة للماء"
    },
    {
        id: 7,
        name: "نظارات رجالية كلاسيكية",
        category: "glasses",
        price: 220,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=300&fit=crop",
        description: "نظارات طبية رجالية بإطار معدني"
    },
    {
        id: 8,
        name: "طقم مجوهرات كامل",
        category: "jewelry",
        price: 580,
        image: "https://images.unsplash.com/photo-1588444650209-aa4d70d217b8?w=300&h=300&fit=crop",
        description: "طقم مجوهرات كامل (قلادة، أقراط، سوار)"
    }
];

// Initialize Products
function initProducts() {
    products = [...sampleProducts];
    renderProducts(products);
    
    // Apply color settings
    if (settings.colors) {
        applyColorSettingsFromStorage(settings.colors);
    }
}

// Apply Color Settings from Storage
function applyColorSettingsFromStorage(colorSettings) {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', colorSettings.primary);
    root.style.setProperty('--secondary-color', colorSettings.secondary);
    root.style.setProperty('--background-color', colorSettings.background);
    root.style.setProperty('--text-color', colorSettings.text);
}

// Save Settings to LocalStorage
function saveSettings() {
    localStorage.setItem('settings', JSON.stringify(settings));
}

// Render Products
function renderProducts(productsToRender) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'jewelry-card bg-white rounded-lg shadow-lg overflow-hidden';
    
    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
            <div class="absolute top-4 left-4">
                <span class="bg-gold text-white px-2 py-1 rounded-full text-sm font-bold">
                    ${product.price} درهم
                </span>
            </div>
        </div>
        <div class="p-6">
            <h3 class="text-xl font-bold mb-2">${product.name}</h3>
            <p class="text-gray-600 mb-4">${product.description}</p>
            <div class="flex items-center justify-between">
                <button onclick="addToCart(${product.id})" 
                        class="bg-gold text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors">
                    <i class="fas fa-cart-plus ml-2"></i>
                    أضف إلى السلة
                </button>
                <button onclick="showProductDetails(${product.id})" 
                        class="text-gold hover:text-yellow-600 transition-colors">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter Products
function filterProducts(category) {
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.classList.remove('active', 'bg-gold', 'text-white');
        btn.classList.add('border-gray-300');
    });
    
    event.target.classList.add('active', 'bg-gold', 'text-white');
    event.target.classList.remove('border-gray-300');
    
    let filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    renderProducts(filteredProducts);
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification('تم إضافة المنتج إلى السلة!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    
    // Calculate shipping based on rules
    const shippingRules = settings.shippingRules || [
        { min: 300, max: 599, cost: 45 },
        { min: 600, max: 2999, cost: 30 },
        { min: 3000, max: Infinity, cost: 0 }
    ];
    
    let shipping = 0;
    for (const rule of shippingRules) {
        if (totalPrice >= rule.min && totalPrice <= rule.max) {
            shipping = rule.cost;
            break;
        }
    }
    
    const finalTotal = totalPrice + shipping;
    cartTotal.textContent = `${finalTotal} درهم`;
    
    // Update shipping info in cart
    updateCartShippingInfo(totalPrice, shipping, finalTotal);
}

// Update Cart Shipping Info
function updateCartShippingInfo(subtotal, shipping, total) {
    const minOrder = settings.minOrder || 300;
    
    // Create or update shipping info element
    let shippingInfo = document.getElementById('cart-shipping-info');
    if (!shippingInfo) {
        shippingInfo = document.createElement('div');
        shippingInfo.id = 'cart-shipping-info';
        shippingInfo.className = 'border-t pt-4 mt-4';
        document.getElementById('cart-items').appendChild(shippingInfo);
    }
    
    shippingInfo.innerHTML = `
        <div class="space-y-2">
            <div class="flex justify-between">
                <span>المجموع الفرعي:</span>
                <span>${subtotal} درهم</span>
            </div>
            <div class="flex justify-between">
                <span>تكلفة التوصيل:</span>
                <span>${shipping === 0 ? 'مجاني' : shipping + ' درهم'}</span>
            </div>
            ${subtotal < minOrder ? `
                <div class="bg-red-100 text-red-800 p-2 rounded text-sm">
                    <i class="fas fa-exclamation-triangle mr-1"></i>
                    يجب إضافة المزيد من المنتجات لإكمال الحد الأدنى للطلب: ${minOrder} درهم
                </div>
            ` : ''}
            <div class="flex justify-between font-bold text-lg border-t pt-2">
                <span>الإجمالي:</span>
                <span class="text-gold">${total} درهم</span>
            </div>
        </div>
    `;
}

// Cart Sidebar
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    sidebar.classList.toggle('translate-x-full');
    overlay.classList.toggle('hidden');
    
    if (!sidebar.classList.contains('translate-x-full')) {
        renderCartItems();
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-shopping-cart text-4xl text-gray-300 mb-4"></i>
                <p class="text-gray-500">سلة المشتريات فارغة</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="flex items-center space-x-4 space-x-reverse mb-4 p-4 border rounded-lg">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
            <div class="flex-1">
                <h4 class="font-bold">${item.name}</h4>
                <p class="text-gray-600">${item.price} درهم × ${item.quantity}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// Checkout
function checkout() {
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const minOrder = settings.minOrder || 300;
    
    if (totalPrice < minOrder) {
        showNotification(`يجب إضافة المزيد من المنتجات لإكمال الحد الأدنى للطلب: ${minOrder} درهم`, 'error');
        return;
    }
    
    if (cart.length === 0) {
        showNotification('السلة فارغة!', 'error');
        return;
    }
    
    // Calculate shipping based on rules
    const shippingRules = settings.shippingRules || [
        { min: 300, max: 599, cost: 45 },
        { min: 600, max: 2999, cost: 30 },
        { min: 3000, max: Infinity, cost: 0 }
    ];
    
    let shipping = 0;
    for (const rule of shippingRules) {
        if (totalPrice >= rule.min && totalPrice <= rule.max) {
            shipping = rule.cost;
            break;
        }
    }
    
    const finalTotal = totalPrice + shipping;
    
    showCheckoutModal(totalPrice, shipping, finalTotal);
}

function showCheckoutModal(subtotal, shipping, total) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    modal.innerHTML = `
        <div class="bg-white p-8 rounded-lg max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold mb-6 text-center">تفاصيل الطلب</h3>
            <div class="space-y-3 mb-6">
                <div class="flex justify-between">
                    <span>المجموع الفرعي:</span>
                    <span>${subtotal} درهم</span>
                </div>
                <div class="flex justify-between">
                    <span>التوصيل:</span>
                    <span>${shipping === 0 ? 'مجاني' : shipping + ' درهم'}</span>
                </div>
                <hr>
                <div class="flex justify-between font-bold text-lg">
                    <span>الإجمالي:</span>
                    <span class="text-gold">${total} درهم</span>
                </div>
            </div>
            <div class="space-y-4">
                <input type="text" placeholder="الاسم الكامل" class="w-full p-3 border rounded-lg" required>
                <input type="tel" placeholder="رقم الهاتف" class="w-full p-3 border rounded-lg" required>
                <textarea placeholder="عنوان التوصيل" class="w-full p-3 border rounded-lg" rows="3" required></textarea>
                <select class="w-full p-3 border rounded-lg">
                    <option>الدفع عند الاستلام</option>
                    <option>تحويل بنكي</option>
                </select>
            </div>
            <div class="flex gap-4 mt-6">
                <button onclick="confirmOrder()" class="flex-1 bg-gold text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors">
                    تأكيد الطلب
                </button>
                <button onclick="closeModal()" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors">
                    إلغاء
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function confirmOrder() {
    closeModal();
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    toggleCart();
    showNotification('تم تأكيد طلبك بنجاح! سيتم التواصل معك قريباً.', 'success');
}

function closeModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
    if (modal) {
        modal.remove();
    }
}

// Product Details
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    modal.innerHTML = `
        <div class="bg-white p-8 rounded-lg max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold">${product.name}</h3>
                <button onclick="closeModal()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover rounded-lg">
                <div>
                    <p class="text-gray-600 mb-4">${product.description}</p>
                    <div class="text-3xl font-bold text-gold mb-4">${product.price} درهم</div>
                    <div class="space-y-3">
                        <div class="flex items-center">
                            <i class="fas fa-check-circle text-green-500 ml-2"></i>
                            <span>متوفر في المخزون</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-shipping-fast text-blue-500 ml-2"></i>
                            <span>توصيل مجاني فوق 500 درهم</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-undo text-orange-500 ml-2"></i>
                            <span>إرجاع خلال 14 يوم</span>
                        </div>
                    </div>
                    <button onclick="addToCart(${product.id}); closeModal();" 
                            class="w-full bg-gold text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors mt-6">
                        <i class="fas fa-cart-plus ml-2"></i>
                        أضف إلى السلة
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg text-white z-50 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${
                type === 'success' ? 'fa-check-circle' : 
                type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'
            } ml-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Admin Functions
function showAdminLogin() {
    document.getElementById('admin-modal').classList.remove('hidden');
    document.getElementById('admin-modal').classList.add('flex');
}

function hideAdminLogin() {
    document.getElementById('admin-modal').classList.add('hidden');
    document.getElementById('admin-modal').classList.remove('flex');
}

function handleAdminLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    // Demo credentials
    if (username === 'admin' && password === 'admin123') {
        hideAdminLogin();
        window.location.href = 'admin.html';
    } else {
        showNotification('اسم المستخدم أو كلمة المرور غير صحيحة', 'error');
    }
}

// Smooth Scrolling
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

function showAbout() {
    showNotification('قريباً... صفحة من نحن تحت التطوير', 'info');
}

// Animation Effects
function initAnimations() {
    // Fade in animations
    const fadeElements = document.querySelectorAll('.animate-fade-in');
    fadeElements.forEach((el, index) => {
        anime({
            targets: el,
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 1000,
            delay: index * 200,
            easing: 'easeOutQuad'
        });
    });
    
    // Floating gems animation
    const gemsContainer = document.querySelector('.floating-gems');
    if (gemsContainer) {
        for (let i = 0; i < 20; i++) {
            const gem = document.createElement('div');
            gem.className = 'absolute w-2 h-2 bg-gold rounded-full opacity-30';
            gem.style.left = Math.random() * 100 + '%';
            gem.style.top = Math.random() * 100 + '%';
            gemsContainer.appendChild(gem);
            
            anime({
                targets: gem,
                translateY: [-20, 20],
                translateX: [-10, 10],
                duration: 3000 + Math.random() * 2000,
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutSine'
            });
        }
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    initTheme();
    initProducts();
    initAnimations();
    updateCartUI();
    saveSettings(); // Save settings to ensure they're available
    
    // Event Listeners
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    document.getElementById('cart-overlay').addEventListener('click', toggleCart);
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    document.getElementById('admin-btn').addEventListener('click', showAdminLogin);
    document.getElementById('close-admin-modal').addEventListener('click', hideAdminLogin);
    document.getElementById('admin-login-form').addEventListener('submit', handleAdminLogin);
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            hideAdminLogin();
            if (!document.getElementById('cart-sidebar').classList.contains('translate-x-full')) {
                toggleCart();
            }
        }
    });
});