// Global Variables
let products = JSON.parse(localStorage.getItem('products')) || [];
let categories = JSON.parse(localStorage.getItem('categories')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let settings = JSON.parse(localStorage.getItem('settings')) || {
    minOrder: 300,
    shippingCost: 30,
    freeShipping: 500,
    phone: '+212 6XX XXX XXX',
    email: 'info@jewelry-wholesale.com',
    address: 'المغرب - الدار البيضاء'
};

// Initialize sample data if empty
function initSampleData() {
    if (products.length === 0) {
        products = [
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
        localStorage.setItem('products', JSON.stringify(products));
    }

    if (categories.length === 0) {
        categories = [
            { id: 'watches-women', name: 'ساعات نسائية', productCount: 0 },
            { id: 'watches-men', name: 'ساعات رجالية', productCount: 0 },
            { id: 'jewelry', name: 'مجوهرات', productCount: 0 },
            { id: 'glasses', name: 'نظارات', productCount: 0 }
        ];
        localStorage.setItem('categories', JSON.stringify(categories));
    }

    if (orders.length === 0) {
        orders = [
            {
                id: 'ORD001',
                customer: 'أحمد محمد',
                total: 680,
                status: 'مكتمل',
                date: '2024-01-15'
            },
            {
                id: 'ORD002',
                customer: 'فاطمة الزهراء',
                total: 420,
                status: 'قيد المعالجة',
                date: '2024-01-16'
            },
            {
                id: 'ORD003',
                customer: 'محمد علي',
                total: 850,
                status: 'مكتمل',
                date: '2024-01-17'
            }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
}

// Navigation Functions
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    document.getElementById(sectionId + '-section').classList.remove('hidden');
    
    // Update sidebar links
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active', 'bg-gold', 'text-white');
        link.classList.add('hover:bg-gold', 'hover:text-white');
    });
    
    const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active', 'bg-gold', 'text-white');
        activeLink.classList.remove('hover:bg-gold', 'hover:text-white');
    }
    
    // Load section data
    switch(sectionId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'products':
            loadProductsTable();
            break;
        case 'categories':
            loadCategoriesTable();
            break;
        case 'orders':
            loadOrdersTable();
            break;
        case 'settings':
            loadSettings();
            loadColorSettings();
            loadShippingRules();
            break;
    }
}

// Dashboard Functions
function loadDashboardData() {
    // Update stats
    document.getElementById('total-products').textContent = products.length;
    document.getElementById('new-orders').textContent = orders.filter(o => o.status === 'قيد المعالجة').length;
    document.getElementById('total-sales').textContent = orders.reduce((sum, o) => sum + o.total, 0).toLocaleString();
    document.getElementById('total-customers').textContent = new Set(orders.map(o => o.customer)).size;
    
    // Load recent orders
    const recentOrdersTable = document.getElementById('recent-orders');
    recentOrdersTable.innerHTML = orders.slice(0, 5).map(order => `
        <tr class="border-b">
            <td class="py-3">${order.id}</td>
            <td class="py-3">${order.customer}</td>
            <td class="py-3">${order.total} درهم</td>
            <td class="py-3">
                <span class="px-2 py-1 rounded-full text-xs ${
                    order.status === 'مكتمل' ? 'bg-green-100 text-green-800' : 
                    'bg-yellow-100 text-yellow-800'
                }">
                    ${order.status}
                </span>
            </td>
            <td class="py-3">
                <button onclick="viewOrder('${order.id}')" class="text-blue-500 hover:text-blue-700 ml-2">
                    <i class="fas fa-eye"></i>
                </button>
                <button onclick="deleteOrder('${order.id}')" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Products Functions
function loadProductsTable() {
    const productsTable = document.getElementById('products-table');
    productsTable.innerHTML = products.map(product => `
        <tr class="border-b">
            <td class="py-3">
                <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded">
            </td>
            <td class="py-3">${product.name}</td>
            <td class="py-3">${getCategoryName(product.category)}</td>
            <td class="py-3">${product.price} درهم</td>
            <td class="py-3">
                <button onclick="editProduct(${product.id})" class="text-blue-500 hover:text-blue-700 ml-2">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteProduct(${product.id})" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function getCategoryName(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : categoryId;
}

function showAddProductModal() {
    document.getElementById('add-product-modal').classList.remove('hidden');
    document.getElementById('add-product-modal').classList.add('flex');
}

function closeAddProductModal() {
    document.getElementById('add-product-modal').classList.add('hidden');
    document.getElementById('add-product-modal').classList.remove('flex');
    document.getElementById('add-product-form').reset();
}

function addProduct(e) {
    e.preventDefault();
    
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('product-name').value,
        description: document.getElementById('product-description').value,
        price: parseInt(document.getElementById('product-price').value),
        category: document.getElementById('product-category').value,
        image: document.getElementById('product-image').value
    };
    
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    
    closeAddProductModal();
    loadProductsTable();
    showNotification('تم إضافة المنتج بنجاح!', 'success');
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Fill form with product data
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-description').value = product.description;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-image').value = product.image;
    
    // Change form submission to update
    const form = document.getElementById('add-product-form');
    form.onsubmit = function(e) {
        e.preventDefault();
        
        // Update product
        product.name = document.getElementById('product-name').value;
        product.description = document.getElementById('product-description').value;
        product.price = parseInt(document.getElementById('product-price').value);
        product.category = document.getElementById('product-category').value;
        product.image = document.getElementById('product-image').value;
        
        localStorage.setItem('products', JSON.stringify(products));
        
        closeAddProductModal();
        loadProductsTable();
        showNotification('تم تحديث المنتج بنجاح!', 'success');
        
        // Reset form
        form.onsubmit = addProduct;
    };
    
    showAddProductModal();
}

function deleteProduct(productId) {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        loadProductsTable();
        showNotification('تم حذف المنتج بنجاح!', 'success');
    }
}

// Categories Functions
function loadCategoriesTable() {
    // Update product count for each category
    categories.forEach(category => {
        category.productCount = products.filter(p => p.category === category.id).length;
    });
    
    const categoriesTable = document.getElementById('categories-table');
    categoriesTable.innerHTML = categories.map(category => `
        <tr class="border-b">
            <td class="py-3">${category.name}</td>
            <td class="py-3">${category.productCount}</td>
            <td class="py-3">
                <button onclick="editCategory('${category.id}')" class="text-blue-500 hover:text-blue-700 ml-2">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteCategory('${category.id}')" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function showAddCategoryModal() {
    const categoryName = prompt('أدخل اسم القسم الجديد:');
    if (categoryName && categoryName.trim()) {
        const newCategory = {
            id: categoryName.toLowerCase().replace(/\s+/g, '-'),
            name: categoryName.trim(),
            productCount: 0
        };
        
        categories.push(newCategory);
        localStorage.setItem('categories', JSON.stringify(categories));
        loadCategoriesTable();
        showNotification('تم إضافة القسم بنجاح!', 'success');
    }
}

function editCategory(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;
    
    const newName = prompt('أدخل الاسم الجديد للقسم:', category.name);
    if (newName && newName.trim()) {
        category.name = newName.trim();
        localStorage.setItem('categories', JSON.stringify(categories));
        loadCategoriesTable();
        showNotification('تم تحديث القسم بنجاح!', 'success');
    }
}

function deleteCategory(categoryId) {
    if (confirm('هل أنت متأكد من حذف هذا القسم؟ سيتم حذف جميع منتجاته أيضاً.')) {
        // Delete products in this category
        products = products.filter(p => p.category !== categoryId);
        localStorage.setItem('products', JSON.stringify(products));
        
        // Delete category
        categories = categories.filter(c => c.id !== categoryId);
        localStorage.setItem('categories', JSON.stringify(categories));
        
        loadCategoriesTable();
        showNotification('تم حذف القسم بنجاح!', 'success');
    }
}

// Orders Functions
function loadOrdersTable() {
    const ordersTable = document.querySelector('#orders-section table tbody');
    if (!ordersTable) return;
    
    ordersTable.innerHTML = orders.map(order => `
        <tr class="border-b">
            <td class="py-3">${order.id}</td>
            <td class="py-3">${order.customer}</td>
            <td class="py-3">${order.total} درهم</td>
            <td class="py-3">
                <select onchange="updateOrderStatus('${order.id}', this.value)" class="p-2 border rounded">
                    <option value="قيد المعالجة" ${order.status === 'قيد المعالجة' ? 'selected' : ''}>قيد المعالجة</option>
                    <option value="مكتمل" ${order.status === 'مكتمل' ? 'selected' : ''}>مكتمل</option>
                    <option value="ملغي" ${order.status === 'ملغي' ? 'selected' : ''}>ملغي</option>
                </select>
            </td>
            <td class="py-3">${order.date}</td>
            <td class="py-3">
                <button onclick="viewOrder('${order.id}')" class="text-blue-500 hover:text-blue-700 ml-2">
                    <i class="fas fa-eye"></i>
                </button>
                <button onclick="deleteOrder('${order.id}')" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        showNotification('تم تحديث حالة الطلب بنجاح!', 'success');
        loadDashboardData();
    }
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    alert(`تفاصيل الطلب ${orderId}:\nالعميل: ${order.customer}\nالمجموع: ${order.total} درهم\nالحالة: ${order.status}\nالتاريخ: ${order.date}`);
}

function deleteOrder(orderId) {
    if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
        orders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(orders));
        loadOrdersTable();
        loadDashboardData();
        showNotification('تم حذف الطلب بنجاح!', 'success');
    }
}

// Settings Functions
function loadSettings() {
    document.getElementById('min-order').value = settings.minOrder;
    document.getElementById('shipping-cost').value = settings.shippingCost;
    document.getElementById('free-shipping').value = settings.freeShipping;
    document.getElementById('phone-number').value = settings.phone;
    document.getElementById('email').value = settings.email;
    document.getElementById('address').value = settings.address;
}

function savePaymentSettings() {
    settings.minOrder = parseInt(document.getElementById('min-order').value);
    settings.shippingCost = parseInt(document.getElementById('shipping-cost').value);
    settings.freeShipping = parseInt(document.getElementById('free-shipping').value);
    
    localStorage.setItem('settings', JSON.stringify(settings));
    showNotification('تم حفظ إعدادات الدفع والتوصيل بنجاح!', 'success');
}

function saveContactSettings() {
    settings.phone = document.getElementById('phone-number').value;
    settings.email = document.getElementById('email').value;
    settings.address = document.getElementById('address').value;
    
    localStorage.setItem('settings', JSON.stringify(settings));
    showNotification('تم حفظ معلومات التواصل بنجاح!', 'success');
}

// Color Settings Functions
function loadColorSettings() {
    // Load color settings if they exist
    const colorSettings = settings.colors || {
        primary: '#FFD700',
        secondary: '#FFA500',
        background: '#1a1a2e',
        text: '#ffffff'
    };
    
    document.getElementById('primary-color').value = colorSettings.primary;
    document.getElementById('secondary-color').value = colorSettings.secondary;
    document.getElementById('background-color').value = colorSettings.background;
    document.getElementById('text-color').value = colorSettings.text;
    
    // Apply colors immediately
    applyColorSettings();
    updateColorPreview();
}

function saveColorSettings() {
    settings.colors = {
        primary: document.getElementById('primary-color').value,
        secondary: document.getElementById('secondary-color').value,
        background: document.getElementById('background-color').value,
        text: document.getElementById('text-color').value
    };
    
    localStorage.setItem('settings', JSON.stringify(settings));
    showNotification('تم حفظ إعدادات الألوان بنجاح!', 'success');
    
    // Apply colors immediately
    applyColorSettings();
    updateColorPreview();
}

function applyColorSettings() {
    const colorSettings = settings.colors || {
        primary: '#FFD700',
        secondary: '#FFA500',
        background: '#1a1a2e',
        text: '#ffffff'
    };
    
    // Create and apply CSS custom properties
    const root = document.documentElement;
    root.style.setProperty('--primary-color', colorSettings.primary);
    root.style.setProperty('--secondary-color', colorSettings.secondary);
    root.style.setProperty('--background-color', colorSettings.background);
    root.style.setProperty('--text-color', colorSettings.text);
}

function updateColorPreview() {
    const colorPreview = document.getElementById('color-preview');
    if (colorPreview) {
        colorPreview.style.backgroundColor = document.getElementById('background-color').value;
        colorPreview.style.color = document.getElementById('text-color').value;
        
        const primaryColorDiv = colorPreview.querySelector('.text-lg');
        if (primaryColorDiv) {
            primaryColorDiv.style.color = document.getElementById('primary-color').value;
        }
        
        const secondaryColorDiv = colorPreview.querySelector('.text-sm');
        if (secondaryColorDiv) {
            secondaryColorDiv.style.color = document.getElementById('secondary-color').value;
        }
    }
}

// Shipping Rules Functions
function loadShippingRules() {
    const shippingRules = settings.shippingRules || [
        { min: 300, max: 599, cost: 45 },
        { min: 600, max: 2999, cost: 30 },
        { min: 3000, max: Infinity, cost: 0 }
    ];
    
    const container = document.getElementById('shipping-rules');
    if (!container) return;
    
    container.innerHTML = shippingRules.map((rule, index) => `
        <div class="flex items-center space-x-2 space-x-reverse p-3 bg-gray-50 rounded-lg">
            <div class="flex-1">
                من ${rule.min} إلى ${rule.max === Infinity ? 'ما لا نهاية' : rule.max} درهم
            </div>
            <div class="flex items-center space-x-2 space-x-reverse">
                <span class="font-bold">${rule.cost === 0 ? 'مجاني' : rule.cost + ' درهم'}</span>
                <button onclick="removeShippingRule(${index})" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function addShippingRule() {
    const min = prompt('أدنى مبلغ للقاعدة:');
    const max = prompt('أقصى مبلغ للقاعدة (أدخل 0 للما لا نهاية):');
    const cost = prompt('تكلفة التوصيل (أدخل 0 للمجاني):');
    
    if (min && cost) {
        const newRule = {
            min: parseInt(min),
            max: parseInt(max) || Infinity,
            cost: parseInt(cost)
        };
        
        if (!settings.shippingRules) {
            settings.shippingRules = [];
        }
        
        settings.shippingRules.push(newRule);
        localStorage.setItem('settings', JSON.stringify(settings));
        loadShippingRules();
        showNotification('تم إضافة قاعدة التوصيل بنجاح!', 'success');
    }
}

function removeShippingRule(index) {
    if (confirm('هل أنت متأكد من حذف هذه القاعدة؟')) {
        settings.shippingRules.splice(index, 1);
        localStorage.setItem('settings', JSON.stringify(settings));
        loadShippingRules();
        showNotification('تم حذف قاعدة التوصيل بنجاح!', 'success');
    }
}

function updateShippingRules() {
    const minOrder = parseInt(document.getElementById('min-order').value);
    
    // Update default shipping rules based on min order
    if (minOrder === 300) {
        settings.shippingRules = [
            { min: 300, max: 599, cost: 45 },
            { min: 600, max: 2999, cost: 30 },
            { min: 3000, max: Infinity, cost: 0 }
        ];
    }
    
    loadShippingRules();
}

// Sidebar Functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
}

// Theme Functions
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light');
        themeToggle.innerHTML = '<i class="fas fa-moon text-xl"></i>';
    } else {
        body.classList.remove('light');
        body.classList.add('dark');
        themeToggle.innerHTML = '<i class="fas fa-sun text-xl"></i>';
    }
}

// Utility Functions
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

function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        window.location.href = 'index.html';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize data
    initSampleData();
    
    // Load dashboard by default
    showSection('dashboard');
    
    // Event listeners
    document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    
    // Sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
        });
    });
    
    // Form submissions
    document.getElementById('add-product-form').addEventListener('submit', addProduct);
    
    // Color inputs change listeners
    document.getElementById('primary-color').addEventListener('change', updateColorPreview);
    document.getElementById('secondary-color').addEventListener('change', updateColorPreview);
    document.getElementById('background-color').addEventListener('change', updateColorPreview);
    document.getElementById('text-color').addEventListener('change', updateColorPreview);
    
    // Close modals on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAddProductModal();
        }
    });
});