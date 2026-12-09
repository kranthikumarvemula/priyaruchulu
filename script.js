const WHATSAPP_NUMBER = "917993745484";
const RAZORPAY_KEY_ID = "rzp_live_U9t0zAiRw9Tftj"; // Paste Razorpay Key ID when ready

// Paste your Firebase Realtime Database URL here (without trailing slash)
// Example: "https://priya-ruchulu-default-rtdb.asia-southeast1.firebasedatabase.app"
const FIREBASE_DB_URL = "https://priya-ruchulu-default-rtdb.asia-southeast1.firebasedatabase.app";

const CATEGORY_META = {
  veg: { title: "Traditional Veg Pickles", subtitle: "Sun-cured & prepared with cold-pressed groundnut oil" },
  nonveg: { title: "Signature Non-Veg Pickles", subtitle: "Fresh, tender & packed with authentic Andhra spices" },
  uggu: { title: "Childrens Homemade Uggu", subtitle: "100% natural sprouted grains & nuts nutrition mix" },
  dryfruits: { title: "Premium Dry Fruits & Nuts", subtitle: "Hand-picked A-grade crunchy dry fruits" }
};

const POLICIES = {
  privacy: {
    title: "Privacy Policy",
    body: `<p>At <strong>Priya Ruchulu</strong> (VMR Building, Ajith Singh Nagar, Vijayawada - 520015), we collect your name, phone number, and delivery address solely to deliver your orders. Online payments are processed securely via Razorpay.</p>`
  },
  terms: {
    title: "Terms & Conditions",
    body: `<p>All pickles and uggu mixes are freshly prepared in small batches without preservatives. Net weights exclude container weight. Store pickles in a cool, dry place using a dry spoon.</p>`
  },
  refund: {
    title: "Refund & Cancellation Policy",
    body: `<p>Orders can be cancelled within 6 hours before dispatch. For damaged jars or wrong items, share an unboxing photo/video within 24 hours on +91 79937 45484 for a free replacement or full refund within 5–7 business days.</p>`
  },
  shipping: {
    title: "Shipping & Delivery Policy",
    body: `<p>Dispatched within 24–48 hours. Delivery takes 2–4 days in AP & Telangana and 4–7 days across India. Free shipping on orders above ₹999 (₹60 flat below ₹999).</p>`
  }
};

let PRODUCTS = [
  { id: "veg-mango", category: "veg", name: "Avakaya Mango Pickle", telugu: "ఆవకాయ మామిడి పచ్చడి", desc: "Classic spicy Andhra cut-mango pickle cured with Guntur red chilli, mustard powder & pure groundnut oil.", image: "images/veg-mango.png", variants: [{ weight: "250g", price: 140 }, { weight: "500g", price: 260 }, { weight: "1kg", price: 500 }] },
  { id: "veg-tomato", category: "veg", name: "Sun-Dried Tomato Pickle", telugu: "టమాటా నిల్వ పచ్చడి", desc: "Tangy sun-dried country tomato pickle tempered with garlic cloves, curry leaves, and roasted spices.", image: "images/veg-tomato.png", variants: [{ weight: "250g", price: 130 }, { weight: "500g", price: 240 }, { weight: "1kg", price: 460 }] },
  { id: "veg-chintapandu", category: "veg", name: "Tamarind (Chintapandu) Pickle", telugu: "చింతపండు తొక్కు పచ్చడి", desc: "Traditional tangy tamarind thokku blended with roasted fenugreek, red chillies, and aromatic tadka.", image: "images/veg-chintapandu.png", variants: [{ weight: "250g", price: 130 }, { weight: "500g", price: 250 }, { weight: "1kg", price: 480 }] },
  { id: "veg-pandumirchi", category: "veg", name: "Pandu Mirchi Pickle", telugu: "పండుమిర్చి పచ్చడి", desc: "Vibrant ripe red chilli pickle balanced with tamarind pulp, garlic, and village-style tempering.", image: "images/veg-pandumirchi.png", variants: [{ weight: "250g", price: 140 }, { weight: "500g", price: 260 }, { weight: "1kg", price: 500 }] },
  { id: "veg-lemon", category: "veg", name: "Nimmakaya (Lemon) Pickle", telugu: "నిమ్మకాయ ఊరగాయ", desc: "Zesty, naturally cured juicy lemons infused with turmeric, rock salt, and fiery chilli masala.", image: "images/veg-lemon.png", variants: [{ weight: "250g", price: 120 }, { weight: "500g", price: 230 }, { weight: "1kg", price: 440 }] },
  { id: "veg-palli", category: "veg", name: "Roasted Palli (Peanut) Pickle", telugu: "పల్లీ కారం పచ్చడి", desc: "Crunchy roasted groundnuts ground with tamarind, garlic, and spicy red chilli tadka.", image: "images/veg-palli.png", variants: [{ weight: "250g", price: 130 }, { weight: "500g", price: 240 }, { weight: "1kg", price: 460 }] },
  { id: "veg-dosakaya", category: "veg", name: "Dosakaya Avakaya Pickle", telugu: "దోసకాయ ఆవకాయ", desc: "Crisp yellow cucumber pieces marinated in fresh mustard powder, red chilli, and pure groundnut oil.", image: "images/veg-dosakaya.png", variants: [{ weight: "250g", price: 135 }, { weight: "500g", price: 250 }, { weight: "1kg", price: 480 }] },
  { id: "nonveg-chicken", category: "nonveg", name: "Boneless Chicken Pickle", telugu: "కోడి మాంసం పచ్చడి (బోన్లెస్)", desc: "Juicy, tender boneless chicken cubes slow-cooked in homemade garam masala, ginger-garlic & pure oil.", image: "images/nonveg-chicken.png", variants: [{ weight: "250g", price: 260 }, { weight: "500g", price: 500 }, { weight: "1kg", price: 980 }] },
  { id: "nonveg-mutton", category: "nonveg", name: "Spicy Mutton Pickle", telugu: "మటన్ నిల్వ పచ్చడి", desc: "Succulent tender goat meat pieces marinated in rich Telugu spices, lemon juice, and aromatic masala.", image: "images/nonveg-mutton.png", variants: [{ weight: "250g", price: 360 }, { weight: "500g", price: 700 }, { weight: "1kg", price: 1380 }] },
  { id: "nonveg-boti", category: "nonveg", name: "Special Boti Pickle", telugu: "బోటి పచ్చడి", desc: "Thoroughly cleaned, slow-roasted traditional mutton boti infused with fiery coastal spices and garlic.", image: "images/nonveg-boti.png", variants: [{ weight: "250g", price: 300 }, { weight: "500g", price: 580 }, { weight: "1kg", price: 1140 }] },
  { id: "nonveg-prawns", category: "nonveg", name: "Bhimavaram Prawns Pickle", telugu: "రొయ్యల పచ్చడి", desc: "Fresh deveined coastal prawns roasted to perfection in traditional Andhra masala and pure groundnut oil.", image: "images/nonveg-prawns.png", variants: [{ weight: "250g", price: 340 }, { weight: "500g", price: 660 }, { weight: "1kg", price: 1300 }] },
  { id: "nonveg-fish", category: "nonveg", name: "Boneless Fish (Koramenu) Pickle", telugu: "చేపల పచ్చడి", desc: "Fresh river fish chunks fried golden and blended with tangy tamarind, garlic, and roasted spice masala.", image: "images/nonveg-fish.png", variants: [{ weight: "250g", price: 320 }, { weight: "500g", price: 620 }, { weight: "1kg", price: 1220 }] },
  { id: "uggu-weightgain", category: "uggu", name: "Weight Gain Childrens Uggu", telugu: "పిల్లల బరువు పెరిగే ఉగ్గు", desc: "Nutrient-dense blend of sprouted ragi, roasted almonds, cashews, moong dal, rice & cardamom for healthy growth.", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 180 }, { weight: "500g", price: 340 }, { weight: "1kg", price: 650 }] },
  { id: "uggu-multigrain", category: "uggu", name: "16-Ingredient Multigrain Uggu", telugu: "మల్టీ గ్రెయిన్ ఉగ్గు", desc: "Wholesome easy-to-digest porridge mix made from sprouted millets, pulses, red rice, and mild jeera.", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 170 }, { weight: "500g", price: 320 }, { weight: "1kg", price: 620 }] },
  { id: "df-badam", category: "dryfruits", name: "Premium California Badam (Almonds)", telugu: "బాదం పప్పు", desc: "Crunchy, naturally sweet whole almonds rich in protein, vitamin E, and healthy fats.", image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 240 }, { weight: "500g", price: 470 }, { weight: "1kg", price: 920 }] },
  { id: "df-pista", category: "dryfruits", name: "Roasted & Salted Pista (Pistachios)", telugu: "పిస్తా పప్పు", desc: "Naturally split, crunchy green pistachios lightly roasted for a delicious everyday snack.", image: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 310 }, { weight: "500g", price: 600 }, { weight: "1kg", price: 1180 }] },
  { id: "df-cashew", category: "dryfruits", name: "Whole W240 Jeedipappu (Cashews)", telugu: "జీడిపప్పు", desc: "Large, creamy, whole Palasa-grade cashews perfect for snacking, sweets, and rich gravies.", image: "https://images.unsplash.com/photo-1536591375667-f36062472213?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 250 }, { weight: "500g", price: 490 }, { weight: "1kg", price: 960 }] },
  { id: "df-walnuts", category: "dryfruits", name: "Kashmiri Akroot (Walnut Kernels)", telugu: "అక్రూట్ (వాల్‌నట్స్)", desc: "Fresh, omega-3 rich Kashmiri walnut halves that support brain and heart health.", image: "https://images.unsplash.com/photo-1563412885-139e4045ec52?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 320 }, { weight: "500g", price: 620 }, { weight: "1kg", price: 1200 }] },
  { id: "df-raisins", category: "dryfruits", name: "Golden Kishmish (Seedless Raisins)", telugu: "ఎండు ద్రాక్ష (కిస్మిస్)", desc: "Plump, sun-dried golden seedless raisins packed with natural iron and antioxidants.", image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 120 }, { weight: "500g", price: 230 }, { weight: "1kg", price: 450 }] },
  { id: "df-anjeer", category: "dryfruits", name: "Premium Dried Anjeer (Figs)", telugu: "అంజీర్", desc: "Soft, fiber-rich sun-dried figs ideal for digestion, bone strength, and natural energy.", image: "https://images.unsplash.com/photo-1601379327928-bedfaf9da2d0?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 340 }, { weight: "500g", price: 660 }, { weight: "1kg", price: 1300 }] },
  { id: "df-dates", category: "dryfruits", name: "Soft Kimia Khajoor (Dates)", telugu: "ఖర్జూరం", desc: "Melt-in-mouth, naturally sweet premium dates packed with instant energy and essential minerals.", image: "https://images.unsplash.com/photo-1593152167544-085d3b9c4938?auto=format&fit=crop&w=700&q=80", variants: [{ weight: "250g", price: 150 }, { weight: "500g", price: 290 }, { weight: "1kg", price: 560 }] }
];

let activeCategory = "all";
let cart = [];

// Cloud Sync Functions for Admin Panel
async function syncProductsFromCloud() {
  if (!FIREBASE_DB_URL) return;
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/products.json`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      PRODUCTS = data;
    } else {
      await saveProductsToCloud();
    }
  } catch (e) {
    console.warn("Using default local product list:", e);
  }
}

async function saveProductsToCloud() {
  if (!FIREBASE_DB_URL) return;
  await fetch(`${FIREBASE_DB_URL}/products.json`, {
    method: "PUT",
    body: JSON.stringify(PRODUCTS)
  });
}

async function saveOrderToCloud(orderObj) {
  if (!FIREBASE_DB_URL) return;
  try {
    await fetch(`${FIREBASE_DB_URL}/orders.json`, {
      method: "POST",
      body: JSON.stringify(orderObj)
    });
  } catch (e) {
    console.warn("Order cloud log skipped:", e);
  }
}

async function fetchOrdersFromCloud() {
  if (!FIREBASE_DB_URL) return [];
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/orders.json`);
    const data = await res.json();
    if (!data) return [];
    return Object.entries(data).map(([id, val]) => ({ id, ...val })).reverse();
  } catch (e) {
    return [];
  }
}

function createProductCard(product) {
  const isNonVeg = product.category === "nonveg";
  const badgeHTML = isNonVeg
    ? '<span class="diet-badge diet-nonveg"><i class="fa-solid fa-circle"></i> Non-Veg</span>'
    : '<span class="diet-badge diet-veg"><i class="fa-solid fa-circle"></i> Pure Veg</span>';

  const optionsHTML = product.variants
    .map((v, idx) => `<option value="${idx}">${v.weight} — ₹${v.price}</option>`)
    .join("");

  return `
    <div class="product-card">
      <div class="product-img-wrap" onclick="openModal('${product.id}')">
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="quick-view-tag"><i class="fa-regular fa-eye"></i> Quick View</span>
      </div>
      <div class="product-body">
        <h3 class="product-title" onclick="openModal('${product.id}')">${product.name}</h3>
        <div class="product-telugu">${product.telugu}</div>
        <p class="product-desc">${product.desc}</p>
        <div class="price-display" id="price-${product.id}">₹${product.variants[0].price}</div>
        <select class="weight-select" id="select-${product.id}" onchange="updateCardPrice('${product.id}')">
          ${optionsHTML}
        </select>
        <div class="card-actions">
          <button class="btn-add" onclick="addToCart('${product.id}')">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-buy-now" onclick="buyNow('${product.id}')">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderCatalog() {
  const container = document.getElementById("catalogContainer");
  if (!container) return;
  const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  container.innerHTML = "";

  const categoriesToShow = activeCategory === "all"
    ? ["veg", "nonveg", "uggu", "dryfruits"]
    : [activeCategory];

  categoriesToShow.forEach((catKey) => {
    const items = PRODUCTS.filter((p) => {
      const matchCat = p.category === catKey;
      const matchSearch = !query ||
        p.name.toLowerCase().includes(query) ||
        p.telugu.includes(query) ||
        p.desc.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    if (items.length === 0) return;

    const meta = CATEGORY_META[catKey];
    const block = document.createElement("div");
    block.className = "category-block";
    block.innerHTML = `
      <div class="category-title-row">
        <div>
          <h3>${meta.title}</h3>
          <span>${meta.subtitle}</span>
        </div>
        <span>${items.length} Items</span>
      </div>
      <div class="product-grid">
        ${items.map(createProductCard).join("")}
      </div>
    `;
    container.appendChild(block);
  });
}

function selectTab(cat, event, scrollToShop = false) {
  if (event) event.preventDefault();
  activeCategory = cat;
  document.querySelectorAll(".pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  document.getElementById("catalogHeading").textContent = cat === "all" ? "All Homemade Products" : CATEGORY_META[cat].title;
  renderCatalog();
  if (scrollToShop) document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

function filterProducts() { renderCatalog(); }

function updateCardPrice(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const idx = parseInt(document.getElementById(`select-${productId}`).value, 10);
  document.getElementById(`price-${productId}`).textContent = `₹${product.variants[idx].price}`;
}

function openModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const optionsHTML = product.variants.map((v, idx) => `<option value="${idx}">${v.weight} — ₹${v.price}</option>`).join("");
  document.getElementById("modalContent").innerHTML = `
    <button class="modal-close" onclick="closeModal()">&times;</button>
    <img src="${product.image}" alt="${product.name}" />
    <div class="modal-info">
      <span class="sub-tag">${CATEGORY_META[product.category].title}</span>
      <h2 style="margin:6px 0;">${product.name}</h2>
      <div class="product-telugu">${product.telugu}</div>
      <p style="font-size:0.9rem; color:#6B5B53; margin-bottom:14px;">${product.desc}</p>
      <select class="weight-select" id="modal-select-${product.id}">${optionsHTML}</select>
      <button class="btn btn-primary" style="width:100%; justify-content:center;" onclick="addFromModal('${product.id}')">
        <i class="fa-solid fa-cart-plus"></i> Add to Cart
      </button>
    </div>
  `;
  document.getElementById("productModal").classList.add("open");
}

function openPolicy(type, event) {
  if (event) event.preventDefault();
  const policy = POLICIES[type];
  if (!policy) return;
  document.getElementById("modalContent").innerHTML = `
    <button class="modal-close" onclick="closeModal()">&times;</button>
    <div style="grid-column: 1 / -1; padding: 28px 26px;">
      <h2 style="color:#8B1E1E; margin-bottom: 12px;">${policy.title}</h2>
      <div style="font-size:0.92rem; line-height:1.65;">${policy.body}</div>
    </div>
  `;
  document.getElementById("productModal").classList.add("open");
}

function closeModal(event) {
  if (!event || event.target.id === "productModal") {
    document.getElementById("productModal").classList.remove("open");
  }
}

function addFromModal(productId) {
  addToCart(productId, parseInt(document.getElementById(`modal-select-${productId}`).value, 10));
  closeModal();
}

function addToCart(productId, overrideIdx = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const variantIdx = overrideIdx !== null ? overrideIdx : parseInt(document.getElementById(`select-${productId}`).value, 10);
  const variant = product.variants[variantIdx];
  const itemKey = `${product.id}-${variant.weight}`;
  const existing = cart.find((item) => item.key === itemKey);
  if (existing) existing.qty += 1;
  else cart.push({ key: itemKey, name: product.name, weight: variant.weight, price: variant.price, qty: 1 });
  updateCartUI();
  toggleCart(true);
}

function buyNow(productId) { addToCart(productId); }
function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
}
function removeItem(index) { cart.splice(index, 1); updateCartUI(); }

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 60;
  const grandTotal = subtotal + shipping;

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("drawerCount").textContent = totalQty;
  document.getElementById("cartSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Free" : `₹${shipping}`;
  document.getElementById("cartTotal").textContent = `₹${grandTotal}`;

  const itemsEl = document.getElementById("cartItems");
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="empty-msg">Your cart is empty. Add your favorite pickles or dry fruits!</p>';
    return;
  }
  itemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <small>${item.weight} • ₹${item.price} × ${item.qty} = <b>₹${item.price * item.qty}</b></small>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${idx}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${idx}, 1)">+</button>
        <button class="remove-item" onclick="removeItem(${idx})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join("");
}

function toggleCart(forceOpen = null) {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (forceOpen === true) { drawer.classList.add("open"); overlay.classList.add("open"); }
  else { drawer.classList.toggle("open"); overlay.classList.toggle("open"); }
}

function toggleMenu() { document.getElementById("navLinks").classList.toggle("active"); }

function buildOrderSummary() {
  if (cart.length === 0) { alert("Your cart is empty!"); return null; }
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  if (!name || !phone || !address) { alert("Please fill in your Name, Mobile Number, and Delivery Address."); return null; }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 60;
  const grandTotal = subtotal + shipping;
  const itemLines = cart.map((item, i) => `${i + 1}. ${item.name} (${item.weight}) x ${item.qty} = ₹${item.price * item.qty}`).join("\n");

  const orderText =
    `Namaste *Priya Ruchulu*! 🙏\nNew Order:\n\n` +
    `*Customer:* ${name}\n*Phone:* ${phone}\n*Address:* ${address}\n\n` +
    `*Items:*\n${itemLines}\n\n*Subtotal:* ₹${subtotal}\n*Shipping:* ${shipping === 0 ? "Free" : "₹" + shipping}\n*Total:* ₹${grandTotal}`;

  return { name, phone, address, grandTotal, itemLines, orderText };
}

function payWithRazorpay() {
  const summary = buildOrderSummary();
  if (!summary) return;
  if (!RAZORPAY_KEY_ID) {
    alert("Online payment is under activation. Please click 'Order via WhatsApp' now!");
    return;
  }
  const options = {
    key: RAZORPAY_KEY_ID,
    amount: summary.grandTotal * 100,
    currency: "INR",
    name: "Priya Ruchulu",
    description: "Homemade Pickles, Uggu & Dry Fruits",
    prefill: { name: summary.name, contact: summary.phone },
    theme: { color: "#8B1E1E" },
    handler: async function (response) {
      await saveOrderToCloud({
        date: new Date().toLocaleString("en-IN"),
        name: summary.name,
        phone: summary.phone,
        address: summary.address,
        items: summary.itemLines.replace(/\n/g, "<br>"),
        total: summary.grandTotal,
        paymentMode: `Razorpay Paid (${response.razorpay_payment_id})`,
        status: "New"
      });
      const paidMsg = summary.orderText + `\n\n✅ *Payment:* PAID (${response.razorpay_payment_id})`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(paidMsg)}`, "_blank");
    }
  };
  new Razorpay(options).open();
}

async function placeOrder() {
  const summary = buildOrderSummary();
  if (!summary) return;
  await saveOrderToCloud({
    date: new Date().toLocaleString("en-IN"),
    name: summary.name,
    phone: summary.phone,
    address: summary.address,
    items: summary.itemLines.replace(/\n/g, "<br>"),
    total: summary.grandTotal,
    paymentMode: "WhatsApp / COD",
    status: "New"
  });
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary.orderText + "\n\nPlease confirm my order!")}`, "_blank");
}

document.addEventListener("DOMContentLoaded", async () => {
  await syncProductsFromCloud();
  renderCatalog();
});
