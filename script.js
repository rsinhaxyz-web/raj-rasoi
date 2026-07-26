/* RAJ RASOI - Feel The Royal Taste
   Application Logic & Interactivity
*/

const MENU_DATA = [
  // Soya Chaap Specials
  {
    id: 'peri-peri-chaap',
    name: 'Peri Peri Chaap',
    category: 'chaap',
    diet: 'veg',
    desc: 'Spicy grilled soya chaap tossed in fiery peri peri rub and herbs.',
    popular: false,
    image: 'assets/malai_chaap.jpg',
    portions: [
      { size: 'Half', price: 140 },
      { size: 'Full', price: 280 }
    ]
  },
  {
    id: 'malai-chaap',
    name: 'Malai Chaap',
    category: 'chaap',
    diet: 'veg',
    desc: 'Creamy, rich and mild garlic marinated soya chaap grilled in tandoor.',
    popular: true,
    image: 'assets/malai_chaap.jpg',
    portions: [
      { size: 'Half', price: 120 },
      { size: 'Full', price: 240 }
    ]
  },
  {
    id: 'tandoori-chaap',
    name: 'Tandoori Chaap',
    category: 'chaap',
    diet: 'veg',
    desc: 'Classic smoked tandoori marinated soya chaap served with onion rings.',
    popular: false,
    portions: [
      { size: 'Half', price: 100 },
      { size: 'Full', price: 200 }
    ]
  },
  {
    id: 'achari-chaap',
    name: 'Achari Chaap',
    category: 'chaap',
    diet: 'veg',
    desc: 'Tangy Punjabi pickled spice infused soya chaap char-grilled to perfection.',
    popular: false,
    portions: [
      { size: 'Half', price: 110 },
      { size: 'Full', price: 220 }
    ]
  },

  // Paneer Starters
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'starters-veg',
    diet: 'veg',
    desc: 'Grilled fresh cottage cheese cubes with peppers and onions.',
    popular: true,
    image: 'assets/paneer_tikka.jpg',
    portions: [
      { size: 'Half', price: 120 },
      { size: 'Full', price: 240 }
    ]
  },
  {
    id: 'paneer-malai-tikka',
    name: 'Paneer Malai Tikka',
    category: 'starters-veg',
    diet: 'veg',
    desc: 'Melt-in-mouth creamy paneer cubes marinated with cashew paste and herbs.',
    popular: false,
    image: 'assets/paneer_tikka.jpg',
    portions: [
      { size: 'Half', price: 130 },
      { size: 'Full', price: 260 }
    ]
  },

  // Non-Veg Starters
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    category: 'starters-nonveg',
    diet: 'nonveg',
    desc: 'Signature clay oven roasted chicken seasoned with traditional spices.',
    popular: true,
    image: 'assets/tandoori_chicken.jpg',
    portions: [
      { size: 'Half', price: 200 },
      { size: 'Full', price: 350 }
    ]
  },
  {
    id: 'peri-peri-ch-tikka',
    name: 'Peri Peri Ch. Tikka',
    category: 'starters-nonveg',
    diet: 'nonveg',
    desc: 'Boneless chicken tikka tossed with zesty spicy peri peri rub.',
    popular: false,
    image: 'assets/tandoori_chicken.jpg',
    portions: [
      { size: 'Half', price: 250 },
      { size: 'Full', price: 420 }
    ]
  },
  {
    id: 'ch-tikka',
    name: 'Chicken Tikka',
    category: 'starters-nonveg',
    diet: 'nonveg',
    desc: 'Classic red spice marinated boneless chicken tikka cooked over charcoal.',
    popular: false,
    portions: [
      { size: 'Half', price: 230 },
      { size: 'Full', price: 400 }
    ]
  },
  {
    id: 'ch-malai-tikka',
    name: 'Chicken Malai Tikka',
    category: 'starters-nonveg',
    diet: 'nonveg',
    desc: 'Tender chicken tikka pieces in lush cream, cheese and cashew marinade.',
    popular: true,
    portions: [
      { size: 'Half', price: 250 },
      { size: 'Full', price: 420 }
    ]
  },

  // Combos
  {
    id: 'combo-dal-tadka-roti',
    name: 'Dal Tadka + 2 Tandoori Butter Roti',
    category: 'combos',
    diet: 'veg',
    desc: 'Dhaba style yellow dal tadka paired with 2 piping hot tandoori butter rotis.',
    popular: true,
    portions: [
      { size: 'Combo Meal', price: 100 }
    ]
  },
  {
    id: 'combo-kadai-paneer-paratha',
    name: 'Kadai Paneer + 2 Lachha Paratha',
    category: 'combos',
    diet: 'veg',
    desc: 'Spicy wok tossed Kadai Paneer served with 2 flaky layered Lachha Parathas.',
    popular: true,
    image: 'assets/paneer_tikka.jpg',
    portions: [
      { size: 'Combo Meal', price: 120 }
    ]
  },
  {
    id: 'combo-kadai-chicken-paratha',
    name: 'Kadai Chicken + 2 Lachha Paratha',
    category: 'combos',
    diet: 'nonveg',
    desc: 'Rich Kadai Chicken gravy served with 2 crispy multi-layered Lachha Parathas.',
    popular: true,
    image: 'assets/butter_chicken.jpg',
    portions: [
      { size: 'Combo Meal', price: 150 }
    ]
  },

  // Main Course Veg & Dal
  {
    id: 'dal-fry',
    name: 'Dal Fry',
    category: 'main-veg',
    diet: 'veg',
    desc: 'Comforting yellow lentils fried with onions, tomatoes and Indian spices.',
    popular: false,
    portions: [
      { size: 'Half', price: 90 },
      { size: 'Full', price: 160 }
    ]
  },
  {
    id: 'dal-tadka',
    name: 'Dal Tadka',
    category: 'main-veg',
    diet: 'veg',
    desc: 'Aromatic yellow lentils finished with double garlic ghee tadka.',
    popular: false,
    portions: [
      { size: 'Half', price: 110 },
      { size: 'Full', price: 200 }
    ]
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhni',
    category: 'main-veg',
    diet: 'veg',
    desc: 'Slow cooked black lentils & kidney beans topped with fresh white butter.',
    popular: true,
    image: 'assets/dal_makhani.jpg',
    portions: [
      { size: 'Half', price: 150 },
      { size: 'Full', price: 280 }
    ]
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'main-veg',
    diet: 'veg',
    desc: 'Cottage cheese cooked in rich velvety tomato butter gravy.',
    popular: true,
    image: 'assets/paneer_tikka.jpg',
    portions: [
      { size: 'Half', price: 150 },
      { size: 'Full', price: 280 }
    ]
  },
  {
    id: 'shahi-paneer',
    name: 'Shahi Paneer',
    category: 'main-veg',
    diet: 'veg',
    desc: 'Royal cream and cashew nut based mild gravy with soft paneer cubes.',
    popular: false,
    portions: [
      { size: 'Half', price: 160 },
      { size: 'Full', price: 300 }
    ]
  },
  {
    id: 'mix-veg',
    name: 'Mix Veg',
    category: 'main-veg',
    diet: 'veg',
    desc: 'Assorted seasonal garden vegetables tossed in Punjabi kadai gravy.',
    popular: false,
    portions: [
      { size: 'Half', price: 150 },
      { size: 'Full', price: 280 }
    ]
  },

  // Main Course Chicken
  {
    id: 'chicken-curry',
    name: 'Chicken Curry',
    category: 'main-chicken',
    diet: 'nonveg',
    desc: 'Traditional home style North Indian spiced chicken gravy.',
    popular: false,
    portions: [
      { size: 'Quarter', price: 200 },
      { size: 'Half', price: 300 },
      { size: 'Full', price: 500 }
    ]
  },
  {
    id: 'kadai-chicken',
    name: 'Kadai Chicken',
    category: 'main-chicken',
    diet: 'nonveg',
    desc: 'Chicken cooked in iron wok with coriander seeds, capsicum and tomatoes.',
    popular: true,
    portions: [
      { size: 'Quarter', price: 220 },
      { size: 'Half', price: 320 },
      { size: 'Full', price: 520 }
    ]
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    category: 'main-chicken',
    diet: 'nonveg',
    desc: 'Iconic Delhi style tandoori chicken simmered in rich creamy tomato gravy.',
    popular: true,
    image: 'assets/butter_chicken.jpg',
    portions: [
      { size: 'Quarter', price: 220 },
      { size: 'Half', price: 320 },
      { size: 'Full', price: 520 }
    ]
  },
  {
    id: 'rara-chicken',
    name: 'Rara Chicken',
    category: 'main-chicken',
    diet: 'nonveg',
    desc: 'Royal chicken delicacy made with bone chicken & spiced chicken keema gravy.',
    popular: true,
    portions: [
      { size: 'Quarter', price: 250 },
      { size: 'Half', price: 350 },
      { size: 'Full', price: 550 }
    ]
  }
];

// App State
let cart = [];
let currentCategory = 'all';
let currentDiet = 'all';
let searchQuery = '';
let selectedPortions = {};

// South Delhi Free Delivery Areas List
const SOUTH_DELHI_AREAS = [
  'saidulajaib', 'saidulajab', 'saket', 'malviya nagar', 'neb sarai',
  'lado sarai', 'hauz khas', 'pushp vihar', 'green park', 'vasant kunj',
  'chhatarpur', 'freedom fighter enclave', 'ignou road', 'maipalpur',
  'south ext', 'south extension', 'lajpat nagar', 'defence colony',
  'parijat', 'greater kailash', 'gk', '110030', '110017', '110016'
];

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMenu();
  initEventListeners();
  updateCartUI();
});

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('raj_rasoi_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('raj_rasoi_theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }
}

// Menu Rendering & Filtering
function initMenu() {
  // Initialize default portion selections
  MENU_DATA.forEach(item => {
    selectedPortions[item.id] = 0; // Default to first portion option
  });
  renderMenu();
}

function renderMenu() {
  const menuContainer = document.getElementById('menuGrid');
  if (!menuContainer) return;

  const filteredItems = MENU_DATA.filter(item => {
    // Category match
    const matchCategory = currentCategory === 'all' || 
      (currentCategory === 'combos' && item.category === 'combos') ||
      (currentCategory === 'chaap' && item.category === 'chaap') ||
      (currentCategory === 'starters' && (item.category === 'starters-veg' || item.category === 'starters-nonveg')) ||
      (currentCategory === 'main-veg' && item.category === 'main-veg') ||
      (currentCategory === 'main-chicken' && item.category === 'main-chicken');

    // Diet match
    const matchDiet = currentDiet === 'all' || item.diet === currentDiet;

    // Search query match
    const matchSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());

    return matchCategory && matchDiet && matchSearch;
  });

  if (filteredItems.length === 0) {
    menuContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
        <i class="fas fa-utensils" style="font-size: 3rem; color: var(--gold-accent); margin-bottom: 16px;"></i>
        <h3 style="font-size: 1.4rem; font-family: 'Cinzel', serif;">No Dishes Found</h3>
        <p style="color: var(--text-muted); margin-top: 8px;">Try clearing your search or changing dietary filters.</p>
      </div>
    `;
    return;
  }

  menuContainer.innerHTML = filteredItems.map(item => {
    const selectedIndex = selectedPortions[item.id] || 0;
    const currentPortion = item.portions[selectedIndex];

    const fallbackImg = item.diet === 'veg' ? 'assets/malai_chaap.jpg' : 'assets/butter_chicken.jpg';
    const itemImg = item.image || fallbackImg;

    return `
      <div class="menu-card" data-id="${item.id}">
        <div class="menu-card-img-wrapper">
          <img src="${itemImg}" alt="${item.name}" class="menu-card-img" loading="lazy" />
          <div class="card-diet-badge ${item.diet}">
            <div class="dot-icon"></div>
            <span>${item.diet === 'veg' ? 'PURE VEG' : 'NON-VEG'}</span>
          </div>
          ${item.popular ? `<div class="card-tag-popular">🔥 CHEF SPECIAL</div>` : ''}
        </div>
        
        <div class="menu-card-body">
          <div class="menu-card-header">
            <h3 class="item-title">${item.name}</h3>
          </div>
          <p class="item-desc">${item.desc}</p>
          
          <div class="portion-size-selector">
            <span class="portion-label">Select Quantity / Size:</span>
            <div class="portion-options">
              ${item.portions.map((p, idx) => `
                <button type="button" 
                  class="portion-chip ${idx === selectedIndex ? 'selected' : ''}"
                  onclick="selectPortion('${item.id}', ${idx})">
                  ${p.size}
                </button>
              `).join('')}
            </div>
          </div>
          
          <div class="menu-card-footer">
            <div class="price-display">
              <span class="price-val">₹${currentPortion.price}</span>
              <span class="price-portion-text">for ${currentPortion.size}</span>
            </div>
            
            <button type="button" class="add-cart-btn" onclick="addToCart('${item.id}')">
              <i class="fas fa-plus"></i> Add to Order
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function selectPortion(itemId, index) {
  selectedPortions[itemId] = index;
  renderMenu();
}

// Cart Operations
function addToCart(itemId) {
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  const portionIndex = selectedPortions[itemId] || 0;
  const portion = item.portions[portionIndex];

  const cartItemKey = `${itemId}_${portion.size}`;
  const existingCartItem = cart.find(ci => ci.key === cartItemKey);

  if (existingCartItem) {
    existingCartItem.quantity += 1;
  } else {
    cart.push({
      key: cartItemKey,
      id: item.id,
      name: item.name,
      portion: portion.size,
      price: portion.price,
      quantity: 1,
      diet: item.diet
    });
  }

  updateCartUI();
  showToast(`✓ Added <strong>${item.name} (${portion.size})</strong> to cart!`);
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.innerHTML = `<i class="fas fa-check-circle" style="color: var(--gold-accent);"></i> <span>${message}</span>`;
  
  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function updateQuantity(key, delta) {
  const itemIndex = cart.findIndex(ci => ci.key === key);
  if (itemIndex > -1) {
    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
    }
  }
  updateCartUI();
}

function updateCartUI() {
  const cartBody = document.getElementById('cartItemsBody');
  const cartCountBadges = document.querySelectorAll('.cart-count-badge');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const mobileCartTotal = document.getElementById('mobileCartTotal');

  const totalCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalAmount = cart.reduce((sum, ci) => sum + (ci.price * ci.quantity), 0);

  cartCountBadges.forEach(badge => badge.textContent = totalCount);

  if (cartSubtotal) cartSubtotal.textContent = `₹${totalAmount}`;
  if (mobileCartTotal) mobileCartTotal.textContent = `₹${totalAmount} (${totalCount} Items)`;

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty-state">
        <i class="fas fa-shopping-bag"></i>
        <h4>Your Order is Empty</h4>
        <p style="font-size: 0.85rem; margin-top: 6px;">Add delicious dishes from our Royal menu to place your order!</p>
      </div>
    `;
    return;
  }

  cartBody.innerHTML = cart.map(ci => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-title">${ci.name}</div>
        <div class="cart-item-portion">Size: <strong>${ci.portion}</strong> | ₹${ci.price} each</div>
        <div class="cart-item-price">Total: ₹${ci.price * ci.quantity}</div>
      </div>
      <div class="cart-item-qty">
        <button type="button" class="qty-btn" onclick="updateQuantity('${ci.key}', -1)">-</button>
        <span class="qty-val">${ci.quantity}</span>
        <button type="button" class="qty-btn" onclick="updateQuantity('${ci.key}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

// WhatsApp Order Generation
function processWhatsAppOrder() {
  if (cart.length === 0) {
    alert('Please add items to your cart before proceeding to checkout.');
    return;
  }

  const nameInput = document.getElementById('custName');
  const phoneInput = document.getElementById('custPhone');
  const addressInput = document.getElementById('custAddress');
  const instructionsInput = document.getElementById('cartInstructions');

  const name = nameInput ? nameInput.value.trim() : '';
  const phone = phoneInput ? phoneInput.value.trim() : '';
  const address = addressInput ? addressInput.value.trim() : '';
  const instructions = instructionsInput ? instructionsInput.value.trim() : '';

  if (!name || !phone || !address) {
    openCheckoutModal();
    return;
  }

  const totalAmount = cart.reduce((sum, ci) => sum + (ci.price * ci.quantity), 0);

  let message = `*NEW ORDER - RAJ RASOI*\n`;
  message += `_Feel the Royal Taste_\n`;
  message += `----------------------------------------\n`;
  message += `👤 *Customer*: ${name}\n`;
  message += `📞 *Phone*: ${phone}\n`;
  message += `📍 *Delivery Address*: ${address}\n`;
  if (instructions) {
    message += `📝 *Notes*: ${instructions}\n`;
  }
  message += `----------------------------------------\n`;
  message += `🍽️ *ORDERED ITEMS*:\n`;

  cart.forEach((ci, i) => {
    message += `${i + 1}. *${ci.name}* (${ci.portion}) x ${ci.quantity} = ₹${ci.price * ci.quantity}\n`;
  });

  message += `----------------------------------------\n`;
  message += `💰 *TOTAL AMOUNT*: ₹${totalAmount}\n`;
  message += `🚚 *Delivery*: FREE (South Delhi)\n`;
  message += `----------------------------------------\n`;
  message += `Thank you for choosing RAJ RASOI!`;

  const encodedMsg = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/918595163517?text=${encodedMsg}`;

  window.open(whatsappUrl, '_blank');
}

// Delivery Location Eligibility Checker
function checkDeliveryArea() {
  const input = document.getElementById('deliverySearchInput');
  const msgBox = document.getElementById('deliveryResultMsg');
  if (!input || !msgBox) return;

  const query = input.value.trim().toLowerCase();
  if (!query) {
    msgBox.textContent = 'Please enter your area or pincode in South Delhi.';
    msgBox.className = 'delivery-result-msg info';
    return;
  }

  const isEligible = SOUTH_DELHI_AREAS.some(area => query.includes(area) || area.includes(query));

  if (isEligible) {
    msgBox.innerHTML = '🎉 <strong>Great News!</strong> FREE Home Delivery is available in your area (30-40 mins).';
    msgBox.className = 'delivery-result-msg success';
  } else {
    msgBox.innerHTML = '📍 We deliver all across <strong>South Delhi</strong>! Place your order via WhatsApp or call us directly at <strong>+91 8595163517</strong>.';
    msgBox.className = 'delivery-result-msg info';
  }
}

// Event Listeners & Modals
function initEventListeners() {
  // Category tabs
  const catTabs = document.querySelectorAll('.cat-tab');
  catTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      catTabs.forEach(t => t.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentCategory = target.getAttribute('data-cat');
      renderMenu();
    });
  });

  // Dietary filter buttons
  const dietBtns = document.querySelectorAll('.diet-btn');
  dietBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      dietBtns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentDiet = target.getAttribute('data-diet');
      renderMenu();
    });
  });

  // Search input
  const searchInput = document.getElementById('menuSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Theme toggle button
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // Cart drawer triggers
  const cartTrigger = document.getElementById('cartBtnTrigger');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartOverlay = document.getElementById('cartDrawerOverlay');

  if (cartTrigger) cartTrigger.addEventListener('click', openCartDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);
}

function openCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartDrawerOverlay');
  if (drawer) drawer.classList.add('active');
  if (overlay) overlay.classList.add('active');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartDrawerOverlay');
  if (drawer) drawer.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}

// Payment State & Configuration
let currentPaymentMethod = 'upi';
const MERCHANT_UPI_ID = '8595163517@paytm';
const MERCHANT_NAME = 'RAJ RASOI';
let currentOrderReceipt = null;

function openCheckoutModal() {
  if (cart.length === 0) {
    alert('Please add items to your cart before proceeding to payment.');
    return;
  }
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.add('active');

  const totalAmount = cart.reduce((sum, ci) => sum + (ci.price * ci.quantity), 0);
  
  // Update amounts across payment views
  const upiAmtText = document.getElementById('upiAmountText');
  const rzpAmtText = document.getElementById('razorpayAmountText');
  if (upiAmtText) upiAmtText.textContent = `Total Amount to Pay: ₹${totalAmount}`;
  if (rzpAmtText) rzpAmtText.textContent = `Total Payable Amount: ₹${totalAmount}`;

  updateUpiQrView(totalAmount);
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.remove('active');
}

function selectPaymentMethod(method) {
  currentPaymentMethod = method;

  // Update tab cards UI
  const cards = document.querySelectorAll('.payment-option-card');
  cards.forEach(card => {
    if (card.getAttribute('data-method') === method) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });

  // Switch visible panel
  const upiPanel = document.getElementById('upiPaymentView');
  const rzpPanel = document.getElementById('razorpayPaymentView');
  const codPanel = document.getElementById('codPaymentView');

  if (upiPanel) upiPanel.style.display = method === 'upi' ? 'block' : 'none';
  if (rzpPanel) rzpPanel.style.display = method === 'razorpay' ? 'block' : 'none';
  if (codPanel) codPanel.style.display = method === 'cod' ? 'block' : 'none';
}

function updateUpiQrView(amount) {
  const upiString = `upi://pay?pa=${MERCHANT_UPI_ID}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent('Order at RAJ RASOI')}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiString)}`;

  const qrImg = document.getElementById('upiQrCodeImg');
  if (qrImg) qrImg.src = qrUrl;

  const btnGPay = document.getElementById('btnPayGPay');
  const btnPhonePe = document.getElementById('btnPayPhonePe');

  if (btnGPay) btnGPay.href = upiString;
  if (btnPhonePe) btnPhonePe.href = upiString;
}

function copyUpiVpa() {
  navigator.clipboard.writeText(MERCHANT_UPI_ID).then(() => {
    alert(`UPI ID ${MERCHANT_UPI_ID} copied to clipboard!`);
  }).catch(() => {
    alert(`UPI ID: ${MERCHANT_UPI_ID}`);
  });
}

function triggerRazorpayCheckout() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  if (!name || !phone || !address) {
    alert('Please fill in your Name, Phone Number, and Delivery Address first.');
    return;
  }

  const totalAmount = cart.reduce((sum, ci) => sum + (ci.price * ci.quantity), 0);

  // Razorpay Standard Integration Options
  const options = {
    key: "rzp_test_RR_SaketKeyDemo", // Test Key ID - Replace with Live Razorpay Key ID
    amount: totalAmount * 100, // Amount in paise
    currency: "INR",
    name: "RAJ RASOI",
    description: "Food Delivery Order - Saket, South Delhi",
    image: "assets/malai_chaap.jpg",
    handler: function (response) {
      // Payment Success Callback
      const paymentId = response.razorpay_payment_id || `PAY_${Date.now().toString().slice(-6)}`;
      completeOrder('Razorpay Online', paymentId);
    },
    prefill: {
      name: name,
      contact: phone
    },
    theme: {
      color: "#8B1E1E"
    },
    modal: {
      ondismiss: function() {
        console.log('Razorpay modal closed');
      }
    }
  };

  if (typeof Razorpay !== 'undefined') {
    try {
      const rzp = new Razorpay(options);
      rzp.open();
    } catch (err) {
      // Fallback for simulation mode if test key isn't active on server backend
      simulateRazorpayDemo(name, phone, totalAmount);
    }
  } else {
    simulateRazorpayDemo(name, phone, totalAmount);
  }
}

function simulateRazorpayDemo(name, phone, amount) {
  const confirmRzp = confirm(`[Razorpay Payment Gateway Gateway Ready]\n\nPayable: ₹${amount}\nCustomer: ${name} (${phone})\n\nClick OK to simulate successful online payment approval.`);
  if (confirmRzp) {
    const mockPayId = `pay_RZP_${Math.floor(100000 + Math.random() * 900000)}`;
    completeOrder('Razorpay (Cards/UPI)', mockPayId);
  }
}

function handleCheckoutSubmission(e) {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  if (!name || !phone || !address) {
    alert('Please fill all required delivery details.');
    return;
  }

  if (currentPaymentMethod === 'upi') {
    const mockUpiRef = `UPI_${Math.floor(100000 + Math.random() * 900000)}`;
    completeOrder('UPI App / QR Code', mockUpiRef);
  } else if (currentPaymentMethod === 'cod') {
    completeOrder('Cash on Delivery (COD)', 'COD_PENDING');
  }
}

function completeOrder(paymentMethodName, refId) {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const instructions = document.getElementById('cartInstructions')?.value.trim() || '';

  const totalAmount = cart.reduce((sum, ci) => sum + (ci.price * ci.quantity), 0);
  const orderId = `RR-${Math.floor(1000 + Math.random() * 9000)}`;

  currentOrderReceipt = {
    orderId,
    name,
    phone,
    address,
    instructions,
    paymentMethod: paymentMethodName,
    refId,
    items: [...cart],
    totalAmount,
    date: new Date().toLocaleString()
  };

  closeCheckoutModal();
  closeCartDrawer();
  
  // Clear Cart
  cart = [];
  updateCartUI();

  // Show Success Receipt Modal
  showPaymentSuccessModal(currentOrderReceipt);
}

function showPaymentSuccessModal(receipt) {
  const modal = document.getElementById('paymentSuccessModal');
  const detailsBox = document.getElementById('orderReceiptDetails');

  if (detailsBox) {
    detailsBox.innerHTML = `
      <div style="font-weight: 800; font-size: 1rem; color: var(--primary-red); margin-bottom: 8px;">
        Order ID: ${receipt.orderId}
      </div>
      <div><strong>Customer:</strong> ${receipt.name} (${receipt.phone})</div>
      <div><strong>Address:</strong> ${receipt.address}</div>
      <div><strong>Payment Mode:</strong> ${receipt.paymentMethod}</div>
      <div><strong>Txn Reference:</strong> <code>${receipt.refId}</code></div>
      <div style="margin-top: 10px; border-top: 1px dashed var(--border-color); padding-top: 8px;">
        <strong>Items Ordered:</strong>
        <ul style="margin-left: 18px; margin-top: 4px;">
          ${receipt.items.map(item => `<li>${item.name} (${item.portion}) x ${item.quantity} = ₹${item.price * item.quantity}</li>`).join('')}
        </ul>
      </div>
      <div style="margin-top: 8px; font-weight: 800; font-size: 1.05rem; color: var(--text-main);">
        Total Amount: ₹${receipt.totalAmount} (Free Delivery)
      </div>
    `;
  }

  if (modal) modal.classList.add('active');
}

function closePaymentSuccessModal() {
  const modal = document.getElementById('paymentSuccessModal');
  if (modal) modal.classList.remove('active');
}

function sendReceiptToWhatsApp() {
  if (!currentOrderReceipt) return;

  const r = currentOrderReceipt;
  let msg = `*CONFIRMED ORDER RECEIPT - RAJ RASOI*\n`;
  msg += `----------------------------------------\n`;
  msg += `🧾 *Order ID*: ${r.orderId}\n`;
  msg += `👤 *Customer*: ${r.name}\n`;
  msg += `📞 *Phone*: ${r.phone}\n`;
  msg += `📍 *Delivery Address*: ${r.address}\n`;
  msg += `💳 *Payment Method*: ${r.paymentMethod} (Ref: ${r.refId})\n`;
  if (r.instructions) msg += `📝 *Notes*: ${r.instructions}\n`;
  msg += `----------------------------------------\n`;
  msg += `🍽️ *ITEMS*:\n`;
  r.items.forEach((ci, i) => {
    msg += `${i + 1}. *${ci.name}* (${ci.portion}) x ${ci.quantity} = ₹${ci.price * ci.quantity}\n`;
  });
  msg += `----------------------------------------\n`;
  msg += `💰 *TOTAL PAID*: ₹${r.totalAmount}\n`;
  msg += `----------------------------------------\n`;

  window.open(`https://wa.me/918595163517?text=${encodeURIComponent(msg)}`, '_blank');
}

function openCateringModal() {
  const modal = document.getElementById('cateringModal');
  if (modal) modal.classList.add('active');
}

function closeCateringModal() {
  const modal = document.getElementById('cateringModal');
  if (modal) modal.classList.remove('active');
}

function submitCateringForm(e) {
  e.preventDefault();
  const name = document.getElementById('catName').value;
  const phone = document.getElementById('catPhone').value;
  const guests = document.getElementById('catGuests').value;
  const date = document.getElementById('catDate').value;
  const notes = document.getElementById('catNotes').value;

  let msg = `*CATERING ENQUIRY - RAJ RASOI*\n`;
  msg += `----------------------------------------\n`;
  msg += `👤 *Name*: ${name}\n`;
  msg += `📞 *Phone*: ${phone}\n`;
  msg += `👥 *Expected Guests*: ${guests}\n`;
  msg += `📅 *Event Date*: ${date}\n`;
  if (notes) msg += `📝 *Requirements*: ${notes}\n`;
  msg += `----------------------------------------\n`;

  window.open(`https://wa.me/918595163517?text=${encodeURIComponent(msg)}`, '_blank');
  closeCateringModal();
}

