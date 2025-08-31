// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];

let products = [
    {
        id: 1,
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with parmesan cheese and croutons",
        price: 12.99,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Bruschetta",
        description: "Toasted bread topped with fresh tomatoes and basil",
        price: 9.99,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Buffalo Wings",
        description: "Spicy chicken wings served with blue cheese dip",
        price: 14.99,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    

    {
        id: 4,
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon with herbs and lemon",
        price: 26.99,
        category: "mains",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Ribeye Steak",
        description: "12oz prime ribeye steak cooked to perfection",
        price: 34.99,
        category: "mains",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Chicken Parmesan",
        description: "Breaded chicken breast with marinara sauce and mozzarella",
        price: 22.99,
        category: "mains",
        image: "https://www.lecremedelacrumb.com/wp-content/uploads/2017/01/baked-chicken-parmesan-101.jpg"
    },
    {
        id: 7,
        name: "Pasta Carbonara",
        description: "Creamy pasta with bacon, eggs, and parmesan cheese",
        price: 18.99,
        category: "mains",
        image: "https://th.bing.com/th/id/R.aedcec0e98339adfe08f703922f6b6fd?rik=xFnRP%2fAsbYHXuA&pid=ImgRaw&r=0"
    },


    {
        id: 8,
        name: "Chocolate Cake",
        description: "Rich chocolate layer cake with chocolate frosting",
        price: 8.99,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 9,
        name: "Tiramisu",
        description: "Classic Italian dessert with coffee and mascarpone",
        price: 7.99,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 10,
        name: "Cheesecake",
        description: "New York style cheesecake with berry compote",
        price: 9.99,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },

    {
        id: 11,
        name: "Cappuccino",
        description: "Espresso with steamed milk and foam",
        price: 4.99,
        category: "beverages",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 12,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice",
        price: 5.99,
        category: "beverages",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 13,
        name: "Red Wine",
        description: "House red wine - Cabernet Sauvignon",
        price: 8.99,
        category: "beverages",
        image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    saveCart();
    updateCartDisplay();
    
    // Show brief feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = '#27ae60';
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '#e74c3c';
    }, 1000);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalAmount = document.getElementById('total-amount');
    
    if (!cartCount) return; // Exit if elements don't exist on current page
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price}</div>
                    </div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Update total
    if (totalAmount) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        totalAmount.textContent = `$${total.toFixed(2)}`;
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    alert(`Order placed successfully!\n\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}\n\nThank you for your order!`);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartDisplay();
    toggleCart();
}

// Menu page functions
function loadProducts(category = 'all') {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return; // Exit if not on menu page
    
    const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function filterProducts(category) {
    // Update active category button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load filtered products
    loadProducts(category);
}

// Reservation form handling
function handleReservation(event) {

    // Show success message
    const successMessage = document.getElementById('reservation-success');
    if (successMessage) {
        successMessage.style.display = 'block';
    }
    
    // Clear form
    event.target.reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        if (successMessage) {
            successMessage.style.display = 'none';
        }
    }, 5000);
    
    console.log('Reservation:', reservation);
}

// Initialize the app based on current page
document.addEventListener('DOMContentLoaded', function() {
    // Set active navigation link based on current page
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = {
        'index.html': 'home-link',
        '': 'home-link', // For when no specific page is specified
        'reservation.html': 'reservation-link',
        'menu.html': 'menu-link'
    };
    
    const currentLink = document.getElementById(navLinks[currentPage] || 'home-link');
    if (currentLink) {
        currentLink.classList.add('active');
    }
    
    // Initialize cart display
    updateCartDisplay();
    
    // Page-specific initializations
    
    // Reservation page
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('date');
        if (dateInput) {
            dateInput.setAttribute('min', today);
        }
        
        // Add form submit handler
        reservationForm.addEventListener('submit', handleReservation);
    }
    
    // Menu page
    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        loadProducts(); // Load all products initially
    }
    
    // Close cart when clicking outside
    document.addEventListener('click', function(event) {
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartIcon = document.querySelector('.cart-icon');
        
        if (cartSidebar && cartIcon && 
            !cartSidebar.contains(event.target) && 
            !cartIcon.contains(event.target) && 
            cartSidebar.classList.contains('open')) {
            cartSidebar.classList.remove('open');
        }
    });
});

// Mobile Navigation Menu
function toggleMenu() {
    const menu = document.getElementById('nav-menu');
    menu.classList.toggle('active');
}


document.addEventListener('click', function(event) {
    const menu = document.getElementById('nav-menu');
    const toggle = document.querySelector('.menu-toggle');
    
    if (menu.classList.contains('active') && 
        !menu.contains(event.target) && 
        !toggle.contains(event.target)) {
        menu.classList.remove('active');
    }
});