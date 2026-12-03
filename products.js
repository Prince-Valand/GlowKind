/**
 * GlowKind Product Catalogue Data
 * Add, edit, or mark products out of stock in this array.
 * Categories are generated automatically in the UI from these items.
 */
window.GLOWKIND_PRODUCTS = [
  {
    id: "face-wash",
    name: "Gentle Gel Face Wash",
    category: "Cleansers",
    shortDescription:
      "A gentle foaming gel cleanser that lifts away dirt and excess oil without stripping moisture.",
    fullDescription:
      "Start and end your day with a fresh, balanced complexion. This gentle foaming gel cleanser pairs soothing aloe vera and antioxidant green tea with brightening vitamin C to leave skin clean, soft, and comfortably hydrated.",
    price: 399,
    size: "100 ml",
    inStock: true,
    ingredients: ["Aloe vera", "Vitamin C", "Green tea"],
    howToUse:
      "Use twice daily. Massage a coin-sized amount onto damp skin in gentle circular motions for 30 seconds, then rinse thoroughly with lukewarm water.",
    skinType: "All skin types",
    image: "images/face-wash.svg",
    imageAlt: "GlowKind Gentle Gel Face Wash 100 ml mint green pump bottle",
    accentColor: "#10B981",
    accentSoft: "#D1FAE5",
    accentText: "#065F46"
  },
  {
    id: "sunscreen",
    name: "Daily Dew Sunscreen",
    category: "Sun Care",
    shortDescription:
      "Broad-spectrum SPF 50 PA++++ lightweight, non-greasy daily sun protection with zero white cast.",
    fullDescription:
      "Built for sunny commutes and outdoor days alike, this featherlight SPF 50 PA++++ sunscreen shields against UVA and UVB rays while keeping skin calm and dewy. Non-greasy, breathable, and comfortable under makeup.",
    price: 549,
    size: "50 g",
    inStock: true,
    ingredients: ["Zinc oxide", "Niacinamide", "Hyaluronic acid"],
    howToUse:
      "Apply generously and evenly to face and neck 15 minutes before sun exposure. Reapply every 2 to 3 hours when outdoors.",
    skinType: "All skin types",
    image: "images/sunscreen.svg",
    imageAlt: "GlowKind Daily Dew Sunscreen SPF 50 PA++++ 50 g yellow tube",
    accentColor: "#F59E0B",
    accentSoft: "#FEF3C7",
    accentText: "#92400E"
  },
  {
    id: "moisturizer",
    name: "Cloud Barrier Moisturizer",
    category: "Moisturizers",
    shortDescription:
      "A cushiony hydrating gel-cream that locks in moisture and supports a healthy skin barrier.",
    fullDescription:
      "Quench thirsty skin with a bouncy hydrating gel-cream that melts in on contact. Formulated with multi-weight hyaluronic acid, skin-identical ceramides, and nourishing shea butter for lasting plumpness without heaviness.",
    price: 499,
    size: "50 g",
    inStock: true,
    ingredients: ["Hyaluronic acid", "Ceramides", "Shea butter"],
    howToUse:
      "Use morning and night after cleansing. Smooth an even layer over your face and neck, gently pressing in until absorbed.",
    skinType: "All skin types",
    image: "images/moisturizer.svg",
    imageAlt: "GlowKind Cloud Barrier Hydrating Gel-Cream Moisturizer 50 g sky blue jar",
    accentColor: "#0EA5E9",
    accentSoft: "#E0F2FE",
    accentText: "#075985"
  }
];
