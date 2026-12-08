const WHATSAPP_NUMBER = "917993745484";

const PRODUCTS = [
  // 1. VEG PICKLES
  {
    id: "veg-mango",
    category: "veg",
    name: "Avakaya Mango Pickle",
    telugu: "ఆవకాయ మామిడి పచ్చడి",
    desc: "Classic spicy Andhra cut-mango pickle cured with Guntur red chilli, mustard powder & cold-pressed groundnut oil.",
    image: "https://images.unsplash.com/photo-1589135233689-d538047313d4?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 140 },
      { weight: "500g", price: 260 },
      { weight: "1kg", price: 500 }
    ]
  },
  {
    id: "veg-tomato",
    category: "veg",
    name: "Sun-Dried Tomato Pickle",
    telugu: "టమాటా నిల్వ పచ్చడి",
    desc: "Tangy, rich sun-dried country tomato pickle tempered with garlic cloves, curry leaves, and roasted spices.",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 130 },
      { weight: "500g", price: 240 },
      { weight: "1kg", price: 460 }
    ]
  },
  {
    id: "veg-chintapandu",
    category: "veg",
    name: "Tamarind (Chintapandu) Pickle",
    telugu: "చింతపండు తొక్కు పచ్చడి",
    desc: "Traditional tangy tamarind thokku blended with roasted fenugreek, red chillies, and aromatic tadka.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 130 },
      { weight: "500g", price: 250 },
      { weight: "1kg", price: 480 }
    ]
  },
  {
    id: "veg-pandumirchi",
    category: "veg",
    name: "Pandu Mirchi Pickle",
    telugu: "పండుమిర్చి పచ్చడి",
    desc: "Vibrant ripe red chilli pickle balanced with tamarind pulp, garlic, and traditional village-style tempering.",
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 140 },
      { weight: "500g", price: 260 },
      { weight: "1kg", price: 500 }
    ]
  },
  {
    id: "veg-lemon",
    category: "veg",
    name: "Nimmakaya (Lemon) Pickle",
    telugu: "నిమ్మకాయ ఊరగాయ",
    desc: "Zesty, naturally cured juicy lemons infused with turmeric, rock salt, and fiery chilli masala.",
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 120 },
      { weight: "500g", price: 230 },
      { weight: "1kg", price: 440 }
    ]
  },
  {
    id: "veg-palli",
    category: "veg",
    name: "Roasted Palli (Peanut) Pickle",
    telugu: "పల్లీ కారం పచ్చడి",
    desc: "Crunchy roasted groundnuts ground with tamarind, garlic, and spicy red chilli tadka—perfect with hot rice & ghee.",
    image: "https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 130 },
      { weight: "500g", price: 240 },
      { weight: "1kg", price: 460 }
    ]
  },
  {
    id: "veg-dosakaya",
    category: "veg",
    name: "Dosakaya Avakaya Pickle",
    telugu: "దోసకాయ ఆవకాయ",
    desc: "Crisp yellow cucumber pieces marinated in fresh mustard powder, red chilli, and pure groundnut oil.",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 135 },
      { weight: "500g", price: 250 },
      { weight: "1kg", price: 480 }
    ]
  },

  // 2. NON-VEG PICKLES
  {
    id: "nonveg-chicken",
    category: "nonveg",
    name: "Boneless Chicken Pickle",
    telugu: "కోడి మాంసం పచ్చడి (బోన్లెస్)",
    desc: "Juicy, tender boneless chicken cubes slow-cooked in homemade garam masala, ginger-garlic & pure oil.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 260 },
      { weight: "500g", price: 500 },
      { weight: "1kg", price: 980 }
    ]
  },
  {
    id: "nonveg-mutton",
    category: "nonveg",
    name: "Spicy Mutton Pickle",
    telugu: "మటన్ నిల్వ పచ్చడి",
    desc: "Succulent tender goat meat pieces marinated in rich Telugu spices, lemon juice, and aromatic masala.",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 360 },
      { weight: "500g", price: 700 },
      { weight: "1kg", price: 1380 }
    ]
  },
  {
    id: "nonveg-boti",
    category: "nonveg",
    name: "Special Boti Pickle",
    telugu: "బోటి పచ్చడి",
    desc: "Thoroughly cleaned, slow-roasted traditional mutton boti infused with fiery coastal spices and garlic.",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 300 },
      { weight: "500g", price: 580 },
      { weight: "1kg", price: 1140 }
    ]
  },
  {
    id: "nonveg-prawns",
    category: "nonveg",
    name: "Bhimavaram Prawns Pickle",
    telugu: "రొయ్యల పచ్చడి",
    desc: "Fresh deveined coastal prawns roasted to perfection in traditional Andhra masala and pure groundnut oil.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 340 },
      { weight: "500g", price: 660 },
      { weight: "1kg", price: 1300 }
    ]
  },
  {
    id: "nonveg-fish",
    category: "nonveg",
    name: "Boneless Fish (Koramenu) Pickle",
    telugu: "చేపల పచ్చడి",
    desc: "Fresh river fish chunks fried golden and blended with tangy tamarind, garlic, and roasted spice masala.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 320 },
      { weight: "500g", price: 620 },
      { weight: "1kg", price: 1220 }
    ]
  },

  // 3. CHILDRENS UGGU
  {
    id: "uggu-weightgain",
    category: "uggu",
    name: "Weight Gain Childrens Uggu",
    telugu: "పిల్లల బరువు పెరిగే ఉగ్గు",
    desc: "Nutrient-dense blend of sprouted ragi, roasted almonds, cashews, moong dal, rice & cardamom for healthy weight gain.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 180 },
      { weight: "500g", price: 340 },
      { weight: "1kg", price: 650 }
    ]
  },
  {
    id: "uggu-multigrain",
    category: "uggu",
    name: "16-Ingredient Multigrain Uggu",
    telugu: "మల్టీ గ్రెయిన్ ఉగ్గు",
    desc: "Wholesome easy-to-digest porridge mix made from sprouted millets, pulses, red rice, and mild jeera for strong immunity.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 170 },
      { weight: "500g", price: 320 },
      { weight: "1kg", price: 620 }
    ]
  },

  // 4. DRY FRUITS
  {
    id: "df-badam",
    category: "dryfruits",
    name: "Premium California Badam (Almonds)",
    telugu: "బాదం పప్పు",
    desc: "Crunchy, naturally sweet whole almonds rich in protein, vitamin E, and healthy fats.",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 240 },
      { weight: "500g", price: 470 },
      { weight: "1kg", price: 920 }
    ]
  },
  {
    id: "df-pista",
    category: "dryfruits",
    name: "Roasted & Salted Pista (Pistachios)",
    telugu: "పిస్తా పప్పు",
    desc: "Naturally split, crunchy green pistachios lightly roasted for a delicious everyday snack.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 310 },
      { weight: "500g", price: 600 },
      { weight: "1kg", price: 1180 }
    ]
  },
  {
    id: "df-cashew",
    category: "dryfruits",
    name: "Whole W240 Jeedipappu (Cashews)",
    telugu: "జీడిపప్పు",
    desc: "Large, creamy, whole Palasa-grade cashews perfect for snacking, sweets, and rich gravies.",
    image: "https://images.unsplash.com/photo-1536591375667-f36062472213?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 250 },
      { weight: "500g", price: 490 },
      { weight: "1kg", price: 960 }
    ]
  },
  {
    id: "df-walnuts",
    category: "dryfruits",
    name: "Kashmiri Akroot (Walnut Kernels)",
    telugu: "అక్రూట్ (వాల్‌నట్స్)",
    desc: "Fresh, omega-3 rich Kashmiri walnut halves that support brain and heart health.",
    image: "https://images.unsplash.com/photo-1563412885-139e4045ec52?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 320 },
      { weight: "500g", price: 620 },
      { weight: "1kg", price: 1200 }
    ]
  },
  {
    id: "df-raisins",
    category: "dryfruits",
    name: "Golden Kishmish (Seedless Raisins)",
    telugu: "ఎండు ద్రాక్ష (కిస్మిస్)",
    desc: "Plump, sun-dried golden seedless raisins packed with natural iron and antioxidants.",
    image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 120 },
      { weight: "500g", price: 230 },
      { weight: "1kg", price: 450 }
    ]
  },
  {
    id: "df-anjeer",
    category: "dryfruits",
    name: "Premium Dried Anjeer (Figs)",
    telugu: "అంజీర్",
    desc: "Soft, fiber-rich sun-dried figs ideal for digestion, bone strength, and natural energy.",
    image: "https://images.unsplash.com/photo-1601379327928-bedfaf9da2d0?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 340 },
      { weight: "500g", price: 660 },
      { weight: "1kg", price: 1300 }
    ]
  },
  {
    id: "df-dates",
    category: "dryfruits",
    name: "Soft Kimia Khajoor (Dates)",
    telugu: "ఖర్జూరం",
    desc: "Melt-in-mouth, naturally sweet premium dates packed with instant energy and essential minerals.",
    image: "https://images.unsplash.com/photo-1593152167544-085d3b9c4938?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 150 },
      { weight: "500g", price: 290 },
      { weight: "1kg", price: 560 }
    ]
  }
];

let cart = [];

function renderProducts() {
  const grids = {
    veg: document.getElementById("vegGrid"),
    nonveg: document.getElementById("nonvegGrid"),
    uggu: document.getElementById("ugguGrid"),
    dryfruits: document.getElementById("dryfruitsGrid")
  };

  PRODUCTS.forEach((product) => {
    const isNonVeg = product.category === "nonveg";
    const badgeHTML = isNonVeg
      ? `<span class="diet-badge diet-nonveg"><i class="fa-solid fa-circle"></i> Non-Veg</span>`
      : `<span class="diet-badge diet-veg"><i class="fa-solid fa-circle"></i> 100% Veg</span>`;

    const optionsHTML = product.variants
      .map((v, idx) => `<option value="${idx}">${v.weight} — ₹${v.price}</option>`)
      .join("");

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-telugu">${product.telugu}</div>
        <p class="product-desc">${product.desc}</p>
        <select class="weight-select" id="select-${product.id}">
          ${optionsHTML}
        </select>
        <div class="card-actions">
          <button class="btn-add" onclick="addToCart('${product.id}')">
            <i class="fa-solid fa-plus"></i> Add to List
          </button>
          <button class="btn-wa-direct" onclick="quickWhatsApp('${product.id}')">
            <i class="fa-brands fa-whatsapp"></i> Buy Now
          </button>
        </div>
      </div>
    `;
    if (grids[product.category]) {
      grids[product.category].appendChild(card);
    }
  });
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const selectEl = document.getElementById(`select-${productId}`);
  const variant = product.variants[parseInt(selectEl.value, 10)];
  const itemKey = `${product.id}-${variant.weight}`;

  const existing = cart.find((item) => item.key === itemKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key: itemKey,
      name: product.name,
      weight: variant.weight,
      price: variant.price,
      qty: 1
    });
  }
  updateCartUI();
  toggleCart(true);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = `₹${totalAmount}`;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-msg">Your order list is empty. Add your favorite items!</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <small>${item.weight} × ₹${item.price} = ₹${item.price * item.qty}</small>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleCart(forceOpen = null) {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (forceOpen === true) {
    drawer.classList.add("open");
    overlay.classList.add("open");
  } else {
    drawer.classList.toggle("open");
    overlay.classList.toggle("open");
  }
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

function quickWhatsApp(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const selectEl = document.getElementById(`select-${productId}`);
  const variant = product.variants[parseInt(selectEl.value, 10)];

  const msg = `Hello *Priyamaina Ruchulu*! 👋
I would like to order:
• *${product.name}* (${variant.weight}) - ₹${variant.price}

Please confirm availability and delivery details.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

function sendWhatsAppOrder() {
  if (cart.length === 0) {
    alert("Please add at least one item to your order list first!");
    return;
  }
  const custName = document.getElementById("custName").value.trim();
  const custAddress = document.getElementById("custAddress").value.trim();

  if (!custName || !custAddress) {
    alert("Please enter your Name and Delivery City/Address.");
    return;
  }

  let lines = cart.map(
    (item, i) => `${i + 1}. *${item.name}* (${item.weight}) x ${item.qty} = ₹${item.price * item.qty}`
  );
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const message =
    `Namaste *Priyamaina Ruchulu*! 🙏
` +
    `New Order Request:

` +
    `*Customer:* ${custName}
` +
    `*Address:* ${custAddress}

` +
    `*Order Items:*
${lines.join("
")}

` +
    `*Estimated Total:* ₹${totalAmount}
` +
    `Please confirm my order!`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}

document.addEventListener("DOMContentLoaded", renderProducts);
