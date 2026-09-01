/**
 * J&A ENTERPRISES - Core E-Commerce & WhatsApp Engine
 * Proprietor: MD YAQUB | "Think Big. Build Bigger."
 * Phone / WhatsApp: +91 9631883147 | Email: jaenterprises2076@gmail.com
 */

// ==========================================
// 1. DATA STORE (Products & Slabs)
// ==========================================
const STORE_DATA = {
  phone: "919631883147",
  email: "jaenterprises2076@gmail.com",
  proprietor: "MD YAQUB",
  currentTier: "wholesale", // 'retail' or 'wholesale'
  cart: [],
  products: [
    {
      id: "prod-1",
      name: "Paper Plate Raw Material - Kraft & PE Coated Rolls",
      category: "paper_plates",
      categoryName: "Paper Plates & Raw Material",
      badge: "High Demand Raw Material",
      image: "assets/paper-plates.jpg",
      description: "Premium grade heavy GSM Kraft paper reels and silver/banana leaf laminated raw material rolls for automatic & hydraulic paper plate machines.",
      unit: "kg",
      retailPrice: 68,
      wholesalePrice: 52,
      minRetailQty: 25,
      minWholesaleQty: 100,
      slabs: [
        { qty: "100 - 499 kg", price: "₹52 / kg" },
        { qty: "500 - 999 kg", price: "₹48 / kg" },
        { qty: "1000+ kg (1 Ton+)", price: "₹44 / kg (Max Wholesale)" }
      ],
      specifications: {
        "GSM Range": "80 GSM to 220 GSM",
        "Roll Width": "8 inch to 16 inch custom cut",
        "Lamination": "Silver BoPP / Kraft / Leaf Print",
        "Moisture Resistance": "100% Food Grade Barrier"
      }
    },
    {
      id: "prod-2",
      name: "Eco-Friendly Leaf Printed Buffet Plates (12 Inch)",
      category: "paper_plates",
      categoryName: "Paper Plates & Raw Material",
      badge: "Top Wholesale Seller",
      image: "assets/paper-plates.jpg",
      description: "Heavy-duty disposable party and catering buffet plates with authentic banana leaf design. Non-soggy, grease-resistant, and 100% biodegradable.",
      unit: "pack (100 pcs)",
      retailPrice: 160,
      wholesalePrice: 95,
      minRetailQty: 2,
      minWholesaleQty: 10,
      slabs: [
        { qty: "10 - 49 packs", price: "₹95 / pack (₹0.95/pc)" },
        { qty: "50 - 199 packs", price: "₹85 / pack (₹0.85/pc)" },
        { qty: "200+ packs", price: "₹75 / pack (₹0.75/pc)" }
      ],
      specifications: {
        "Plate Diameter": "12 Inches (Buffet Size)",
        "Pack Size": "100 Plates per bundle",
        "Material": "Virgin Food-Grade Board",
        "Application": "Catering, Weddings, Events, Restaurants"
      }
    },
    {
      id: "prod-3",
      name: "Silver Laminated Paper Plates & Serving Bowls",
      category: "paper_plates",
      categoryName: "Paper Plates & Raw Material",
      badge: "Commercial Grade",
      image: "assets/paper-plates.jpg",
      description: "Shiny metallic silver laminated disposable plates and round snack bowls. Rigid rim, anti-leak structure, ideal for fast food outlets and street food vendors.",
      unit: "pack (100 pcs)",
      retailPrice: 140,
      wholesalePrice: 80,
      minRetailQty: 2,
      minWholesaleQty: 10,
      slabs: [
        { qty: "10 - 49 packs", price: "₹80 / pack" },
        { qty: "50 - 199 packs", price: "₹72 / pack" },
        { qty: "200+ packs", price: "₹65 / pack" }
      ],
      specifications: {
        "Size Options": "6\", 7\", 8\" and 10\" Round",
        "Pack Size": "100 Pcs per pack",
        "Heat Resistance": "Safe for boiling curries and snacks",
        "Finish": "High-Gloss Silver Lamination"
      }
    },
    {
      id: "prod-4",
      name: "Premium Assam CTC Packaged Tea (Strong Chai Blend)",
      category: "tea",
      categoryName: "Tea (Retail & Wholesale)",
      badge: "Kadak Assam Chai",
      image: "assets/packaged-tea.jpg",
      description: "Direct-from-estate Assam CTC black tea granules producing rich amber liqueur, intense aroma, and bold brisk taste. Perfect for retail distribution and tea stalls.",
      unit: "kg",
      retailPrice: 280,
      wholesalePrice: 195,
      minRetailQty: 1,
      minWholesaleQty: 10,
      slabs: [
        { qty: "10 - 49 kg", price: "₹195 / kg" },
        { qty: "50 - 199 kg", price: "₹180 / kg" },
        { qty: "200+ kg (Jute Bags)", price: "₹165 / kg" }
      ],
      specifications: {
        "Origin": "Upper Assam & Dooars Tea Gardens",
        "Grade": "BOP / BP / Dust High Strength",
        "Packaging": "250g, 500g pouches & 25kg bulk sacks",
        "Aroma & Color": "Malty, Bright Golden Amber"
      }
    },
    {
      id: "prod-5",
      name: "Orthodox Whole Leaf Golden Blend Tea",
      category: "tea",
      categoryName: "Tea (Retail & Wholesale)",
      badge: "Export Quality",
      image: "assets/packaged-tea.jpg",
      description: "Aromatic long whole leaf Orthodox tea blended with golden tips. Offers a delicate floral bouquet and soothing smooth cup for premium consumers.",
      unit: "kg",
      retailPrice: 450,
      wholesalePrice: 320,
      minRetailQty: 1,
      minWholesaleQty: 5,
      slabs: [
        { qty: "5 - 19 kg", price: "₹320 / kg" },
        { qty: "20 - 49 kg", price: "₹290 / kg" },
        { qty: "50+ kg", price: "₹265 / kg" }
      ],
      specifications: {
        "Grade": "TGFOP1 Whole Leaf Orthodox",
        "Liquor": "Light Golden with Muscatel Notes",
        "Shelf Life": "24 Months from packaging",
        "Certification": "100% Pure Indian Tea"
      }
    },
    {
      id: "prod-6",
      name: "Authentic Khara Masala (Whole Spices Master Blend)",
      category: "khara_masala",
      categoryName: "Khara Masala",
      badge: "Pure & Unadulterated",
      image: "assets/khara-masala.jpg",
      description: "Traditional aromatic blend of whole Indian spices: Cinnamon sticks, Star Anise, Green Cardamom, Clove, Black Peppercorn, Mace (Javitri), Bay Leaves & Nutmeg.",
      unit: "kg",
      retailPrice: 720,
      wholesalePrice: 490,
      minRetailQty: 1,
      minWholesaleQty: 5,
      slabs: [
        { qty: "5 - 19 kg", price: "₹490 / kg" },
        { qty: "20 - 49 kg", price: "₹450 / kg" },
        { qty: "50+ kg (Bulk Sacks)", price: "₹420 / kg" }
      ],
      specifications: {
        "Ingredients": "Cinnamon, Cardamom, Cloves, Star Anise, Peppercorn, Tejpatta",
        "Form": "Whole Dry Spices (Sabut Khara Masala)",
        "Packaging Options": "100g, 200g sealed pouch or 5kg bag",
        "Quality": "Sun-dried, machine-cleaned, zero artificial colors"
      }
    },
    {
      id: "prod-7",
      name: "Heavy-Duty Dual-Action Scrubber Sponge Pads",
      category: "scrubbers",
      categoryName: "Scrubber Pads & Jhunna",
      badge: "High Longevity",
      image: "assets/scrubbers-jhunna.jpg",
      description: "High-density polyurethane sponge backed with tough nylon abrasive green scouring layer. Effortlessly cuts through burnt food, grease, and tough stains without scratching.",
      unit: "carton (100 pcs)",
      retailPrice: 1500,
      wholesalePrice: 650,
      minRetailQty: 1,
      minWholesaleQty: 3,
      slabs: [
        { qty: "3 - 9 cartons", price: "₹650 / carton (₹6.50/pc)" },
        { qty: "10 - 24 cartons", price: "₹580 / carton (₹5.80/pc)" },
        { qty: "25+ cartons", price: "₹520 / carton (₹5.20/pc)" }
      ],
      specifications: {
        "Sponge Dimensions": "100mm x 75mm x 30mm",
        "Layers": "Coarse Scourer + Soft Absorbent Foam",
        "Color Options": "Yellow, Green, Blue, Red assortments",
        "Carton Quantity": "100 Individual wrapped pieces"
      }
    },
    {
      id: "prod-8",
      name: "Stainless Steel Wire Scrubber (Jhunna) & Mesh Baskets",
      category: "scrubbers",
      categoryName: "Scrubber Pads & Jhunna",
      badge: "Rust-Proof Grade",
      image: "assets/scrubbers-jhunna.jpg",
      description: "Grade 410 magnetic stainless steel spiral wire scrubbers (Jhunna) paired with multi-purpose sink hanging mesh caddies. Rust-resistant, gentle on hands, tough on pots & pans.",
      unit: "bale (120 pcs)",
      retailPrice: 2160,
      wholesalePrice: 984,
      minRetailQty: 1,
      minWholesaleQty: 2,
      slabs: [
        { qty: "2 - 5 bales", price: "₹984 / bale (₹8.20/pc)" },
        { qty: "6 - 15 bales", price: "₹888 / bale (₹7.40/pc)" },
        { qty: "16+ bales", price: "₹816 / bale (₹6.80/pc)" }
      ],
      specifications: {
        "Weight per Scrubber": "15g to 25g heavy coil",
        "Wire Material": "Anti-Corrosion Stainless Steel 410",
        "Packaging": "120 pcs per master bundle with hook pack",
        "Bonus": "Free hanging wire mesh organizer basket per bale"
      }
    }
  ]
};

// ==========================================
// 2. INITIALIZATION & LOCAL STORAGE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage();
  renderProducts();
  setupEventListeners();
  updateCartUI();
});

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("ja_enterprises_cart");
    if (saved) {
      STORE_DATA.cart = JSON.parse(saved);
    }
  } catch (e) {
    console.error("Could not load cart from storage", e);
    STORE_DATA.cart = [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem("ja_enterprises_cart", JSON.stringify(STORE_DATA.cart));
  } catch (e) {
    console.error("Could not save cart", e);
  }
}

// ==========================================
// 3. CATALOG RENDERING & FILTERING
// ==========================================
let currentFilter = "all";
let searchQuery = "";

function renderProducts() {
  const container = document.getElementById("productsGrid");
  if (!container) return;

  const filtered = STORE_DATA.products.filter(prod => {
    const matchesCat = (currentFilter === "all" || prod.category === currentFilter);
    const matchesSearch = !searchQuery || 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
        <div style="font-size: 3rem; color: rgba(212, 175, 55, 0.4); margin-bottom: 1rem;">🔍</div>
        <h3 style="font-size: 1.4rem; color: #FFFFFF; margin-bottom: 0.5rem;">No Matching Products Found</h3>
        <p style="color: #94A3B8; max-width: 400px; margin: 0 auto 1.5rem;">Try adjusting your search keywords or clear category filters.</p>
        <button class="btn-primary-gold" onclick="resetFilters()">View All Products</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => {
    const isWholesale = (STORE_DATA.currentTier === "wholesale");
    const activePrice = isWholesale ? product.wholesalePrice : product.retailPrice;
    const strikePrice = isWholesale ? product.retailPrice : null;
    const minQty = isWholesale ? product.minWholesaleQty : product.minRetailQty;
    const savingsPercent = Math.round(((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100);

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="card-media-box">
          <img src="${product.image}" alt="${product.name}" class="card-product-img" loading="lazy">
          <span class="card-badge-tier">${isWholesale ? `Wholesale Tier (-${savingsPercent}%)` : `Retail Tier`}</span>
          <span class="card-badge-category">${product.categoryName.split(' ')[0]}</span>
          <button class="card-quick-view-btn" onclick="openQuickView('${product.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            Quick Specs
          </button>
        </div>

        <div class="card-content-box">
          <h3 class="card-product-title">${product.name}</h3>
          <p class="card-product-desc">${product.description}</p>

          <div class="card-moq-tag">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
            MOQ: <strong>${minQty} ${product.unit}</strong>
          </div>

          <div class="card-pricing-block">
            <div class="card-current-price">₹${activePrice.toLocaleString('en-IN')}</div>
            <span class="card-unit-text">/ ${product.unit}</span>
            ${strikePrice ? `<span class="card-retail-strikethrough">₹${strikePrice.toLocaleString('en-IN')}</span>` : ''}
          </div>

          <div class="card-action-bar">
            <div class="card-qty-row">
              <div class="qty-stepper">
                <button class="qty-btn" onclick="adjustCardQty('${product.id}', -1)" aria-label="Decrease quantity">-</button>
                <input type="number" id="qty-input-${product.id}" class="qty-input" value="${minQty}" min="${minQty}" step="1">
                <button class="qty-btn" onclick="adjustCardQty('${product.id}', 1)" aria-label="Increase quantity">+</button>
              </div>

              <button class="btn-add-cart" onclick="addProductToCart('${product.id}')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                Add to Cart
              </button>
            </div>

            <button class="btn-whatsapp-card" onclick="orderSingleProductWhatsApp('${product.id}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.53 1.771.782 2.791.782 3.182 0 5.768-2.587 5.768-5.766.001-3.183-2.584-5.768-5.768-5.768zm0-2.172c4.382 0 7.938 3.555 7.938 7.938 0 4.383-3.556 7.938-7.938 7.938-1.373 0-2.66-.353-3.784-.972l-5.247 1.374 1.398-5.112c-.702-1.185-1.105-2.571-1.105-4.228 0-4.383 3.556-7.938 7.938-7.938z"/></svg>
              Instant WhatsApp Order
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function resetFilters() {
  currentFilter = "all";
  searchQuery = "";
  const searchInput = document.getElementById("catalogSearchInput");
  if (searchInput) searchInput.value = "";
  document.querySelectorAll(".cat-filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === "all");
  });
  renderProducts();
}

function adjustCardQty(productId, delta) {
  const input = document.getElementById(`qty-input-${productId}`);
  if (!input) return;
  const product = STORE_DATA.products.find(p => p.id === productId);
  if (!product) return;

  const isWholesale = (STORE_DATA.currentTier === "wholesale");
  const minQty = isWholesale ? product.minWholesaleQty : product.minRetailQty;
  let currentVal = parseInt(input.value) || minQty;

  currentVal += delta;
  if (currentVal < minQty) currentVal = minQty;
  input.value = currentVal;
}

// ==========================================
// 4. PRICING TIER TOGGLE (Wholesale vs Retail)
// ==========================================
function switchPricingTier(tier) {
  if (STORE_DATA.currentTier === tier) return;
  STORE_DATA.currentTier = tier;

  // Update UI Switch
  const retailBtn = document.getElementById("tierBtnRetail");
  const wholesaleBtn = document.getElementById("tierBtnWholesale");
  if (retailBtn && wholesaleBtn) {
    retailBtn.classList.toggle("active", tier === "retail");
    wholesaleBtn.classList.toggle("active", tier === "wholesale");
  }

  // Notify & re-render
  showToast(`Switched to ${tier === 'wholesale' ? '🔥 Wholesale Bulk Pricing' : 'Retail Pricing'} mode`);
  renderProducts();
}

// ==========================================
// 5. CART STATE MANAGEMENT
// ==========================================
function addProductToCart(productId) {
  const product = STORE_DATA.products.find(p => p.id === productId);
  if (!product) return;

  const isWholesale = (STORE_DATA.currentTier === "wholesale");
  const minQty = isWholesale ? product.minWholesaleQty : product.minRetailQty;
  const qtyInput = document.getElementById(`qty-input-${productId}`);
  const quantity = qtyInput ? (parseInt(qtyInput.value) || minQty) : minQty;
  const price = isWholesale ? product.wholesalePrice : product.retailPrice;

  // Check if item already exists in cart with same tier
  const existingIndex = STORE_DATA.cart.findIndex(item => item.id === productId && item.tier === STORE_DATA.currentTier);

  if (existingIndex > -1) {
    STORE_DATA.cart[existingIndex].quantity += quantity;
  } else {
    STORE_DATA.cart.push({
      id: product.id,
      name: product.name,
      image: product.image,
      unit: product.unit,
      tier: STORE_DATA.currentTier,
      price: price,
      quantity: quantity
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`Added ${quantity} ${product.unit} to cart!`);

  // Animate cart badge
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }
}

function updateCartItemQty(index, delta) {
  if (!STORE_DATA.cart[index]) return;
  STORE_DATA.cart[index].quantity += delta;
  if (STORE_DATA.cart[index].quantity <= 0) {
    STORE_DATA.cart.splice(index, 1);
  }
  saveCartToStorage();
  updateCartUI();
}

function removeCartItem(index) {
  if (!STORE_DATA.cart[index]) return;
  STORE_DATA.cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
  showToast("Item removed from cart");
}

function updateCartUI() {
  const badge = document.getElementById("cartBadge");
  const cartBody = document.getElementById("cartItemsBody");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartGstEl = document.getElementById("cartGst");
  const cartTotalEl = document.getElementById("cartTotal");
  const drawerFooter = document.getElementById("cartDrawerFooter");

  const totalItemsCount = STORE_DATA.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (badge) {
    badge.textContent = totalItemsCount;
    badge.style.display = totalItemsCount > 0 ? "flex" : "none";
  }

  if (!cartBody) return;

  if (STORE_DATA.cart.length === 0) {
    cartBody.innerHTML = `
      <div class="empty-cart-view">
        <div class="empty-cart-icon">🛒</div>
        <h4 style="color: #FFFFFF; font-size: 1.1rem;">Your Cart is Empty</h4>
        <p style="color: #94A3B8; font-size: 0.88rem;">Explore our wholesale catalog and add items to your cart or order directly via WhatsApp.</p>
        <button class="btn-primary-gold" onclick="toggleCartDrawer(false); document.getElementById('catalog').scrollIntoView();" style="margin-top: 0.5rem; font-size: 0.88rem; padding: 0.6rem 1.25rem;">
          Start Shopping
        </button>
      </div>
    `;
    if (drawerFooter) drawerFooter.style.display = "none";
    return;
  }

  if (drawerFooter) drawerFooter.style.display = "flex";

  let subtotal = 0;
  cartBody.innerHTML = STORE_DATA.cart.map((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    return `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
        <div class="cart-item-details">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
            <h5 class="cart-item-name">${item.name}</h5>
            <button class="cart-item-remove-btn" onclick="removeCartItem(${index})" title="Remove item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>

          <span class="cart-item-tier">Tier: ${item.tier.toUpperCase()} (₹${item.price.toLocaleString('en-IN')}/${item.unit})</span>

          <div class="cart-item-pricing-row">
            <div class="qty-stepper" style="transform: scale(0.85); transform-origin: left center;">
              <button class="qty-btn" onclick="updateCartItemQty(${index}, -1)">-</button>
              <input type="text" class="qty-input" value="${item.quantity}" readonly>
              <button class="qty-btn" onclick="updateCartItemQty(${index}, 1)">+</button>
            </div>
            <div class="cart-item-subtotal">₹${itemTotal.toLocaleString('en-IN')}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // GST 5% or 18% calculation for B2B estimates
  const gstAmount = Math.round(subtotal * 0.05); // standard 5% concession/estimate
  const grandTotal = subtotal + gstAmount;

  if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (cartGstEl) cartGstEl.textContent = `₹${gstAmount.toLocaleString('en-IN')} (5% Est.)`;
  if (cartTotalEl) cartTotalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
}

// ==========================================
// 6. WHATSAPP LINK GENERATOR
// ==========================================

// A. Single Product Instant WhatsApp Order
function orderSingleProductWhatsApp(productId) {
  const product = STORE_DATA.products.find(p => p.id === productId);
  if (!product) return;

  const isWholesale = (STORE_DATA.currentTier === "wholesale");
  const minQty = isWholesale ? product.minWholesaleQty : product.minRetailQty;
  const qtyInput = document.getElementById(`qty-input-${productId}`);
  const quantity = qtyInput ? (parseInt(qtyInput.value) || minQty) : minQty;
  const price = isWholesale ? product.wholesalePrice : product.retailPrice;
  const estimatedTotal = price * quantity;

  const message = 
`*NEW ORDER INQUIRY - J&A ENTERPRISES* 📦
-----------------------------------------
*Product:* ${product.name}
*Category:* ${product.categoryName}
*Pricing Tier:* ${isWholesale ? 'WHOLESALE BULK' : 'RETAIL'}
*Unit Price:* ₹${price.toLocaleString('en-IN')} / ${product.unit}
*Order Quantity:* ${quantity} ${product.unit}
*Estimated Amount:* ₹${estimatedTotal.toLocaleString('en-IN')}
-----------------------------------------
*Proprietor:* ${STORE_DATA.proprietor}
*Customer Note:* Hi, I would like to place/confirm this order. Please send delivery terms & payment details.`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${STORE_DATA.phone}?text=${encoded}`, "_blank");
}

// B. Full Cart WhatsApp Order Generator
function sendCartOrderToWhatsApp() {
  if (STORE_DATA.cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  let itemsSummary = "";
  let subtotal = 0;

  STORE_DATA.cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    itemsSummary += `${index + 1}. *${item.name}*\n   Qty: ${item.quantity} ${item.unit} @ ₹${item.price}/${item.unit} = *₹${itemTotal.toLocaleString('en-IN')}* [${item.tier.toUpperCase()}]\n\n`;
  });

  const gstAmount = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gstAmount;

  const message = 
`*OFFICIAL ORDER SUMMARY - J&A ENTERPRISES* 🛒
-----------------------------------------
*Proprietor:* ${STORE_DATA.proprietor}
*Tagline:* "Think Big. Build Bigger."
-----------------------------------------
*ITEMIZED ORDER LIST:*
${itemsSummary}-----------------------------------------
*Subtotal:* ₹${subtotal.toLocaleString('en-IN')}
*Estimated GST (5%):* ₹${gstAmount.toLocaleString('en-IN')}
*Estimated Grand Total:* ₹${grandTotal.toLocaleString('en-IN')}
-----------------------------------------
*Buyer Requirement:* Please verify dispatch schedule, freight charges, and share proforma invoice.`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${STORE_DATA.phone}?text=${encoded}`, "_blank");
}

// ==========================================
// 7. QUICK VIEW MODAL
// ==========================================
function openQuickView(productId) {
  const product = STORE_DATA.products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("quickViewModal");
  const title = document.getElementById("qvTitle");
  const content = document.getElementById("qvContent");
  if (!modal || !content) return;

  if (title) title.textContent = product.name;

  const isWholesale = (STORE_DATA.currentTier === "wholesale");
  const activePrice = isWholesale ? product.wholesalePrice : product.retailPrice;

  let specsHtml = "";
  if (product.specifications) {
    specsHtml = `
      <h4 style="color: #FFFFFF; font-size: 0.95rem; margin-top: 1rem; margin-bottom: 0.5rem;">Technical Specifications:</h4>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.82rem; background: rgba(15,23,42,0.7); padding: 0.75rem; border-radius: 8px; border: 1px solid rgba(212,175,55,0.2);">
        ${Object.entries(product.specifications).map(([key, val]) => `
          <div><span style="color: #94A3B8;">${key}:</span> <strong style="color: #F8FAFC;">${val}</strong></div>
        `).join('')}
      </div>
    `;
  }

  let slabsHtml = "";
  if (product.slabs && product.slabs.length > 0) {
    slabsHtml = `
      <h4 style="color: #E5C158; font-size: 0.95rem; margin-top: 1.25rem; margin-bottom: 0.5rem;">Wholesale Bulk Slab Discounts:</h4>
      <table class="slab-table">
        <thead>
          <tr>
            <th>Order Volume Slab</th>
            <th>Discounted Rate</th>
          </tr>
        </thead>
        <tbody>
          ${product.slabs.map(slab => `
            <tr>
              <td><strong>${slab.qty}</strong></td>
              <td style="color: #10B981; font-weight: 700;">${slab.price}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  content.innerHTML = `
    <div class="quick-view-grid">
      <div>
        <img src="${product.image}" alt="${product.name}" class="quick-view-img">
        <div style="margin-top: 1rem; background: rgba(212,175,55,0.08); border: 1px solid var(--border-gold); padding: 0.75rem; border-radius: 8px; text-align: center;">
          <div style="font-size: 0.78rem; color: #94A3B8;">Current Rate (${STORE_DATA.currentTier.toUpperCase()})</div>
          <div style="font-size: 1.5rem; font-weight: 800; color: var(--gold-vibrant);">₹${activePrice} <span style="font-size: 0.85rem; color: #CBD5E1;">/ ${product.unit}</span></div>
        </div>
      </div>

      <div>
        <div style="display: inline-block; background: rgba(212,175,55,0.15); color: var(--gold-light); font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 999px; margin-bottom: 0.5rem;">
          ${product.badge}
        </div>
        <p style="color: #CBD5E1; font-size: 0.9rem; line-height: 1.6;">${product.description}</p>
        
        ${specsHtml}
        ${slabsHtml}

        <div style="display: flex; gap: 0.75rem; margin-top: 1.5rem;">
          <button class="btn-primary-gold" style="flex: 1; justify-content: center;" onclick="addProductToCart('${product.id}'); closeModal('quickViewModal');">
            Add to Cart
          </button>
          <button class="btn-whatsapp-hero" style="flex: 1; justify-content: center; font-size: 0.9rem;" onclick="orderSingleProductWhatsApp('${product.id}')">
            WhatsApp Order
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("open");
}

// ==========================================
// 8. ONLINE CHECKOUT MODAL & ORDER ENGINE
// ==========================================
function openCheckoutModal() {
  if (STORE_DATA.cart.length === 0) {
    showToast("Please add items to your cart before proceeding to checkout.");
    return;
  }
  toggleCartDrawer(false);
  const modal = document.getElementById("checkoutModal");
  if (modal) {
    modal.classList.add("open");
    renderCheckoutSummary();
  }
}

function renderCheckoutSummary() {
  const summaryEl = document.getElementById("checkoutItemsSummary");
  if (!summaryEl) return;

  let subtotal = 0;
  const itemsHtml = STORE_DATA.cart.map(item => {
    const total = item.price * item.quantity;
    subtotal += total;
    return `
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; padding: 0.35rem 0; border-bottom: 1px dashed rgba(255,255,255,0.1);">
        <span>${item.name} (${item.quantity} ${item.unit})</span>
        <strong style="color: var(--gold-light);">₹${total.toLocaleString('en-IN')}</strong>
      </div>
    `;
  }).join('');

  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  summaryEl.innerHTML = `
    <div style="background: rgba(15,23,42,0.8); border: 1px solid var(--border-gold); padding: 1rem; border-radius: 8px; margin-bottom: 1.25rem;">
      <h4 style="color: #FFFFFF; font-size: 0.95rem; margin-bottom: 0.75rem; border-bottom: 1px solid rgba(212,175,55,0.3); padding-bottom: 0.4rem;">Order Breakdown:</h4>
      ${itemsHtml}
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: #94A3B8; margin-top: 0.5rem;">
        <span>Subtotal:</span>
        <span>₹${subtotal.toLocaleString('en-IN')}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: #94A3B8;">
        <span>GST (5% B2B Est.):</span>
        <span>₹${gst.toLocaleString('en-IN')}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 800; color: var(--gold-vibrant); margin-top: 0.5rem; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 0.5rem;">
        <span>Total Payable:</span>
        <span>₹${grandTotal.toLocaleString('en-IN')}</span>
      </div>
    </div>
  `;
}

function processOnlineOrder(e) {
  e.preventDefault();
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  const name = document.getElementById("orderCustName")?.value.trim();
  const phone = document.getElementById("orderCustPhone")?.value.trim();
  const address = document.getElementById("orderCustAddress")?.value.trim();
  const city = document.getElementById("orderCustCity")?.value.trim();
  const state = document.getElementById("orderCustState")?.value.trim();
  const gstin = document.getElementById("orderCustGstin")?.value.trim() || "N/A (Retail)";
  const paymentMode = document.querySelector('input[name="paymentMode"]:checked')?.value || "UPI / Direct Transfer";

  if (!name || !phone || !address || !city || !state) {
    showToast("Please fill in all mandatory billing and shipping fields!");
    return;
  }

  const orderId = "JA-" + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  // Render Confirmation Modal
  const modalContent = document.getElementById("checkoutModalBody");
  if (modalContent) {
    let subtotal = 0;
    const itemsRows = STORE_DATA.cart.map(i => {
      const t = i.price * i.quantity;
      subtotal += t;
      return `<tr>
        <td style="padding: 6px; border: 1px solid #334155;">${i.name} [${i.tier.toUpperCase()}]</td>
        <td style="padding: 6px; border: 1px solid #334155; text-align: center;">${i.quantity} ${i.unit}</td>
        <td style="padding: 6px; border: 1px solid #334155; text-align: right;">₹${t.toLocaleString('en-IN')}</td>
      </tr>`;
    }).join('');

    const gst = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + gst;

    modalContent.innerHTML = `
      <div id="printableInvoice" style="background: #0B132B; border: 1.5px solid var(--gold-primary); padding: 1.75rem; border-radius: 12px; color: #FFFFFF;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid var(--gold-primary); padding-bottom: 1rem; margin-bottom: 1rem;">
          <div>
            <h2 style="font-family: 'Cinzel', serif; font-size: 1.4rem; color: var(--gold-vibrant); margin-bottom: 0.2rem;">J&A ENTERPRISES</h2>
            <div style="font-size: 0.78rem; color: #CBD5E1;">Proprietor: <strong>${STORE_DATA.proprietor}</strong></div>
            <div style="font-size: 0.75rem; color: #94A3B8;">Tel: +91 9631883147 | Email: ${STORE_DATA.email}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 0.8rem; background: #10B981; color: #FFFFFF; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 4px; display: inline-block;">ORDER CONFIRMED</div>
            <div style="font-size: 0.85rem; margin-top: 0.4rem; color: var(--gold-light);"><strong>Invoice #${orderId}</strong></div>
            <div style="font-size: 0.75rem; color: #94A3B8;">Date: ${orderDate}</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem; font-size: 0.82rem; background: rgba(15,23,42,0.8); padding: 0.75rem; border-radius: 6px;">
          <div>
            <div style="color: #94A3B8; font-size: 0.72rem; text-transform: uppercase;">Billed / Shipped To:</div>
            <strong>${name}</strong><br>
            ${address}, ${city}, ${state}<br>
            Phone: ${phone}<br>
            GSTIN: ${gstin}
          </div>
          <div>
            <div style="color: #94A3B8; font-size: 0.72rem; text-transform: uppercase;">Payment Terms:</div>
            <strong>${paymentMode}</strong><br>
            Dispatch: Pan-India Express Freight<br>
            Status: <span style="color: #38BDF8;">Order Queued for Dispatch</span>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem; margin-bottom: 1rem;">
          <thead>
            <tr style="background: rgba(212,175,55,0.15); color: var(--gold-light);">
              <th style="padding: 6px; border: 1px solid #334155; text-align: left;">Item Description</th>
              <th style="padding: 6px; border: 1px solid #334155; text-align: center;">Qty</th>
              <th style="padding: 6px; border: 1px solid #334155; text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsRows}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="padding: 6px; text-align: right; color: #94A3B8;">Subtotal:</td>
              <td style="padding: 6px; text-align: right; font-weight: 700;">₹${subtotal.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td colspan="2" style="padding: 6px; text-align: right; color: #94A3B8;">GST (5%):</td>
              <td style="padding: 6px; text-align: right; font-weight: 700;">₹${gst.toLocaleString('en-IN')}</td>
            </tr>
            <tr style="font-size: 0.95rem; color: var(--gold-vibrant); background: rgba(212,175,55,0.1);">
              <td colspan="2" style="padding: 8px; text-align: right; font-weight: 800;">Grand Total:</td>
              <td style="padding: 8px; text-align: right; font-weight: 800;">₹${grandTotal.toLocaleString('en-IN')}</td>
            </tr>
          </tfoot>
        </table>

        <div style="font-size: 0.72rem; color: #94A3B8; text-align: center; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 0.5rem; margin-bottom: 1.25rem;">
          Thank you for choosing J&A ENTERPRISES • "Think Big. Build Bigger."
        </div>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button class="btn-primary-gold" style="flex: 1; justify-content: center; font-size: 0.85rem;" onclick="window.print()">
            🖨️ Print / Save Invoice PDF
          </button>
          <button class="btn-whatsapp-hero" style="flex: 1; justify-content: center; font-size: 0.85rem;" onclick="sendInvoiceToWhatsApp('${orderId}', '${name}', '${grandTotal}')">
            📲 Send Receipt to WhatsApp
          </button>
          <button class="btn-bulk-quote-nav" style="width: 100%; justify-content: center; margin-top: 0.25rem;" onclick="closeModal('checkoutModal'); resetCart();">
            Done & Continue Shopping
          </button>
        </div>
      </div>
    `;

    // Clear cart
    STORE_DATA.cart = [];
    saveCartToStorage();
    updateCartUI();
    showToast("Order placed successfully! Receipt generated.");
  }
}

function sendInvoiceToWhatsApp(orderId, customerName, totalAmount) {
  const msg = `*ORDER RECEIPT CONFIRMED - J&A ENTERPRISES* 📄\n-----------------------------------\n*Order ID:* ${orderId}\n*Customer:* ${customerName}\n*Grand Total:* ₹${Number(totalAmount).toLocaleString('en-IN')}\n*Proprietor:* ${STORE_DATA.proprietor}\n-----------------------------------\nHi MD YAQUB Ji, I have placed Order #${orderId} online. Please share bank account details / UPI QR code for final settlement.`;
  window.open(`https://wa.me/${STORE_DATA.phone}?text=${encodeURIComponent(msg)}`, "_blank");
}

function resetCart() {
  STORE_DATA.cart = [];
  saveCartToStorage();
  updateCartUI();
}

// ==========================================
// 9. BULK RFQ & INQUIRY FORM
// ==========================================
function submitBulkRfq(e) {
  e.preventDefault();
  const name = document.getElementById("rfqName")?.value.trim();
  const phone = document.getElementById("rfqPhone")?.value.trim();
  const category = document.getElementById("rfqCategory")?.value;
  const requirement = document.getElementById("rfqDetails")?.value.trim();

  if (!name || !phone || !requirement) {
    showToast("Please fill in your name, contact phone, and requirements.");
    return;
  }

  const msg = 
`*CUSTOM BULK WHOLESALE INQUIRY (RFQ)* 🏢
-----------------------------------------
*Client / Business Name:* ${name}
*Contact Phone:* ${phone}
*Product Category:* ${category}
*Requirement Details:*
${requirement}
-----------------------------------------
*To:* J&A ENTERPRISES (MD YAQUB)
Please provide the best distributor price quotation and bulk dispatch timeline.`;

  window.open(`https://wa.me/${STORE_DATA.phone}?text=${encodeURIComponent(msg)}`, "_blank");
  closeModal("rfqModal");
  showToast("Bulk inquiry forwarded to WhatsApp!");
}

// ==========================================
// 10. UI HELPERS (Drawer, Modals, Toasts)
// ==========================================
function toggleCartDrawer(open) {
  const drawer = document.getElementById("cartDrawerOverlay");
  if (!drawer) return;
  if (open === undefined) {
    drawer.classList.toggle("open");
  } else if (open) {
    drawer.classList.add("open");
  } else {
    drawer.classList.remove("open");
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("open");
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("open");
  }
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E5C158" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==========================================
// 11. EVENT LISTENERS
// ==========================================
function setupEventListeners() {
  // Category filter clicks
  document.querySelectorAll(".cat-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.category || "all";
      renderProducts();
    });
  });

  // Search Input live filter
  const searchInput = document.getElementById("catalogSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Header Scroll Effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".main-header");
    const backToTop = document.getElementById("backToTopBtn");
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    }
  });

  // Close modals on clicking overlay backdrop
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove("open");
      }
    });
  });

  // Payment method radio card selection
  document.querySelectorAll(".payment-mode-card").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".payment-mode-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });
}
