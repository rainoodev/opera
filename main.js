/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// 1. Data Definitions (Menu Categories & Products in Egyptian Pounds)
const CATEGORIES = [
  { id: 'tortes', name: 'تورتات وكيك فاخر' },
  { id: 'eastern', name: 'حلويات شرقية ملكية' },
  { id: 'french', name: 'حلويات غربية فرنسية' }
];

const PRODUCTS = [
  // 1. تورتات وكيك فاخر
  {
    id: 't-1',
    name: 'تورتة الشوكولاتة المخملية بالذهب',
    price: 240,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-2',
    name: 'تورتة الفراولة والكريمة الملكية',
    price: 210,
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bdf7af244?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-3',
    name: 'تورتة الكراميل المملح والبيكان المحمص',
    price: 260,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-4',
    name: 'كيك الفستق الوردي الفاخر',
    price: 190,
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-5',
    name: 'تورتة المانجو والباشن فروت الاستوائية',
    price: 230,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-6',
    name: 'كيكة الريد فيلفيت بجبنة الكريمة الغنية',
    price: 200,
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-7',
    name: 'تورتة فادج الشوكولاتة الداكنة البلجيكية',
    price: 250,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },
  {
    id: 't-8',
    name: 'كيكة الليمون المنعش والتوت الأزرق',
    price: 180,
    image: 'https://images.unsplash.com/photo-1571115177098-24ec4209350a?w=800&auto=format&fit=crop&q=80',
    category: 'tortes'
  },

  // 2. شرقي ملكي
  {
    id: 'e-1',
    name: 'بقلاوة بالفستق الحلبي والذهب',
    price: 180,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1db207fa6?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-2',
    name: 'كنافة نابلسية بالجبن العكاوي الفاخر',
    price: 120,
    image: 'https://images.unsplash.com/photo-1541014741259-df5290dbf829?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-3',
    name: 'بسبوسة الهيل واللوز الذهبي المقرمش',
    price: 95,
    image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-4',
    name: 'معمول التمر الملكي برائحة الهيل',
    price: 85,
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-5',
    name: 'أصابع زينب المقرمشة بالسمن البلدي',
    price: 80,
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-6',
    name: 'عيون المها المكرملة بالفستق الناعم',
    price: 90,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-7',
    name: 'غريبة الهيل الذائبة واللوز المحمص',
    price: 110,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },
  {
    id: 'e-8',
    name: 'كنافة بين نارين بالقشطة البلدية الطازجة',
    price: 135,
    image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=800&auto=format&fit=crop&q=80',
    category: 'eastern'
  },

  // 3. حلويات غربية فرنسية
  {
    id: 'f-1',
    name: 'ماكرون باريسي مشكّل بنكهات غنية',
    price: 140,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-2',
    name: 'تارت التوت البري الطازج بالكريمة الفرنسية',
    price: 160,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-3',
    name: 'ميل فوي الكاسترد الملكي المقرمش',
    price: 110,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-4',
    name: 'ترافل الشوكولاتة الداكنة بلمسة الكاكاو',
    price: 150,
    image: 'https://images.unsplash.com/photo-1548907040-4d42b52145ca?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-5',
    name: 'إكلير فرنسي كلاسيكي بالشوكولاتة البلجيكية',
    price: 85,
    image: 'https://images.unsplash.com/photo-1603532612281-482a3dd41336?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-6',
    name: 'كريم بروليه الفانيليا والطبقة المكرملة المقرمشة',
    price: 95,
    image: 'https://images.unsplash.com/photo-1470124118117-052baf1a0c5f?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-7',
    name: 'موس الشوكولاتة الداكنة الغني بالبندق',
    price: 100,
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  },
  {
    id: 'f-8',
    name: 'كرويسان اللوز المحمص والزبدة الفرنسية',
    price: 75,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop&q=80',
    category: 'french'
  }
];

// 2. State Store
let cartItems = [];
let isCartOpen = false;
let isOrdered = false;
let currentCartView = 'cart'; // 'cart' or 'checkout'
let clientName = '';
let clientPhone = '';
let clientAddress = '';
let clientNotes = '';

// 3. Select DOM Elements
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartBadge = document.getElementById('cart-badge');
const sideDrawerCart = document.getElementById('side-drawer-cart');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartFooterSection = document.getElementById('cart-footer-section');
const checkoutBtn = document.getElementById('checkout-btn');
const totalPriceEl = document.getElementById('total-price');

const floatingBottomBar = document.getElementById('floating-bottom-bar');
const floatingItemCount = document.getElementById('floating-item-count');
const floatingItemText = document.getElementById('floating-item-text');
const floatingTotalPrice = document.getElementById('floating-total-price');

const menuCategoriesNav = document.getElementById('menu-categories-nav');
const menuSectionsContainer = document.getElementById('menu-sections-container');

// 4. Initial Rendering of Products
function renderMenu() {
  if (!menuSectionsContainer) return;
  menuSectionsContainer.innerHTML = '';

  CATEGORIES.forEach(cat => {
    const section = document.createElement('div');
    section.id = cat.id;
    section.className = 'scroll-mt-36 space-y-10';

    const categoryProducts = PRODUCTS.filter(p => p.category === cat.id);

    // Section header
    let sectionHTML = `
      <div class="reveal-item flex items-center gap-4 justify-start border-b border-[#E0D7C6] pb-4">
        <div class="w-3 h-3 rounded-full bg-[#C5A021]"></div>
        <h3 class="font-serif text-xl sm:text-2xl font-bold text-[#3E2723] tracking-wide">
          ${cat.name}
        </h3>
        <span class="text-xs text-[#C5A021] font-semibold font-sans">
          (${categoryProducts.length} صنف فاخر)
        </span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full">
    `;

    // Cards layout per requirements
    categoryProducts.forEach((product, idx) => {
      const staggerClass = 'stagger-' + ((idx % 4) + 1);
      sectionHTML += `
        <div class="reveal-item ${staggerClass} bg-white rounded-xl overflow-hidden border border-[#E0D7C6]/60 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group h-full">
          <!-- Product Image Frame -->
          <div class="relative aspect-[4/3] overflow-hidden bg-[#F5F1EA] flex-shrink-0">
            <img
              src="${product.image}"
              alt="${product.name}"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none"></div>
          </div>

          <!-- Product Details -->
          <div class="p-5 flex-grow flex flex-col justify-between text-right">
            <div class="space-y-1">
              <h4 class="font-serif text-base sm:text-lg font-bold text-[#3E2723] group-hover:text-[#C5A021] transition-colors leading-snug">
                ${product.name}
              </h4>
            </div>
            
            <!-- Price and button layout (Button right side, Price left side) -->
            <div class="flex items-center justify-between mt-4 pt-3 border-t border-[#E0D7C6]/30">
              <button
                class="add-to-cart-btn w-10 h-10 flex items-center justify-center bg-[#3E2723]/5 hover:bg-[#C5A021]/15 text-[#3E2723] hover:text-[#C5A021] rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C5A021]/30"
                data-id="${product.id}"
                aria-label="إضافة للسلة"
              >
                <!-- Inline SVG Plus -->
                <svg class="w-5 h-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
              <span class="text-[#C5A021] font-sans font-bold text-sm sm:text-base tracking-wide">
                ${product.price} ج.م
              </span>
            </div>
          </div>
        </div>
      `;
    });

    sectionHTML += '</div>';
    section.innerHTML = sectionHTML;
    menuSectionsContainer.appendChild(section);
  });

  // Attach event listeners to Add to Cart buttons
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = btn.getAttribute('data-id');
      const product = PRODUCTS.find(p => p.id === productId);
      if (product) {
        addToCart(product);
      }
    });
  });

  // Apply reveal animations to newly rendered items
  applyRevealAnimations();
}

// 5. Cart Actions
function addToCart(product) {
  isOrdered = false; // Reset order success view on new add
  currentCartView = 'cart'; // Reset to show the products list
  const existingItem = cartItems.find(item => item.product.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({ product, quantity: 1 });
  }
  updateUI();
}

function updateQuantity(productId, quantity) {
  if (quantity <= 0) {
    cartItems = cartItems.filter(item => item.product.id !== productId);
  } else {
    const item = cartItems.find(item => item.product.id === productId);
    if (item) {
      item.quantity = quantity;
    }
  }
  updateUI();
}

function updateUI() {
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Update header/nav badge
  if (cartBadge) {
    cartBadge.textContent = cartCount;
    if (cartCount > 0) {
      cartBadge.classList.remove('hidden');
    } else {
      cartBadge.classList.add('hidden');
    }
  }

  // Update Floating Bottom Bar
  if (floatingBottomBar) {
    if (cartCount > 0) {
      floatingBottomBar.classList.remove('translate-y-28', 'opacity-0', 'pointer-events-none');
      floatingBottomBar.classList.add('translate-y-0', 'opacity-100');
      if (floatingItemCount) floatingItemCount.textContent = cartCount;
      if (floatingItemText) {
        floatingItemText.textContent = cartCount === 1 ? 'منتج' : cartCount === 2 ? 'منتجين' : 'منتجات';
      }
      if (floatingTotalPrice) floatingTotalPrice.textContent = `${totalPrice} ج.م`;
    } else {
      floatingBottomBar.classList.add('translate-y-28', 'opacity-0', 'pointer-events-none');
      floatingBottomBar.classList.remove('translate-y-0', 'opacity-100');
    }
  }

  // Render Cart Drawer Contents
  renderCartDrawer(cartCount, totalPrice);
}

function renderCartDrawer(cartCount, totalPrice) {
  if (!cartItemsContainer) return;

  if (isOrdered) {
    // Success view
    cartItemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-6 space-y-5 my-auto">
        <div class="w-16 h-16 bg-[#C5A021]/10 rounded-full flex items-center justify-center border border-[#C5A021]/20 text-[#C5A021]">
          <svg class="w-10 h-10 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="font-serif text-xl font-bold text-[#3E2723]">
          تم استقبال طلبك بنجاح!
        </h3>
        <p class="text-sm text-[#3E2723]/70 leading-relaxed max-w-xs text-center">
          شكراً لاختيارك حلويات أوبرا الفاخرة بمصر. نقوم الآن بتحضير طلبك بعناية فائقة لضمان تجربة طعم لا تُنسى.
        </p>
        <button
          id="cart-success-back-btn"
          class="mt-4 px-6 py-2.5 bg-[#C5A021] hover:bg-[#A38216] text-[#FAF7F2] text-sm font-semibold rounded-md shadow-md transition-all duration-300 cursor-pointer focus:outline-none"
        >
          العودة للتسوق
        </button>
      </div>
    `;
    if (cartFooterSection) cartFooterSection.classList.add('hidden');

    const backBtn = document.getElementById('cart-success-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', closeCart);
    }
    return;
  }

  if (cartItems.length === 0) {
    currentCartView = 'cart'; // Reset for next time
    // Empty Cart
    cartItemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-[#3E2723]/50 my-auto">
        <svg class="w-12 h-12 stroke-[1] text-[#C5A021]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        <p class="text-sm font-medium">سلة المشتريات فارغة حالياً</p>
        <button
          id="cart-browse-btn"
          class="text-xs text-[#C5A021] hover:underline cursor-pointer font-medium"
        >
          تصفح قائمة الحلويات الفاخرة
        </button>
      </div>
    `;
    if (cartFooterSection) cartFooterSection.classList.add('hidden');

    const browseBtn = document.getElementById('cart-browse-btn');
    if (browseBtn) {
      browseBtn.addEventListener('click', closeCart);
    }
    return;
  }

  // Active items
  if (cartFooterSection) cartFooterSection.classList.remove('hidden');
  if (totalPriceEl) totalPriceEl.textContent = `${totalPrice} ج.م`;

  if (currentCartView === 'cart') {
    // Show cart items
    if (checkoutBtn) {
      checkoutBtn.innerHTML = `<span>تابع الطلب</span>`;
    }

    let cartHTML = '';
    cartItems.forEach(item => {
      cartHTML += `
        <div class="flex items-center gap-4 bg-white p-4 rounded-lg border border-[#E0D7C6]/50 shadow-xs">
          <img
            src="${item.product.image}"
            alt="${item.product.name}"
            class="w-16 h-16 object-cover rounded bg-[#F5F1EA] flex-shrink-0"
            referrerpolicy="no-referrer"
          />
          <div class="flex-grow min-w-0">
            <h4 class="font-serif text-sm font-bold text-[#3E2723] truncate">
              ${item.product.name}
            </h4>
            <span class="text-xs text-[#C5A021] block mt-1 font-sans font-semibold">
              ${item.product.price} ج.م
            </span>

            <div class="flex items-center gap-2.5 mt-2">
              <button
                class="qty-minus-btn w-6 h-6 rounded-full border border-[#E0D7C6] flex items-center justify-center text-[#3E2723] hover:bg-[#F5F1EA] transition-colors cursor-pointer focus:outline-none"
                data-id="${item.product.id}"
              >
                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M18 12H6" />
                </svg>
              </button>
              <span class="text-xs font-semibold text-[#3E2723] w-4 text-center font-sans">
                ${item.quantity}
              </span>
              <button
                class="qty-plus-btn w-6 h-6 rounded-full border border-[#E0D7C6] flex items-center justify-center text-[#3E2723] hover:bg-[#F5F1EA] transition-colors cursor-pointer focus:outline-none"
                data-id="${item.product.id}"
              >
                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v12m6-6H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
    });

    cartItemsContainer.innerHTML = cartHTML;

    // Attach event listeners to cart controls
    document.querySelectorAll('.qty-minus-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = cartItems.find(i => i.product.id === id);
        if (item) {
          updateQuantity(id, item.quantity - 1);
        }
      });
    });

    document.querySelectorAll('.qty-plus-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = cartItems.find(i => i.product.id === id);
        if (item) {
          updateQuantity(id, item.quantity + 1);
        }
      });
    });

  } else if (currentCartView === 'checkout') {
    // Show checkout user data form
    if (checkoutBtn) {
      checkoutBtn.innerHTML = `<span>تأكيد الطلب وإرسال للواتساب</span>`;
    }

    cartItemsContainer.innerHTML = `
      <div class="space-y-5 text-right">
        <div class="border-b border-[#E0D7C6]/50 pb-3">
          <h3 class="font-serif text-lg font-bold text-[#3E2723]">بيانات التوصيل والطلب</h3>
          <p class="text-xs text-[#3E2723]/60 mt-1">الرجاء إدخال بياناتك بدقة لتأكيد وتجهيز الطلب بشكل أسرع.</p>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-[#3E2723] mb-1.5">الاسم بالكامل <span class="text-red-500">*</span></label>
            <input 
              type="text" 
              id="client-name" 
              placeholder="مثال: أحمد محمد عبد الله" 
              value="${clientName}"
              class="w-full p-3 bg-white border border-[#E0D7C6] rounded-xl text-sm text-[#3E2723] focus:outline-none focus:border-[#C5A021] focus:ring-1 focus:ring-[#C5A021] transition-colors" 
              required
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-[#3E2723] mb-1.5">رقم الهاتف <span class="text-red-500">*</span></label>
            <input 
              type="tel" 
              id="client-phone" 
              placeholder="مثال: 01xxxxxxxxx" 
              value="${clientPhone}"
              class="w-full p-3 bg-white border border-[#E0D7C6] rounded-xl text-sm text-[#3E2723] focus:outline-none focus:border-[#C5A021] focus:ring-1 focus:ring-[#C5A021] transition-colors" 
              required
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-[#3E2723] mb-1.5">عنوان التوصيل بالتفصيل <span class="text-red-500">*</span></label>
            <textarea 
              id="client-address" 
              placeholder="المدينة، اسم الشارع، رقم المنزل، رقم الشقة أو الطابق" 
              rows="3"
              class="w-full p-3 bg-white border border-[#E0D7C6] rounded-xl text-sm text-[#3E2723] focus:outline-none focus:border-[#C5A021] focus:ring-1 focus:ring-[#C5A021] transition-colors" 
              required
            >${clientAddress}</textarea>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#3E2723] mb-1.5">ملاحظات خاصة (اختياري)</label>
            <textarea 
              id="client-notes" 
              placeholder="مثال: موعد تسليم مفضل، تفاصيل إضافية للعنوان..." 
              rows="2"
              class="w-full p-3 bg-white border border-[#E0D7C6] rounded-xl text-sm text-[#3E2723] focus:outline-none focus:border-[#C5A021] focus:ring-1 focus:ring-[#C5A021] transition-colors"
            >${clientNotes}</textarea>
          </div>
        </div>

        <div class="pt-2 border-t border-[#E0D7C6]/30 flex justify-start">
          <button 
            id="back-to-cart-link"
            class="text-xs text-[#C5A021] hover:text-[#A38216] flex items-center gap-1.5 font-bold focus:outline-none cursor-pointer transition-colors"
          >
            <span>← العودة لتعديل المنتجات المضافة</span>
          </button>
        </div>
      </div>
    `;

    // Attach input sync event listeners to preserve state immediately
    const nameInput = document.getElementById('client-name');
    if (nameInput) nameInput.addEventListener('input', (e) => { clientName = e.target.value; });

    const phoneInput = document.getElementById('client-phone');
    if (phoneInput) phoneInput.addEventListener('input', (e) => { clientPhone = e.target.value; });

    const addressInput = document.getElementById('client-address');
    if (addressInput) addressInput.addEventListener('input', (e) => { clientAddress = e.target.value; });

    const notesInput = document.getElementById('client-notes');
    if (notesInput) notesInput.addEventListener('input', (e) => { clientNotes = e.target.value; });

    // Attach back to cart action
    const backBtn = document.getElementById('back-to-cart-link');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        currentCartView = 'cart';
        updateUI();
      });
    }
  }
}

// 6. Drawer Open/Close controls
function openCart() {
  isCartOpen = true;
  if (sideDrawerCart && cartOverlay) {
    sideDrawerCart.classList.add('open');
    cartOverlay.classList.add('active');
  }
  updateUI();
}

function closeCart() {
  isCartOpen = false;
  if (sideDrawerCart && cartOverlay) {
    sideDrawerCart.classList.remove('open');
    cartOverlay.classList.remove('active');
  }
}

// 7. Setup Categories Navbar & quick scroll with ScrollSpy & centered underlines
function setupNavigation() {
  if (!menuCategoriesNav) return;
  menuCategoriesNav.innerHTML = '';

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.id = `nav-btn-${cat.id}`;
    btn.className = 'nav-category-btn px-4 py-2 text-xs sm:text-sm font-bold text-[#3E2723]/80 hover:text-[#C5A021] transition-all duration-300 relative group cursor-pointer focus:outline-none';
    btn.innerHTML = `
      ${cat.name}
      <span class="nav-underline absolute bottom-0 left-0 right-0 mx-auto w-0 h-0.5 bg-[#C5A021] group-hover:w-full transition-all duration-300"></span>
    `;
    btn.addEventListener('click', () => {
      scrollToSection(cat.id);
      setActiveNav(cat.id);
    });
    menuCategoriesNav.appendChild(btn);
  });

  // Active category detection on scroll
  window.addEventListener('scroll', () => {
    let currentActiveId = '';
    const scrollPosition = window.scrollY + 180; // adjusted for sticky categories navbar offset

    CATEGORIES.forEach(cat => {
      const section = document.getElementById(cat.id);
      if (section) {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentActiveId = cat.id;
        }
      }
    });

    if (currentActiveId) {
      setActiveNav(currentActiveId);
    }
  });
}

function setActiveNav(catId) {
  document.querySelectorAll('.nav-category-btn').forEach(btn => {
    const underline = btn.querySelector('.nav-underline');
    if (btn.id === `nav-btn-${catId}`) {
      btn.classList.add('text-[#C5A021]');
      btn.classList.remove('text-[#3E2723]/80');
      if (underline) {
        underline.classList.add('w-full');
        underline.classList.remove('w-0');
      }
    } else {
      btn.classList.remove('text-[#C5A021]');
      btn.classList.add('text-[#3E2723]/80');
      if (underline) {
        underline.classList.remove('w-full');
        underline.classList.add('w-0');
      }
    }
  });
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    const offset = 100; // Sticky header offset
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// 8. Handle Checkout
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cartItems.length === 0) return;

    if (currentCartView === 'cart') {
      currentCartView = 'checkout';
      updateUI();
    } else {
      // Validate inputs
      const nameInput = document.getElementById('client-name');
      const phoneInput = document.getElementById('client-phone');
      const addressInput = document.getElementById('client-address');
      const notesInput = document.getElementById('client-notes');

      if (nameInput) clientName = nameInput.value.trim();
      if (phoneInput) clientPhone = phoneInput.value.trim();
      if (addressInput) clientAddress = addressInput.value.trim();
      if (notesInput) clientNotes = notesInput.value.trim();

      if (!clientName || !clientPhone || !clientAddress) {
        alert('الرجاء ملء حقول الاسم، الهاتف، والعنوان أولاً لضمان توصيل طلبك بنجاح.');
        return;
      }

      const totalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

      // Build the Arabic order message
      let message = `✨ *طلب جديد من أوبرا للحلويات الفاخرة* ✨\n\n`;
      message += `👤 *بيانات العميل:*\n`;
      message += `• *الاسم:* ${clientName}\n`;
      message += `• *الهاتف:* ${clientPhone}\n`;
      message += `• *العنوان:* ${clientAddress}\n`;
      if (clientNotes) {
        message += `• *ملاحظات:* ${clientNotes}\n`;
      }
      message += `\n📦 *المنتجات المطلوبة:*\n`;
      
      cartItems.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        message += `• *${item.product.name}* (الكمية: ${item.quantity}) - ${itemTotal} ج.م\n`;
      });
      
      message += `\n💰 *إجمالي الطلب:* ${totalPrice} ج.م\n`;
      message += `----------------------------------\n`;
      message += `شكراً لكم!`;

      // WhatsApp API URL
      const phoneNumber = "201501776162";
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

      // Open WhatsApp
      window.open(whatsappUrl, '_blank');

      isOrdered = true;
      cartItems = [];
      currentCartView = 'cart';
      clientName = '';
      clientPhone = '';
      clientAddress = '';
      clientNotes = '';
      updateUI();
    }
  });
}

// 9. Attach DOM Event Listeners
if (cartToggleBtn) {
  cartToggleBtn.addEventListener('click', openCart);
}
if (closeCartBtn) {
  closeCartBtn.addEventListener('click', closeCart);
}
if (cartOverlay) {
  cartOverlay.addEventListener('click', closeCart);
}
if (floatingBottomBar) {
  floatingBottomBar.addEventListener('click', openCart);
}

// Smooth scroll for hero CTA buttons
const heroMenuBtn = document.getElementById('hero-menu-btn');
if (heroMenuBtn) {
  heroMenuBtn.addEventListener('click', () => scrollToSection('menu'));
}

const heroStoryBtn = document.getElementById('hero-story-btn');
if (heroStoryBtn) {
  heroStoryBtn.addEventListener('click', () => scrollToSection('about'));
}

// 10. Scroll-driven Animations (Intersection Observer)
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -8% 0px', // Trigger slightly before entering fully
  threshold: 0.05
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target); // Trigger once for performance
    }
  });
}, observerOptions);

function applyRevealAnimations() {
  document.querySelectorAll('.reveal-item').forEach(el => {
    revealObserver.observe(el);
  });
}

// 11. Startup Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Force browser to start at the top of the page on refresh
  if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 50);

  renderMenu();
  setupNavigation();
  updateUI();
});
