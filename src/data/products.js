// Product images live in src/assets/products as <slug>-1 ... <slug>-4.
// To use your own photos, drop them in that folder with the same names
// (or change the `images` list of a product below).
const files = import.meta.glob('../assets/products/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const gallery = (slug) =>
  [1, 2, 3, 4].map((n) => files[`../assets/products/${slug}-${n}.svg`])

const CLOTHES = ['S', 'M', 'L', 'XL']
const SHOES = ['40', '41', '42', '43', '44']
const KIDS = ['4Y', '6Y', '8Y', '10Y']
const KIDS_SHOES = ['28', '29', '30', '31', '32']
const ONE = ['One size']

export const categories = [
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'kids', label: 'Children' },
]

const list = [
  // ---------- Men ----------
  {
    id: 'wool-zip-jacket',
    name: 'VALTHEON Wool Jacquard Jacket',
    price: 1250,
    category: 'men',
    sizes: CLOTHES,
    description:
      'A funnel-neck jacket in woven wool jacquard with a two-way zip and ribbed cuffs and hem. Warm without bulk, and easy to wear over a shirt or a tee.',
    material: 'Wool-blend jacquard, cotton lining',
    fit: 'Regular fit, true to size',
    care: 'Dry clean only',
  },
  {
    id: 'quilted-field-jacket',
    name: 'Quilted Field Jacket',
    price: 980,
    category: 'men',
    sizes: CLOTHES,
    description:
      'Diamond-quilted shell with light padding, a stand collar and slanted pockets. A good layer for the in-between weeks.',
    material: 'Recycled nylon shell, polyester fill',
    fit: 'Regular fit, true to size',
    care: 'Machine wash cold, hang dry',
  },
  {
    id: 'heavyweight-hoodie',
    name: 'Heavyweight Hoodie',
    price: 420,
    category: 'men',
    isNew: true,
    tag: 'New',
    sizes: CLOTHES,
    description:
      'Brushed-back cotton fleece with a double-layer hood and a deep front pocket. Cut a little boxy.',
    material: '100% cotton fleece, 420 gsm',
    fit: 'Relaxed fit. Size down for a closer cut',
    care: 'Machine wash cold',
  },
  {
    id: 'oxford-shirt',
    name: 'Oxford Button-Down Shirt',
    price: 360,
    category: 'men',
    sizes: CLOTHES,
    description:
      'Washed cotton oxford with a soft collar and one chest pocket. It gets better the more you wear it.',
    material: '100% cotton oxford',
    fit: 'Regular fit, true to size',
    care: 'Machine wash cold, iron warm',
  },
  {
    id: 'selvedge-jeans',
    name: 'Straight Selvedge Jeans',
    price: 540,
    category: 'men',
    tag: 'Personalize with initials',
    sizes: ['30', '32', '34', '36'],
    description:
      'Straight-leg jeans in 13 oz selvedge denim with contrast stitching and copper rivets. Unwashed, so expect some fading as you wear them.',
    material: '100% cotton selvedge denim, 13 oz',
    fit: 'Straight leg, mid rise',
    care: 'Wash inside out, cold, as little as possible',
  },
  {
    id: 'pleated-trousers',
    name: 'Pleated Wool Trousers',
    price: 620,
    category: 'men',
    isNew: true,
    tag: 'New',
    sizes: ['30', '32', '34', '36'],
    description:
      'Single-pleat trousers in a smooth wool blend, with a tapered leg and a clean front crease.',
    material: 'Wool and polyester blend',
    fit: 'Tapered leg, high rise',
    care: 'Dry clean only',
  },
  {
    id: 'chelsea-boot',
    name: "Men's Leather Chelsea Boot",
    price: 1100,
    category: 'men',
    sizes: SHOES,
    description:
      'Smooth calf leather with elastic side panels, a pull tab and a stacked heel. The sole can be replaced when it wears down.',
    material: 'Calf leather upper and lining, rubber sole',
    fit: 'True to size. If you are between sizes, go up',
    care: 'Wipe with a soft dry cloth, use shoe trees',
  },
  {
    id: 'cotton-tee',
    name: 'Everyday Cotton Tee',
    price: 140,
    category: 'men',
    isNew: true,
    tag: 'New',
    sizes: CLOTHES,
    description:
      'Mid-weight jersey with a ribbed crew neck and a small embroidered mark on the chest.',
    material: '100% combed cotton',
    fit: 'Regular fit, true to size',
    care: 'Machine wash cold',
  },
  {
    id: 'wool-overcoat',
    name: 'Wool Overcoat',
    price: 2100,
    category: 'men',
    isNew: true,
    tag: 'New',
    sizes: CLOTHES,
    description:
      'A long single-breasted coat in dense wool with notch lapels, flap pockets and a centre-back vent.',
    material: 'Wool and cashmere blend, viscose lining',
    fit: 'Tailored, falls just below the knee',
    care: 'Dry clean only',
  },

  // ---------- Women ----------
  {
    id: 'camel-coat',
    name: 'Camel Wool Coat',
    price: 2300,
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Single-breasted coat in brushed camel wool with a relaxed shoulder and deep flap pockets.',
    material: 'Wool and cashmere blend, viscose lining',
    fit: 'Relaxed fit, falls at the knee',
    care: 'Dry clean only',
  },
  {
    id: 'chunky-knit',
    name: 'Chunky Knit Sweater',
    price: 640,
    category: 'women',
    isNew: true,
    tag: 'New',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Soft wool-blend knit with a ribbed crew neck, cuffs and hem. Roomy through the body.',
    material: 'Wool and nylon blend',
    fit: 'Relaxed fit. Size down for a closer cut',
    care: 'Hand wash cold, dry flat',
  },
  {
    id: 'pleated-skirt',
    name: 'Pleated Midi Skirt',
    price: 480,
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Knife pleats from a flat waistband, ending at mid-calf. It moves well and holds its shape.',
    material: 'Recycled polyester crepe',
    fit: 'High waist, true to size',
    care: 'Machine wash cold, hang dry',
  },
  {
    id: 'wide-leg-trousers',
    name: 'Wide-Leg Trousers',
    price: 560,
    category: 'women',
    isNew: true,
    tag: 'New',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'High-waisted trousers in a fluid sand-coloured twill, with a long, straight wide leg.',
    material: 'Cotton and viscose twill',
    fit: 'Wide leg, high rise',
    care: 'Machine wash cold',
  },
  {
    id: 'silk-shirt',
    name: 'Silk-Blend Shirt',
    price: 520,
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A lightweight shirt with a concealed placket, one chest pocket and a soft drape.',
    material: 'Silk and cotton blend',
    fit: 'Regular fit, true to size',
    care: 'Dry clean or gentle hand wash',
  },
  {
    id: 'crossbody-bag',
    name: 'Leather Crossbody Bag',
    price: 1350,
    category: 'women',
    isNew: true,
    tag: 'New',
    sizes: ONE,
    description:
      'A compact flap bag in tan leather with a brass clasp and a narrow shoulder strap. Fits a phone, cards and keys.',
    material: 'Vegetable-tanned leather, brass hardware',
    fit: '22 x 17 x 7 cm',
    care: 'Wipe with a soft dry cloth',
  },
  {
    id: 'cropped-jacket',
    name: 'Sage Zip Jacket',
    price: 1450,
    category: 'women',
    isNew: true,
    tag: 'New',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A lightweight zip jacket in matte sage cotton twill, with a stand collar and ribbed hem.',
    material: 'Cotton twill, cotton lining',
    fit: 'Regular fit, true to size',
    care: 'Machine wash cold',
  },
  {
    id: 'leather-tote',
    name: 'Leather Tote',
    price: 1600,
    category: 'women',
    sizes: ONE,
    description:
      'A structured tote in grained black leather with an inside zip pocket and a small brass plate.',
    material: 'Grained leather, brass hardware',
    fit: '34 x 30 x 12 cm',
    care: 'Wipe with a soft dry cloth',
  },

  // ---------- Children ----------
  {
    id: 'kids-zip-jacket',
    name: "Kids' Zip Jacket",
    price: 320,
    category: 'kids',
    isNew: true,
    tag: 'New',
    sizes: KIDS,
    description:
      'A light zip jacket in bright cotton twill with a stand collar and ribbed cuffs. Easy for small hands to zip.',
    material: 'Cotton twill, cotton lining',
    fit: 'Regular fit, true to size',
    care: 'Machine wash cold',
  },
  {
    id: 'kids-hoodie',
    name: "Kids' Hooded Sweatshirt",
    price: 210,
    category: 'kids',
    sizes: KIDS,
    description:
      'Soft brushed fleece with a roomy hood and a front pocket. Built to be washed a lot.',
    material: '100% cotton fleece',
    fit: 'Relaxed fit, room to grow',
    care: 'Machine wash cold',
  },
  {
    id: 'kids-tee',
    name: "Kids' Cotton Tee",
    price: 90,
    category: 'kids',
    isNew: true,
    tag: 'New',
    sizes: KIDS,
    description:
      'Soft jersey tee with a ribbed neck and a small mark on the chest.',
    material: '100% organic cotton',
    fit: 'Regular fit, true to size',
    care: 'Machine wash cold',
  },
  {
    id: 'kids-denim-shorts',
    name: "Kids' Denim Shorts",
    price: 120,
    category: 'kids',
    sizes: KIDS,
    description:
      'Washed denim shorts with an elastic back waist so they stay put when playing.',
    material: 'Cotton denim with a little stretch',
    fit: 'Regular fit, above the knee',
    care: 'Machine wash cold',
  },
  {
    id: 'kids-sneakers',
    name: "Kids' Canvas Sneakers",
    price: 180,
    category: 'kids',
    isNew: true,
    tag: 'New',
    sizes: KIDS_SHOES,
    description:
      'Low canvas sneakers with a rubber sole, a padded collar and a blue side stripe.',
    material: 'Cotton canvas upper, rubber sole',
    fit: 'True to size',
    care: 'Spot clean with a damp cloth',
  },
  {
    id: 'kids-beanie',
    name: "Kids' Rib Beanie",
    price: 60,
    category: 'kids',
    isNew: true,
    tag: 'New',
    sizes: ONE,
    description:
      'A stretchy rib-knit beanie with a deep folded cuff that covers the ears.',
    material: 'Merino and acrylic blend',
    fit: 'One size, fits ages 4 to 10',
    care: 'Hand wash cold',
  },
  {
    id: 'kids-cord-trousers',
    name: "Kids' Corduroy Trousers",
    price: 160,
    category: 'kids',
    sizes: KIDS,
    description:
      'Soft cotton corduroy with an elastic waist and reinforced knees.',
    material: '100% cotton corduroy',
    fit: 'Regular fit, room to grow',
    care: 'Machine wash cold',
  },
]

export const products = list.map((p) => {
  const images = gallery(p.id)
  return { ...p, image: images[0], images }
})

export const getProduct = (id) => products.find((p) => p.id === id)
export const getProducts = (ids) => ids.map(getProduct).filter(Boolean)
export const categoryLabel = (key) =>
  categories.find((c) => c.key === key)?.label ?? ''
