const WHATSAPP_NUMBER = "917993745484";

const CATEGORY_META = {
  veg: { title: "Traditional Veg Pickles", subtitle: "Sun-cured & prepared with cold-pressed groundnut oil" },
  nonveg: { title: "Signature Non-Veg Pickles", subtitle: "Fresh, tender & packed with authentic Andhra spices" },
  uggu: { title: "Childrens Homemade Uggu", subtitle: "100% natural sprouted grains & nuts nutrition mix" },
  dryfruits: { title: "Premium Dry Fruits & Nuts", subtitle: "Hand-picked A-grade crunchy dry fruits" }
};

const PRODUCTS = [
  // ================= 1. VEG PICKLES (7) =================
  {
    id: "veg-mango",
    category: "veg",
    name: "Avakaya Mango Pickle",
    telugu: "ఆవకాయ మామిడి పచ్చడి",
    desc: "Classic spicy Andhra cut-mango pickle cured with Guntur red chilli, mustard powder & pure groundnut oil.",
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
    desc: "Tangy sun-dried country tomato pickle tempered with garlic cloves, curry leaves, and roasted spices.",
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
    desc: "Vibrant ripe red chilli pickle balanced with tamarind pulp, garlic, and village-style tempering.",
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
    desc: "Crunchy roasted groundnuts ground with tamarind, garlic, and spicy red chilli tadka.",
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

  // ================= 2. NON-VEG PICKLES (5) =================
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

  // ================= 3. CHILDRENS UGGU (2) =================
  {
    id: "uggu-weightgain",
    category: "uggu",
    name: "Weight Gain Childrens Uggu",
    telugu: "పిల్లల బరువు పెరిగే ఉగ్గు",
    desc: "Nutrient-dense blend of sprouted ragi, roasted almonds, cashews, moong dal, rice & cardamom for healthy growth.",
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
    desc: "Wholesome easy-to-digest porridge mix made from sprouted millets, pulses, red rice, and mild jeera.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80",
    variants: [
      { weight: "250g", price: 170 },
      { weight: "500g", price: 320 },
      { weight: "1kg", price: 620 }
    ]
  },

  // ================= 4. DRY FRUITS (7) =================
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
    image: "
