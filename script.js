// ===== CONFIGURATION =====
const RAZORPAY_KEY_ID = "rzp_live_U9t0zAiRw9Tftj"; // Mee rzp_live_... Key Id ikkada paste cheyandi
const FIREBASE_DB_URL = "https://priya-ruchulu-default-rtdb.firebaseio.com";
const WHATSAPP_NUMBER = "917993745484";
const FREE_SHIPPING_LIMIT = 999;
const SHIPPING_CHARGE = 60;

// ===== DEFAULT PRODUCT CATALOG (21 ITEMS) =====
const DEFAULT_PRODUCTS = [
  // Veg Pickles (7)
  { id: "veg-1", category: "veg", badge: "Pure Veg", name: "Avakaya Mango Pickle", telugu: "ఆవకాయ మామిడి పచ్చడి", desc: "Classic spicy Andhra cut-mango pickle cured with Guntur red chilli, mustard powder & pure groundnut oil.", image: "images/veg-mango.png", weights: { "250g": 140, "500g": 260, "1kg": 500 } },
  { id: "veg-2", category: "veg", badge: "Pure Veg", name: "Sun-Dried Tomato Pickle", telugu: "టమాటా నిల్వ పచ్చడి", desc: "Tangy sun-dried country tomato pickle tempered with garlic cloves, curry leaves, and roasted spices.", image: "images/veg-tomato.png", weights: { "250g": 130, "500g": 240, "1kg": 460 } },
  { id: "veg-3", category: "veg", badge: "Pure Veg", name: "Tamarind (Chintapandu) Pickle", telugu: "చింతపండు తొక్కు పచ్చడి", desc: "Traditional tangy tamarind thokku blended with roasted fenugreek, red chillies, and aromatic tadka.", image: "images/veg-chintapandu.png", weights: { "250g": 130, "500g": 240, "1kg": 460 } },
  { id: "veg-4", category: "veg", badge: "Pure Veg", name: "Pandu Mirchi Pickle", telugu: "పండుమిర్చి పచ్చడి", desc: "Vibrant ripe red chilli pickle balanced with tamarind pulp, garlic, and village-style tempering.", image: "images/veg-pandumirchi.png", weights: { "250g": 140, "500g": 260, "1kg": 500 } },
  { id: "veg-5", category: "veg", badge: "Pure Veg", name: "Nimmakaya (Lemon) Pickle", telugu: "నిమ్మకాయ ఊరగాయ", desc: "Naturally sun-matured juicy lemon pickle infused with turmeric, chilli powder, and zero oil bitterness.", image: "images/veg-lemon.png", weights: { "250g": 120, "500g": 220, "1kg": 420 } },
  { id: "veg-6", category: "veg", badge: "Pure Veg", name: "Palli (Peanut) Pickle", telugu: "పల్లీ నిల్వ పచ్చడి", desc: "Roasted groundnut spicy chutney-pickle ground with garlic, tamarind, and crisp curry leaf tadka.", image: "images/veg-palli.png", weights: { "250g": 130, "500g": 240, "1kg": 460 } },
  { id: "veg-7", category: "veg", badge: "Pure Veg", name: "Dosakaya Pickle", telugu: "దోసకాయ ఆవకాయ", desc: "Crunchy yellow cucumber cubes marinated in mustard-chilli masala and cold-pressed groundnut oil.", image: "images/veg-dosakaya.png", weights: { "250g": 130, "500g": 240, "1kg": 460 } },

  // Non-Veg Pickles (5)
  { id: "nv-1", category: "nonveg", badge: "Non-Veg", name: "Boneless Chicken Pickle", telugu: "కోడి మాంసం పచ్చడి", desc: "Tender farm-fresh chicken pieces slow-roasted with homemade garam masala, ginger-garlic & groundnut oil.", image: "images/nonveg-chicken.png", weights: { "250g": 260, "500g": 500, "1kg": 960 } },
  { id: "nv-2", category: "nonveg", badge: "Non-Veg", name: "Boneless Mutton Pickle", telugu: "మటన్ నిల్వ పచ్చడి", desc: "Succulent tender goat meat cooked to perfection in rich spicy Andhra masala and aromatic spices.", image: "images/nonveg-mutton.png", weights: { "250g": 360, "500g": 700, "1kg": 1350 } },
  { id: "nv-3", category: "nonveg", badge: "Non-Veg", name: "Spicy Mutton Boti Pickle", telugu: "బోటి నిల్వ పచ్చడి", desc: "Hygienically cleaned and slow-cooked traditional Boti pickle bursting with bold village spices.", image: "images/nonveg-boti.png", weights: { "250g": 280, "500g": 540, "1kg": 1040 } },
  { id: "nv-4", category: "nonveg", badge: "Non-Veg", name: "Coastal Prawns (Royyalu) Pickle", telugu: "రొయ్యల నిల్వ పచ్చడి", desc: "Fresh coastal tiger prawns crisp-fried and blended with tangy lemon juice, garlic & Guntur spices.", image: "images/nonveg-prawns.png", weights: { "250g": 340, "500g": 660, "1kg": 1280 } },
  { id: "nv-5", category: "nonveg", badge: "Non-Veg", name: "Boneless Fish (Korameenu) Pickle", telugu: "చేపల నిల్వ పచ్చడి", desc: "Firm boneless fish chunks marinated in roasted spices, curry leaves & cold-pressed groundnut oil.", image: "images/nonveg-fish.png", weights: { "250g": 300, "500g": 580, "1kg": 1120 } },

  // Childrens Uggu (2)
  { id: "ug-1", category: "uggu", badge: "100% Natural", name: "Weight Gain Uggu Mix", telugu: "బరువు పెరిగే ఉగ్గు", desc: "Wholesome sprouted grains, almonds, roasted Bengal gram & rice blend crafted for healthy baby weight gain.", image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=600&q=80", weights: { "250g": 180, "500g": 340, "1kg": 650 } },
  { id: "ug-2", category: "uggu", badge: "100% Natural", name: "Multi-Grain Uggu Mix", telugu: "మల్టీ గ్రెయిన్ ఉగ్గు", desc: "Nutrient-dense mix of ragi, jowar, green gram, red rice & dry fruits—easy to digest for growing kids.", image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=600&q=80", weights: { "250g": 170, "500g": 320, "1kg": 620 } },

  // Dry Fruits (7)
  { id: "df-1", category: "dryfruits", badge: "A-Grade", name: "California Almonds (Badam)", telugu: "బాదం పప్పు", desc: "Crunchy, jumbo-sized premium California almonds packed fresh for daily immunity and brain health.", image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=600&q=80", weights: { "250g": 240, "500g": 460, "1kg": 900 } },
  { id: "df-2", category: "dryfruits", badge: "A-Grade", name: "Whole Cashews (Jeedipappu W240)", telugu: "జీడిపప్పు", desc: "Creamy, whole W240 grade Palasa/Goa cashews—ideal for snacking, sweets, and rich gravies.", image: "https://images.unsplash.com/photo-1536591375667-f360662a421e?auto=format&fit=crop&w=600&q=80", weights: { "250g": 250, "500g": 480, "1kg": 940 } },
  { id: "df-3", category: "dryfruits", badge: "A-Grade", name: "Roasted & Salted Pistachios (Pista)", telugu: "పిస్తా పప్పు", desc: "Naturally opened Iranian green pistachios lightly roasted for a crisp, heart-healthy snack.", image: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=600&q=80", weights: { "250g": 310, "500g": 600, "1kg": 1160 } },
  { id: "df-4", category: "dryfruits", badge: "A-Grade", name: "Kashmiri Walnut Kernels (Akhrot)", telugu: "వాల్‌నట్స్", desc: "Light-amber, omega-3 rich Kashmiri walnut halves with zero bitterness and fresh crunch.", image: "https://images.unsplash.com/photo-1563412885-139e4045ec52?auto=format&fit=crop&w=600&q=80", weights: { "250g": 320, "500g": 620, "1kg": 1200 } },
  { id: "df-5", category: "dryfruits", badge: "A-Grade", name: "Golden Seedless Raisins (Kismis)", telugu: "ఎండు ద్రాక్ష", desc: "Sweet, plump sun-dried green-gold raisins packed with natural iron and antioxidants.", image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=600&q=80", weights: { "250g": 120, "500g": 230, "1kg": 440 } },
  { id: "df-6", category: "dryfruits", badge: "A-Grade", name: "Afghan Dried Figs (Anjeer)", telugu: "అంజీర్", desc: "Soft, fiber-rich Afghan anjeer rings naturally dried without added sugar or sulphur.", image: "https://images.unsplash.com/photo-1601379327928-bedfaf9da2d0?auto=format&fit=crop&w=600&q=80", weights: { "250g": 340, "500g": 660, "1kg": 1280 } },
  { id: "df-7", category: "dryfruits", badge: "A-Grade", name: "Soft Kimia Dates (Khajoor)", telugu: "ఖర్జూరం", desc: "Melt-in-mouth dark Kimia dates naturally sweet and loaded with instant energy and minerals.", image: "https://images.unsplash.com/photo-1593005510329-8a4035a7238f?auto=format&fit=crop&w=600&q=80", weights: { "250g": 140, "500g": 260, "1kg": 500 } }
];

const CATEGORY_META = {
  veg: { title: "Traditional Veg Pickles", subtitle: "Sun-cured & prepared with cold-pressed groundnut oil" },
  nonveg: { title: "Authentic Non-Veg Pickles", subtitle: "Slow-cooked spicy meat & coastal seafood delicacies" },
  uggu: { title: "Nutritious Childrens Uggu", subtitle: "100% homemade sprouted & roasted baby food mixes" },
  dryfruits: { title: "Handpicked A-Grade Dry Fruits", subtitle: "Fresh, crunchy & hygienically sealed daily nutrition" }
};

let products = [...DEFAULT_PRODUCTS];
let activeCategory = "all";
let cart = JSON.parse(localStorage.getItem("priya_ruchulu_cart") || "[]");

// ===== INITIALIZE STOREFRONT =====
document.addEventListener("DOMContentLoaded", () => {
  const searchEl = document.getElementById("searchInput");
  if (searchEl) searchEl.value = "";
  renderCatalog();
  renderCart();
  syncProductsFromCloud();
  handleUrlHash();
});

async function syncProductsFromCloud() {
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/products.json`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : (data && typeof data === "object" ? Object.values(data) : []);
    const validList = list.filter(p => p && p.category && p.name && p.weights);
    if (validList.length > 0) {
      products = validList;
      renderCatalog();
    }
  } catch (err) {
    console.log("Using built-in catalog");
  }
}

// ===== RENDER PRODUCTS =====
function renderCatalog() {
  const container = document.getElementById("catalogContainer");
  const searchVal = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  if (!container) return;

  const categoriesToShow = activeCategory === "all" ? ["veg", "nonveg", "uggu", "dryfruits"] : [activeCategory];
  let html = "";

  categoriesToShow.forEach(cat => {
    const catItems = products.filter(p => {
      const matchCat = p.category === cat;
      const matchSearch = !searchVal || p.name.toLowerCase().includes(searchVal) || (p.telugu && p.telugu.includes(searchVal)) || (p.desc && p.desc.toLowerCase().includes(searchVal));
      return matchCat && matchSearch;
    });

    if (catItems.length === 0) return;

    const meta = CATEGORY_META[cat] || { title: cat, subtitle: "" };
    html += `
      <section class="category-section">
        <div class="cat-header">
          <div>
            <h3>${meta.title}</h3>
            <p>${meta.subtitle}</p>
          </div>
          <span class="item-count">${catItems.length} Items</span>
        </div>
        <div class="products-grid">
          ${catItems.map(p => createProductCard(p)).join("")}
        </div>
      </section>
    `;
  });

  container.innerHTML = html || `<p style="text-align:center; padding:40px; color:#6B5344;">No products matched your search.</p>`;
}

function createProductCard(p) {
  const weights = Object.keys(p.weights || { "250g": 150 });
  const defaultWeight = weights[0];
  const defaultPrice = p.weights[defaultWeight];
  const badgeClass = p.category === "nonveg" ? "badge-nonveg" : "badge-veg";

  return `
    <div class="product-card" id="card-${p.id}">
      <div class="card-img-wrap" onclick="openProductModal('${p.id}')">
        <span class="food-badge ${badgeClass}">${p.badge || "Homemade"}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <button class="quick-view-btn" type="button"><i class="fa-regular fa-eye"></i> Quick View</button>
      </div>
      <div class="card-body">
        <h4 onclick="openProductModal('${p.id}')">${p.name}</h4>
        <div class="telugu-name">${p.telugu || ""}</div>
        <p class="card-desc">${p.desc}</p>
        <div class="price-row">
          <span class="price-tag" id="price-${p.id}">₹${defaultPrice}</span>
          <select class="weight-select" id="weight-${p.id}" onchange="updateCardPrice('${p.id}')">
            ${weights.map(w => `<option value="${w}">${w} — ₹${p.weights[w]}</option>`).join("")}
          </select>
        </div>
        <button class="add-cart-btn" onclick="addToCart('${p.id}')">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
}

function updateCardPrice(id) {
  const product = products.find(p => p.id === id);
  const weightSel = document.getElementById(`weight-${id}`);
  const priceEl = document.getElementById(`price-${id}`);
  if (product && weightSel && priceEl) {
    priceEl.textContent = `₹${product.weights[weightSel.value]}`;
  }
}

function selectTab(cat, e, scroll = false) {
  if (e) e.preventDefault();
  activeCategory = cat;

  document.querySelectorAll(".sub-nav a").forEach(a => a.classList.remove("active-tab"));
  document.querySelectorAll(".pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });

  const headingMap = {
    all: "All Homemade Products",
    veg: "Traditional Veg Pickles",
    nonveg: "Authentic Non-Veg Pickles",
    uggu: "Nutritious Childrens Uggu",
    dryfruits: "Premium A-Grade Dry Fruits"
  };
  const heading = document.getElementById("catalogHeading");
  if (heading) heading.textContent = headingMap[cat] || "Products";

  renderCatalog();
  if (scroll) {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }
}

function filterProducts() {
  renderCatalog();
}

function toggleMenu() {
  document.getElementById("navLinks")?.classList.toggle("open");
}

// ===== CART FUNCTIONS =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const weight = document.getElementById(`weight-${id}`)?.value || Object.keys(product.weights)[0];
  const price = product.weights[weight];

  const existing = cart.find(item => item.id === id && item.weight === weight);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, image: product.image, weight, price, qty: 1 });
  }

  saveCart();
  renderCart();
  toggleCart(true);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("priya_ruchulu_cart", JSON.stringify(cart));
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById("cartCount");
  const drawerCountEl = document.getElementById("drawerCount");
  if (countEl) countEl.textContent = count;
  if (drawerCountEl) drawerCountEl.textContent = count;

  const container = document.getElementById("cartItems");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-msg">Your cart is empty. Add your favorite pickles or dry fruits!</p>`;
    document.getElementById("cartSubtotal").textContent = "₹0";
    document.getElementById("cartShipping").textContent = "Free";
    document.getElementById("cartTotal").textContent = "₹0";
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map((item, idx) => {
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h5>${item.name}</h5>
          <span>Pack: ${item.weight} • ₹${item.price}</span>
          <div class="qty-controls">
            <button onclick="changeQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
        <strong>₹${lineTotal}</strong>
      </div>
    `;
  }).join("");

  const shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_CHARGE;
  const total = subtotal + shipping;
  document.getElementById("cartSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("cartShipping").textContent = shipping === 0 ? "FREE" : `₹${shipping}`;
  document.getElementById("cartTotal").textContent = `₹${total}`;
}

function toggleCart(forceOpen = null) {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (!drawer || !overlay) return;
  const isOpen = forceOpen !== null ? forceOpen : !drawer.classList.contains("open");
  drawer.classList.toggle("open", isOpen);
  overlay.classList.toggle("open", isOpen);
}

// ===== QUICK VIEW & POLICY MODALS =====
function openProductModal(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const weights = Object.keys(p.weights);
  const modal = document.getElementById("productModal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:start; gap:12px; margin-bottom:12px;">
      <div>
        <span class="badge">${p.badge}</span>
        <h3 style="margin-top:6px;">${p.name}</h3>
        <div class="telugu-name">${p.telugu || ""}</div>
      </div>
      <button onclick="closeModal()" class="close-btn">&times;</button>
    </div>
    <img src="${p.image}" alt="${p.name}" style="width:100%; height:220px; object-fit:cover; border-radius:10px; margin-bottom:12px;" />
    <p style="font-size:0.92rem; color:#4A382E; margin-bottom:14px;">${p.desc}</p>
    <div style="background:#FFF8EE; padding:10px 12px; border-radius:8px; font-size:0.85rem; margin-bottom:14px;">
      <strong>Available Packs:</strong> ${weights.map(w => `${w} (₹${p.weights[w]})`).join(" | ")}
    </div>
    <button class="btn btn-primary" style="width:100%; justify-content:center;" onclick="addToCart('${p.id}'); closeModal();">
      <i class="fa-solid fa-cart-plus"></i> Add Selected Pack to Cart
    </button>
  `;
  modal.style.display = "flex";
}

function openPolicy(type, e) {
  if (e) e.preventDefault();
  const policies = {
    privacy: {
      title: "Privacy Policy",
      body: `<p>At <strong>Priya Ruchulu</strong> (FSSAI Reg. No: 20126132003285), we respect your privacy. Customer details such as Name, Mobile Number, and Delivery Address are collected strictly to fulfill and deliver your food orders and send order updates. We never sell or share your personal data with third-party marketers. Online payments are securely processed via Razorpay.</p>`
    },
    terms: {
      title: "Terms & Conditions",
      body: `<p>Welcome to <strong>Priya Ruchulu</strong> operated by <strong>Guravaiah Vemula C/o Vemula Guravaiah</strong> (Ajith Singh Nagar, Vijayawada - 520015). All pickles, uggu mixes, and dry fruits are prepared in fresh small batches. Product weights are net weight excluding jar/packaging weight. Prices are inclusive of applicable taxes.</p>`
    },
    refund: {
      title: "Refund & Cancellation Policy",
      body: `<p><strong>Cancellations:</strong> Orders can be cancelled within 4 hours of placement before batch packing begins by calling/WhatsApping +91 79937 45484.<br><br><strong>Refunds & Replacements:</strong> Being perishable homemade food items, we do not accept general returns once delivered. However, if you receive a damaged, leaked, or wrong item, please share an unboxing photo/video within 24 hours of delivery—we will send a free replacement or process a full refund to your original payment method within 5–7 business days.</p>`
    },
    shipping: {
      title: "Shipping & Delivery Policy",
      body: `<p>All orders are freshly packed and dispatched within <strong>24–48 working hours</strong> from Vijayawada, Andhra Pradesh.<br><br>• <strong>Andhra Pradesh & Telangana:</strong> 2–4 business days.<br>• <strong>Rest of India:</strong> 4–7 business days.<br>• <strong>Shipping Fee:</strong> FREE shipping on orders above ₹999 (₹60 flat fee below ₹999).</p>`
    }
  };

  const p = policies[type];
  if (!p) return;
  const modal = document.getElementById("productModal");
  document.getElementById("modalContent").innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid #EADBC8; padding-bottom:8px;">
      <h3>${p.title}</h3>
      <button onclick="closeModal()" class="close-btn">&times;</button>
    </div>
    <div style="font-size:0.9rem; line-height:1.6; color:#3D2B22;">${p.body}</div>
  `;
  modal.style.display = "flex";
}

function closeModal(e) {
  if (!e || e.target.id === "productModal") {
    document.getElementById("productModal").style.display = "none";
  }
}

function handleUrlHash() {
  const hash = window.location.hash;
  if (hash === "#policy-privacy") openPolicy("privacy");
  if (hash === "#policy-terms") openPolicy("terms");
  if (hash === "#policy-refund") openPolicy("refund");
  if (hash === "#policy-shipping") openPolicy("shipping");
}

// ===== ORDER ID, RAZORPAY & CONFIRMATION POPUP =====
function generateOrderId() {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `PR-${rand}`;
}

function buildOrderSummary(orderId) {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();

  if (cart.length === 0) {
    alert("Your cart is empty! Please add items first.");
    return null;
  }
  if (!name || !phone || !address) {
    alert("Please enter your Name, Mobile Number, and Delivery Address.");
    return null;
  }

  let subtotal = 0;
  const itemsList = [];
  let orderLines = `*Order ID:* ${orderId}\n*Customer:* ${name}\n*Phone:* ${phone}\n*Address:* ${address}\n\n*Items Ordered:*\n`;

  cart.forEach((item, idx) => {
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    itemsList.push({
      name: item.name,
      weight: item.weight,
      qty: item.qty,
      price: item.price,
      lineTotal
    });
    orderLines += `${idx + 1}. ${item.name} (${item.weight}) x ${item.qty} = ₹${lineTotal}\n`;
  });

  const shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_CHARGE;
  const total = subtotal + shipping;
  orderLines += `\n*Subtotal:* ₹${subtotal}\n*Shipping:* ${shipping === 0 ? "FREE" : "₹" + shipping}\n*Total Paid:* ₹${total}`;

  return { name, phone, address, subtotal, shipping, total, itemsList, orderText: orderLines };
}

async function saveOrderToCloud(orderId, summary, paymentId) {
  try {
    const newOrder = {
      orderId: orderId,
      customerName: summary.name,
      customerPhone: summary.phone,
      customerAddress: summary.address,
      items: summary.itemsList,
      subtotal: summary.subtotal,
      shipping: summary.shipping,
      total: summary.total,
      paymentMethod: "Razorpay Online",
      paymentId: paymentId,
      status: "Order Confirmed",
      createdAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    };
    await fetch(`${FIREBASE_DB_URL}/orders.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder)
    });
  } catch (e) {
    console.error("Order cloud sync error:", e);
  }
}

function showOrderSuccessPopup(orderId, summary, paymentId) {
  let cleanPhone = summary.phone.replace(/\D/g, "");
  if (cleanPhone.length === 10) cleanPhone = "91" + cleanPhone;

  const custMsg = `Namaskaram ${summary.name}! 🙏\n\nMee *Priya Ruchulu* order confirm ayindi! ✅\n\n*Order ID:* ${orderId}\n*Total Paid:* ₹${summary.total}\n*Payment ID:* ${paymentId}\n*Status:* Order Confirmed\n\nMemu mee fresh batch pack chesi dispatch chesinappudu tracking details pamputhamu. Thank you! 🌶️🫙`;
  const ownerMsg = `🔔 *NEW PAID ORDER (${orderId})*\n\n${summary.orderText}\n*Payment ID:* ${paymentId}`;

  const modal = document.getElementById("productModal");
  const content = document.getElementById("modalContent");
  content.innerHTML = `
    <div style="text-align:center; padding:10px 6px;">
      <div style="display:flex; justify-content:flex-end;">
        <button onclick="closeModal()" class="close-btn">&times;</button>
      </div>
      <div style="width:64px; height:64px; border-radius:50%; background:#DCFCE7; color:#15803D; display:grid; place-items:center; margin:0 auto 12px; font-size:2rem;">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <h2 style="color:#15803D; margin-bottom:6px;">Order Confirmed!</h2>
      <p style="color:#4A382E; font-size:0.92rem; margin-bottom:14px;">Thank you <strong>${summary.name}</strong>! Your payment is successful.</p>
      <div style="background:#FFF8EE; border:1px dashed #D97706; border-radius:10px; padding:12px; margin-bottom:16px; text-align:left; font-size:0.88rem; line-height:1.6;">
        <div><strong>Order ID:</strong> <span style="color:#8B1E1E; font-size:1rem;">${orderId}</span></div>
        <div><strong>Amount Paid:</strong> ₹${summary.total}</div>
        <div><strong>Payment ID:</strong> ${paymentId}</div>
        <div><strong>Status:</strong> Order Confirmed</div>
      </div>
      <div style="display:grid; gap:8px;">
        <a href="https://wa.me/${cleanPhone}?text=${encodeURIComponent(custMsg)}" target="_blank" class="btn btn-primary" style="justify-content:center;">
          <i class="fa-brands fa-whatsapp"></i> Get Order Confirmation on WhatsApp
        </a>
        <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(ownerMsg)}" target="_blank" class="btn btn-outline" style="justify-content:center;">
          <i class="fa-solid fa-paper-plane"></i> Notify Priya Ruchulu Kitchen
        </a>
      </div>
    </div>
  `;
  modal.style.display = "flex";
}

function payWithRazorpay() {
  const orderId = generateOrderId();
  const summary = buildOrderSummary(orderId);
  if (!summary) return;

  if (!RAZORPAY_KEY_ID || RAZORPAY_KEY_ID.includes("PASTE_YOUR")) {
    alert("Please paste your Razorpay Live Key ID in script.js line 2.");
    return;
  }

  const options = {
    key: RAZORPAY_KEY_ID,
    amount: summary.total * 100,
    currency: "INR",
    name: "Priya Ruchulu",
    description: `Order ${orderId} - Homemade Delicacies`,
    prefill: {
      name: summary.name,
      contact: summary.phone
    },
    notes: {
      order_id: orderId,
      address: summary.address
    },
    theme: { color: "#8B1E1E" },
    handler: async function (response) {
      await saveOrderToCloud(orderId, summary, response.razorpay_payment_id);
      cart = [];
      saveCart();
      renderCart();
      toggleCart(false);
      showOrderSuccessPopup(orderId, summary, response.razorpay_payment_id);
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
}

function placeOrder() {
  const orderId = generateOrderId();
  const summary = buildOrderSummary(orderId);
  if (!summary) return;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary.orderText + "\n\nPlease confirm my order!")}`, "_blank");
}
