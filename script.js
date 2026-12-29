/* ==========================================================================
   JAYASHANKAR — Complete Vanilla JavaScript Application (script.js)
   Handles: SPA Routing · Shared localStorage State · Storefront · Cart &
            Wishlist · Checkout · Customer CRM · Admin Dashboard · Charts
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STORAGE KEYS & VERIFIED IMAGE CATALOG
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    state: 'jayashankar_boutique_state_v1',
    cart: 'jayashankar_cart_v1',
    wishlist: 'jayashankar_wishlist_v1',
    customerSession: 'jayashankar_customer_session_v1',
    adminSession: 'jayashankar_admin_session_v1',
    promo: 'jayashankar_promo_v1'
  };

  // Curated verified Unsplash images (graceful luxury SVG fallback on error)
  const IMG = {
    necklace: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    ring: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
    earrings: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
    bracelet: 'https://images.unsplash.com/photo-1611591475510-09754b2b1a3d?auto=format&fit=crop&w=900&q=80',
    jewelSet: 'https://images.unsplash.com/photo-1681276170069-36fa70186f7b?auto=format&fit=crop&w=900&q=80',
    lipstick: 'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=900&q=80',
    cosmetics: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
    palette: 'https://images.unsplash.com/photo-1512207576147-99bc3066b621?auto=format&fit=crop&w=900&q=80',
    foundation: 'https://images.unsplash.com/photo-1521840233161-295ed621e056?auto=format&fit=crop&w=900&q=80',
    serum: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    moisturizer: 'https://images.unsplash.com/photo-1608248597359-994bfa55a297?auto=format&fit=crop&w=900&q=80',
    facewash: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    skincareAlt: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80',
    facemask: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    brushes: 'https://images.unsplash.com/photo-1551533257-bbd74dff1f8a?auto=format&fit=crop&w=900&q=80',
    giftFlatlay: 'https://images.unsplash.com/photo-1598121443852-ff347aff7520?auto=format&fit=crop&w=900&q=80',
    giftTable: 'https://images.unsplash.com/photo-1688955665338-fb430ff8436d?auto=format&fit=crop&w=900&q=80',
    editorial: 'https://images.unsplash.com/photo-1753162180907-08f8e814112b?auto=format&fit=crop&w=900&q=80'
  };

  /* ------------------------------------------------------------------------
     2. DEFAULT SEED DATA (Shared between Customer Storefront & Admin)
     ------------------------------------------------------------------------ */
  function buildSeedState() {
    const today = new Date();
    const monthsAgo = (m, day = 12) => {
      const d = new Date(today.getFullYear(), today.getMonth() - m, day);
      return d.toISOString();
    };

    return {
      settings: {
        brandName: 'JAYASHANKAR',
        tagline: 'A Touch of Elegance, A World of Beauty.',
        announcement: 'Complimentary luxury gift wrapping & free shipping on orders above ₹2,500 · Use code ELEGANCE10 for 10% off',
        email: 'concierge@jayashankar.com',
        phone: '+91 80 4128 7900',
        address: '14 Heritage Promenade, Lavelle Road, Bengaluru 560001',
        instagram: '@jayashankar.boutique',
        currency: '₹',
        freeShippingThreshold: 2500,
        shippingFee: 149,
        taxRate: 5,
        promoCode: 'ELEGANCE10',
        promoDiscountPercent: 10,
        adminEmail: 'admin@jayashankar.com',
        adminPassword: 'admin123'
      },

      categories: [
        {
          id: 'cat-jewellery',
          name: 'Jewellery',
          description: 'Heirloom-inspired earrings, necklaces, bracelets, rings and bridal jewellery sets.',
          image: IMG.necklace,
          subcategories: ['Earrings', 'Necklaces', 'Bracelets', 'Rings', 'Jewellery Sets']
        },
        {
          id: 'cat-cosmetics',
          name: 'Cosmetics',
          description: 'Velvet lipsticks, luminous glosses, silk foundations, compacts and curated makeup kits.',
          image: IMG.lipstick,
          subcategories: ['Lipsticks', 'Lip Gloss', 'Foundations', 'Compact Powders', 'Makeup Kits']
        },
        {
          id: 'cat-skincare',
          name: 'Skincare',
          description: 'Gentle botanical face washes, ceramide creams, saffron serums, SPF and clay masks.',
          image: IMG.serum,
          subcategories: ['Face Wash', 'Moisturizers', 'Serums', 'Sunscreens', 'Face Masks']
        },
        {
          id: 'cat-accessories',
          name: 'Beauty Accessories',
          description: 'Artisanal hair brushes, rose-gold makeup brushes and Korean hair accessories.',
          image: IMG.brushes,
          subcategories: ['Hair Brushes', 'Makeup Brushes', 'Korean Accessories']
        },
        {
          id: 'cat-gifts',
          name: 'Gift Sets',
          description: 'Velvet jewellery boxes, signature beauty hampers and celebration mini gift sets.',
          image: IMG.giftFlatlay,
          subcategories: ['Jewellery Boxes', 'Beauty Hampers', 'Mini Gift Sets']
        }
      ],

      products: [
        // JEWELLERY (5)
        {
          id: 'P-101', sku: 'JS-JW-001',
          name: 'Kundan Pearl Drop Earrings',
          category: 'Jewellery', subcategory: 'Earrings',
          price: 2450, comparePrice: 2950, stock: 18, rating: 4.9, soldCount: 42,
          featured: true, badge: 'Best Seller', isNew: false,
          variants: ['Antique Gold & Pearl', 'Rose Vermeil & Pearl'],
          image: IMG.earrings,
          description: 'Hand-set kundan polki stones suspended above lustrous freshwater pearl drops. Featherlight for effortless wear from intimate dinners to festive soirées.',
          highlights: ['18k micro-gold plated brass base', 'Hypoallergenic sterling posts', 'Handcrafted freshwater pearl drops', 'Presented in an ivory velvet pouch'],
          createdAt: monthsAgo(4, 5)
        },
        {
          id: 'P-102', sku: 'JS-JW-002',
          name: 'Aurelia Layered Gold Necklace',
          category: 'Jewellery', subcategory: 'Necklaces',
          price: 3890, comparePrice: 4490, stock: 12, rating: 4.8, soldCount: 31,
          featured: true, badge: 'New', isNew: true,
          variants: ['16" / 18" Adjustable', '18" / 20" Adjustable'],
          image: IMG.necklace,
          description: 'Two delicate liquid-gold chains intertwined with a minimalist coin pendant, crafted to frame silk sarees and modern tailored silhouettes alike.',
          highlights: ['Anti-tarnish PVD gold finish', 'Nickel & lead free', 'Secure lobster clasp with extender', 'Includes signature keepsake box'],
          createdAt: monthsAgo(0, 18)
        },
        {
          id: 'P-103', sku: 'JS-JW-003',
          name: 'Celeste Freshwater Pearl Bracelet',
          category: 'Jewellery', subcategory: 'Bracelets',
          price: 1850, comparePrice: 2200, stock: 22, rating: 4.7, soldCount: 27,
          featured: false, badge: '', isNew: false,
          variants: ['Small (6.5 in)', 'Medium (7.0 in)'],
          image: IMG.bracelet,
          description: 'A serene strand of baroque pearls paired with a brushed gold toggle clasp that adds luminous warmth to every gesture.',
          highlights: ['Natural freshwater cultured pearls', 'Satin-brushed gold toggle clasp', 'Gift-ready tissue & box wrapping'],
          createdAt: monthsAgo(3, 12)
        },
        {
          id: 'P-104', sku: 'JS-JW-004',
          name: 'Solitaire Rose Vermeil Ring',
          category: 'Jewellery', subcategory: 'Rings',
          price: 2190, comparePrice: 2650, stock: 9, rating: 4.9, soldCount: 38,
          featured: true, badge: 'Best Seller', isNew: false,
          variants: ['Size 6', 'Size 7', 'Size 8'],
          image: IMG.ring,
          description: 'An architectural oval-cut crystal cradled in a slender rose-vermeil band, delivering refined sparkle with understated Parisian poise.',
          highlights: ['High-clarity AAA cubic zirconia', 'Vermeil finish on 925 silver core', 'Comfort-fit interior band'],
          createdAt: monthsAgo(2, 10)
        },
        {
          id: 'P-105', sku: 'JS-JW-005',
          name: 'Maharani Bridal Kundan Set',
          category: 'Jewellery', subcategory: 'Jewellery Sets',
          price: 12450, comparePrice: 14900, stock: 4, rating: 5.0, soldCount: 16,
          featured: true, badge: 'Limited', isNew: true,
          variants: ['Ivory Pearl Edition', 'Blush Rose Edition'],
          image: IMG.jewelSet,
          description: 'Our signature heirloom choker and matching chandelier earrings embellished with hand-cut kundan work and delicate pearl tassels.',
          highlights: ['Complete bridal necklace + earrings set', 'Adjustable silk-dori back tie', 'Includes velvet heirloom display box', 'Complimentary insurance shipping'],
          createdAt: monthsAgo(0, 10)
        },

        // COSMETICS (5)
        {
          id: 'P-201', sku: 'JS-CS-001',
          name: 'Velvet Matte Silk Lipstick',
          category: 'Cosmetics', subcategory: 'Lipsticks',
          price: 980, comparePrice: 1200, stock: 34, rating: 4.9, soldCount: 64,
          featured: true, badge: 'Best Seller', isNew: false,
          variants: ['01 Rose Terracotta', '02 Nude Cashmere', '03 Bridal Crimson', '04 Blush Peony'],
          image: IMG.lipstick,
          description: 'Enriched with shea butter and rosehip oil, this feather-soft matte lipstick delivers one-swipe opulent pigment that never settles or dries.',
          highlights: ['Up to 10-hour comfortable wear', 'Infused with Vitamin E & rosehip', 'Magnetic champagne-gold casing', 'Cruelty-free & paraben-free'],
          createdAt: monthsAgo(5, 2)
        },
        {
          id: 'P-202', sku: 'JS-CS-002',
          name: 'Lumière Mirror-Shine Lip Gloss',
          category: 'Cosmetics', subcategory: 'Lip Gloss',
          price: 820, comparePrice: 950, stock: 29, rating: 4.7, soldCount: 41,
          featured: false, badge: 'New', isNew: true,
          variants: ['Petal Quartz', 'Honey Nectar', 'Spiced Fig'],
          image: IMG.cosmetics,
          description: 'A cushiony, non-sticky botanical gloss drenched in ultra-fine golden shimmer for glass-like radiance and deep hydration.',
          highlights: ['Hyaluronic plumping spheres', 'Subtle vanilla-rose aroma', 'Plush doe-foot applicator'],
          createdAt: monthsAgo(0, 21)
        },
        {
          id: 'P-203', sku: 'JS-CS-003',
          name: 'Silk Veil Luminous Foundation',
          category: 'Cosmetics', subcategory: 'Foundations',
          price: 1650, comparePrice: 1950, stock: 16, rating: 4.8, soldCount: 29,
          featured: true, badge: '', isNew: false,
          variants: ['110 Ivory Linen', '220 Warm Sand', '310 Golden Honey', '410 Amber Silk'],
          image: IMG.foundation,
          description: 'Weightless buildable coverage infused with niacinamide and squalane for a lit-from-within satin complexion tailored to warm undertones.',
          highlights: ['SPF 20 everyday UV shield', 'Humidity-resistant 12H finish', 'Non-comedogenic & dermatologist tested'],
          createdAt: monthsAgo(3, 19)
        },
        {
          id: 'P-204', sku: 'JS-CS-004',
          name: 'Cashmere Pressed Compact Powder',
          category: 'Cosmetics', subcategory: 'Compact Powders',
          price: 1120, comparePrice: 1350, stock: 25, rating: 4.6, soldCount: 23,
          featured: false, badge: '', isNew: false,
          variants: ['Translucent Fair', 'Warm Beige', 'Caramel Soft'],
          image: IMG.palette,
          description: 'Micro-milled blurring compact that softly sets makeup, diffuses shine, and leaves skin feeling like cashmere throughout the day.',
          highlights: ['Fine silk-mineral formula', 'Built-in vanity mirror & velvet puff', 'Zero flashback in photography'],
          createdAt: monthsAgo(4, 15)
        },
        {
          id: 'P-205', sku: 'JS-CS-005',
          name: 'Bridal Glamour Atelier Makeup Kit',
          category: 'Cosmetics', subcategory: 'Makeup Kits',
          price: 3490, comparePrice: 4200, stock: 11, rating: 4.9, soldCount: 22,
          featured: true, badge: 'Best Seller', isNew: true,
          variants: ['Classic Rose Edition', 'Champagne Gold Edition'],
          image: IMG.palette,
          description: 'An all-in-one vanity wardrobe featuring a 12-shade eyeshadow palette, blush duo, velvet matte lipstick, highlighter, and soft blending brush.',
          highlights: ['5 full-size boutique essentials', 'Travel-friendly magnetic palette', 'Ideal for bridal & festive gifting'],
          createdAt: monthsAgo(1, 5)
        },

        // SKINCARE (5)
        {
          id: 'P-301', sku: 'JS-SK-001',
          name: 'Rose & Lotus Gentle Gel Face Wash',
          category: 'Skincare', subcategory: 'Face Wash',
          price: 750, comparePrice: 890, stock: 40, rating: 4.8, soldCount: 51,
          featured: false, badge: '', isNew: false,
          variants: ['100 ml', '200 ml'],
          image: IMG.facewash,
          description: 'A pH-balanced botanical gel cleanser enriched with Damascus rose water and sacred lotus extract that lifts impurities without stripping moisture.',
          highlights: ['Sulfate-free creamy micro-foam', 'Calms sensitive & dry skin', 'Recyclable frosted glass pump'],
          createdAt: monthsAgo(4, 22)
        },
        {
          id: 'P-302', sku: 'JS-SK-002',
          name: 'Ceramide Cloud Barrier Moisturizer',
          category: 'Skincare', subcategory: 'Moisturizers',
          price: 1490, comparePrice: 1750, stock: 21, rating: 4.9, soldCount: 47,
          featured: true, badge: 'Best Seller', isNew: false,
          variants: ['50 g Jar', '100 g Refill'],
          image: IMG.moisturizer,
          description: 'A whipped, airy cream formulated with five essential ceramides, oat milk, and squalane to replenish and cocoon parched skin barriers.',
          highlights: ['72-hour supple hydration', 'Fragrance-free & gentle formula', 'Velvet matte-dewy finish under makeup'],
          createdAt: monthsAgo(2, 16)
        },
        {
          id: 'P-303', sku: 'JS-SK-003',
          name: 'Saffron & Vitamin C Radiance Serum',
          category: 'Skincare', subcategory: 'Serums',
          price: 1890, comparePrice: 2290, stock: 19, rating: 4.9, soldCount: 58,
          featured: true, badge: 'Best Seller', isNew: true,
          variants: ['30 ml Dropper', '50 ml Value'],
          image: IMG.serum,
          description: 'Kashmiri saffron filaments unite with 10% stabilized Vitamin C and licorice root to visibly brighten dullness and soften uneven tone.',
          highlights: ['Cold-infused Kashmiri saffron', 'Stable ethylated Vitamin C (10%)', 'Fast-absorbing silky amber serum'],
          createdAt: monthsAgo(0, 14)
        },
        {
          id: 'P-304', sku: 'JS-SK-004',
          name: 'Dewy Silk SPF 50+ PA++++ Sunscreen',
          category: 'Skincare', subcategory: 'Sunscreens',
          price: 920, comparePrice: 1090, stock: 27, rating: 4.8, soldCount: 39,
          featured: false, badge: 'New', isNew: true,
          variants: ['50 ml Tube'],
          image: IMG.skincareAlt,
          description: 'Featherlight Korean-inspired emulsion sunscreen offering broad-spectrum protection with zero white cast and a delicate satin glow.',
          highlights: ['New-gen UV filters + Centella', 'No white cast on deeper tones', 'Sweat & makeup friendly'],
          createdAt: monthsAgo(1, 2)
        },
        {
          id: 'P-305', sku: 'JS-SK-005',
          name: 'French Pink Clay Glow Face Mask',
          category: 'Skincare', subcategory: 'Face Masks',
          price: 1180, comparePrice: 1400, stock: 15, rating: 4.7, soldCount: 24,
          featured: false, badge: '', isNew: false,
          variants: ['75 g Glass Jar'],
          image: IMG.facemask,
          description: 'Soft mineral pink clay blended with hibiscus enzymes and chamomile to refine pores, gently exfoliate, and awaken rosy clarity in ten minutes.',
          highlights: ['Non-cracking creamy clay texture', 'Includes wooden spatula', 'Weekly spa ritual for all skin types'],
          createdAt: monthsAgo(3, 8)
        },

        // BEAUTY ACCESSORIES (5)
        {
          id: 'P-401', sku: 'JS-AC-001',
          name: 'Artisanal Beechwood Paddle Hair Brush',
          category: 'Beauty Accessories', subcategory: 'Hair Brushes',
          price: 890, comparePrice: 1100, stock: 23, rating: 4.7, soldCount: 21,
          featured: false, badge: '', isNew: false,
          variants: ['Natural Beechwood'],
          image: IMG.brushes,
          description: 'Smooth rounded wooden pins gently massage the scalp and glide through knots without static, leaving hair glossy and serene.',
          highlights: ['Sustainable European beechwood', 'Anti-static cushioned air pad', 'Ideal for thick & wavy hair'],
          createdAt: monthsAgo(3, 25)
        },
        {
          id: 'P-402', sku: 'JS-AC-002',
          name: 'Rose Gold 8-Piece Makeup Brush Set',
          category: 'Beauty Accessories', subcategory: 'Makeup Brushes',
          price: 2150, comparePrice: 2650, stock: 14, rating: 4.9, soldCount: 36,
          featured: true, badge: 'Best Seller', isNew: false,
          variants: ['Ivory & Rose Gold', 'Blush & Champagne'],
          image: IMG.cosmetics,
          description: 'Eight ultra-plush vegan taklon brushes weighted for balanced control — housed inside an embossed ivory leatherette travel roll.',
          highlights: ['8 face, eye & detail brushes', 'Cruelty-free dense synthetic bristles', 'Includes roll-up vanity pouch'],
          createdAt: monthsAgo(2, 3)
        },
        {
          id: 'P-403', sku: 'JS-AC-003',
          name: 'Seoul Pearl Acetate Claw Clip Duo',
          category: 'Beauty Accessories', subcategory: 'Korean Accessories',
          price: 680, comparePrice: 850, stock: 31, rating: 4.8, soldCount: 44,
          featured: false, badge: 'New', isNew: true,
          variants: ['Ivory & Champagne', 'Blush & Tortoise'],
          image: IMG.earrings,
          description: 'Curated from Seoul studios: glossy hand-polished cellulose acetate claw clips adorned with petite pearl inlays for effortless chic updos.',
          highlights: ['Set of 2 secure-grip hair claws', 'Snag-free rounded teeth', 'Lightweight all-day comfort'],
          createdAt: monthsAgo(0, 26)
        },
        {
          id: 'P-404', sku: 'JS-AC-004',
          name: 'Korean Silk Satin Scrunchie & Ribbon Set',
          category: 'Beauty Accessories', subcategory: 'Korean Accessories',
          price: 590, comparePrice: 750, stock: 5, rating: 4.8, soldCount: 33,
          featured: false, badge: 'Low Stock', isNew: false,
          variants: ['Ivory Blush Trio'],
          image: IMG.giftFlatlay,
          description: 'Mulberry-inspired satin scrunchies and a trailing bow ribbon that prevent creases and breakage while elevating minimalist ponytails.',
          highlights: ['3-piece curated ribbon set', 'Zero-pull gentle elastic core', 'Soft sheen in ivory, blush & sand'],
          createdAt: monthsAgo(2, 19)
        },
        {
          id: 'P-405', sku: 'JS-AC-005',
          name: 'Ceramic Round Styling Hair Brush',
          category: 'Beauty Accessories', subcategory: 'Hair Brushes',
          price: 1050, comparePrice: 1290, stock: 17, rating: 4.6, soldCount: 15,
          featured: false, badge: '', isNew: false,
          variants: ['43 mm Barrel', '32 mm Barrel'],
          image: IMG.brushes,
          description: 'Ionic ceramic barrel retains even warmth during blow-drying to create bouncy salon-smooth curls with reduced frizz.',
          highlights: ['Heat-resistant ergonomic handle', 'Ionic bristle technology', 'Effortless volume & shine'],
          createdAt: monthsAgo(4, 1)
        },

        // GIFT SETS (5)
        {
          id: 'P-501', sku: 'JS-GF-001',
          name: 'Heirloom Velvet Travel Jewellery Box',
          category: 'Gift Sets', subcategory: 'Jewellery Boxes',
          price: 1990, comparePrice: 2450, stock: 16, rating: 4.9, soldCount: 35,
          featured: true, badge: 'Best Seller', isNew: false,
          variants: ['Blush Pink Velvet', 'Warm Ivory Velvet'],
          image: IMG.giftFlatlay,
          description: 'Plush velvet keepsake case with a brushed gold zipper, ring rolls, necklace hooks, and removable earring dividers for serene travel.',
          highlights: ['Soft anti-tarnish velvet lining', 'Built-in vanity mirror', 'Compact cabin-bag dimensions'],
          createdAt: monthsAgo(3, 4)
        },
        {
          id: 'P-502', sku: 'JS-GF-002',
          name: 'Royal Ivory & Gold Beauty Hamper',
          category: 'Gift Sets', subcategory: 'Beauty Hampers',
          price: 4990, comparePrice: 5950, stock: 8, rating: 5.0, soldCount: 28,
          featured: true, badge: 'Limited', isNew: true,
          variants: ['Signature Celebration Box'],
          image: IMG.giftTable,
          description: 'Our grandest gift experience combining Saffron Radiance Serum, Velvet Matte Lipstick, Pearl Drop Earrings, and Seoul Claw Clip inside a gold-foil keepsake chest.',
          highlights: ['4 bestselling full-size treasures', 'Embossed ivory rigid gift hamper', 'Personalized calligraphy card included'],
          createdAt: monthsAgo(0, 8)
        },
        {
          id: 'P-503', sku: 'JS-GF-003',
          name: 'Blush Petals Mini Skincare Discovery Set',
          category: 'Gift Sets', subcategory: 'Mini Gift Sets',
          price: 1590, comparePrice: 1950, stock: 20, rating: 4.8, soldCount: 32,
          featured: false, badge: 'New', isNew: true,
          variants: ['4-Step Travel Ritual'],
          image: IMG.skincareAlt,
          description: 'Four travel-ready miniatures of our bestselling Rose Face Wash, Saffron Serum, Ceramide Cloud Cream, and Dewy SPF 50+.',
          highlights: ['Ideal starter or weekend travel kit', 'TSA-approved sizes', 'Ribbon-wrapped gift sleeve'],
          createdAt: monthsAgo(1, 12)
        },
        {
          id: 'P-504', sku: 'JS-GF-004',
          name: 'Celebration Keepsake Jewellery & Lip Duo',
          category: 'Gift Sets', subcategory: 'Mini Gift Sets',
          price: 2790, comparePrice: 3350, stock: 13, rating: 4.9, soldCount: 26,
          featured: false, badge: '', isNew: false,
          variants: ['Rose Terracotta Duo', 'Nude Cashmere Duo'],
          image: IMG.editorial,
          description: 'An effortlessly thoughtful gift pairing our Aurelia dainty pendant aesthetic with our iconic Velvet Matte Silk Lipstick in satin tissue.',
          highlights: ['Ready-to-gift boutique presentation', 'Complimentary message card', 'Saves 17% versus individual pieces'],
          createdAt: monthsAgo(2, 22)
        },
        {
          id: 'P-505', sku: 'JS-GF-005',
          name: 'Glass Lid Rosewood Jewellery Organizer',
          category: 'Gift Sets', subcategory: 'Jewellery Boxes',
          price: 3450, comparePrice: 3990, stock: 3, rating: 4.9, soldCount: 19,
          featured: false, badge: 'Low Stock', isNew: false,
          variants: ['Walnut & Ivory Suede', 'Champagne Oak'],
          image: IMG.jewelSet,
          description: 'A stately tabletop display organizer lined in champagne suede with a crystal-clear glass lid and brass clasp to showcase your finest pieces.',
          highlights: ['24 customizable compartments', 'Scratch-resistant beveled glass top', 'Timeless dressing-table centrepiece'],
          createdAt: monthsAgo(5, 10)
        }
      ],

      customers: [
        {
          id: 'CUST-1001',
          name: 'Ananya Nair',
          email: 'ananya@example.com',
          password: 'demo123',
          phone: '+91 98450 22190',
          preferences: 'Warm Gold · Dry-Sensitive Skin',
          joinedAt: monthsAgo(5, 4),
          addresses: [
            { id: 'ADDR-1', label: 'Home', fullName: 'Ananya Nair', phone: '+91 98450 22190', line1: '28 Indiranagar 12th Main, HAL 2nd Stage', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', isDefault: true },
            { id: 'ADDR-2', label: 'Office', fullName: 'Ananya Nair', phone: '+91 98450 22190', line1: 'Suite 404, Prestige Meridian, MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', isDefault: false }
          ]
        },
        {
          id: 'CUST-1002',
          name: 'Meera Rajesh',
          email: 'meera.rajesh@example.com',
          password: 'password123',
          phone: '+91 98401 77312',
          preferences: 'Botanical Skincare · Minimalist Gold',
          joinedAt: monthsAgo(4, 14),
          addresses: [
            { id: 'ADDR-3', label: 'Home', fullName: 'Meera Rajesh', phone: '+91 98401 77312', line1: '9 Boat Club Road, RA Puram', city: 'Chennai', state: 'Tamil Nadu', pincode: '600028', isDefault: true }
          ]
        },
        {
          id: 'CUST-1003',
          name: 'Kavya Sharma',
          email: 'kavya.sharma@example.com',
          password: 'password123',
          phone: '+91 97012 44890',
          preferences: 'Gift Hampers · Bridal Cosmetics',
          joinedAt: monthsAgo(3, 9),
          addresses: [
            { id: 'ADDR-4', label: 'Home', fullName: 'Kavya Sharma', phone: '+91 97012 44890', line1: 'Plot 64, Jubilee Hills Road No. 36', city: 'Hyderabad', state: 'Telangana', pincode: '500033', isDefault: true }
          ]
        },
        {
          id: 'CUST-1004',
          name: 'Divya Menon',
          email: 'divya.menon@example.com',
          password: 'password123',
          phone: '+91 98951 60214',
          preferences: 'Pearl Jewellery · Soft Rose Makeup',
          joinedAt: monthsAgo(2, 17),
          addresses: [
            { id: 'ADDR-5', label: 'Home', fullName: 'Divya Menon', phone: '+91 98951 60214', line1: '17 Panampilly Nagar Avenue', city: 'Kochi', state: 'Kerala', pincode: '682036', isDefault: true }
          ]
        },
        {
          id: 'CUST-1005',
          name: 'Roshni Kapoor',
          email: 'roshni.kapoor@example.com',
          password: 'password123',
          phone: '+91 98204 51923',
          preferences: 'Korean Accessories · Dewy Skincare',
          joinedAt: monthsAgo(1, 11),
          addresses: [
            { id: 'ADDR-6', label: 'Home', fullName: 'Roshni Kapoor', phone: '+91 98204 51923', line1: '12B Sea Face Promenade, Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050', isDefault: true }
          ]
        },
        {
          id: 'CUST-1006',
          name: 'Shruti Iyer',
          email: 'shruti.iyer@example.com',
          password: 'password123',
          phone: '+91 99102 88341',
          preferences: 'Everyday Luxe · Gift Sets',
          joinedAt: monthsAgo(0, 6),
          addresses: [
            { id: 'ADDR-7', label: 'Home', fullName: 'Shruti Iyer', phone: '+91 99102 88341', line1: '45 Golf Links, Central Delhi', city: 'New Delhi', state: 'Delhi', pincode: '110003', isDefault: true }
          ]
        }
      ],

      orders: [
        {
          id: 'JS-2601', customerId: 'CUST-1001', customerName: 'Ananya Nair', customerEmail: 'ananya@example.com',
          date: monthsAgo(5, 18), status: 'Delivered',
          items: [
            { productId: 'P-101', name: 'Kundan Pearl Drop Earrings', variant: 'Antique Gold & Pearl', price: 2450, qty: 1, image: IMG.earrings },
            { productId: 'P-201', name: 'Velvet Matte Silk Lipstick', variant: '01 Rose Terracotta', price: 980, qty: 1, image: IMG.lipstick }
          ],
          subtotal: 3430, discount: 0, shipping: 0, tax: 172, total: 3602,
          giftWrap: true, giftNote: 'Wrapped for festive season.',
          shippingAddress: { fullName: 'Ananya Nair', phone: '+91 98450 22190', line1: '28 Indiranagar 12th Main, HAL 2nd Stage', city: 'Bengaluru', state: 'Karnataka', pincode: '560038' }
        },
        {
          id: 'JS-2602', customerId: 'CUST-1002', customerName: 'Meera Rajesh', customerEmail: 'meera.rajesh@example.com',
          date: monthsAgo(4, 21), status: 'Delivered',
          items: [
            { productId: 'P-303', name: 'Saffron & Vitamin C Radiance Serum', variant: '30 ml Dropper', price: 1890, qty: 2, image: IMG.serum },
            { productId: 'P-302', name: 'Ceramide Cloud Barrier Moisturizer', variant: '50 g Jar', price: 1490, qty: 1, image: IMG.moisturizer }
          ],
          subtotal: 5270, discount: 527, shipping: 0, tax: 237, total: 4980,
          giftWrap: false, giftNote: '',
          shippingAddress: { fullName: 'Meera Rajesh', phone: '+91 98401 77312', line1: '9 Boat Club Road, RA Puram', city: 'Chennai', state: 'Tamil Nadu', pincode: '600028' }
        },
        {
          id: 'JS-2603', customerId: 'CUST-1003', customerName: 'Kavya Sharma', customerEmail: 'kavya.sharma@example.com',
          date: monthsAgo(3, 15), status: 'Delivered',
          items: [
            { productId: 'P-502', name: 'Royal Ivory & Gold Beauty Hamper', variant: 'Signature Celebration Box', price: 4990, qty: 1, image: IMG.giftTable }
          ],
          subtotal: 4990, discount: 0, shipping: 0, tax: 250, total: 5240,
          giftWrap: true, giftNote: 'Happy Anniversary, dear sister!',
          shippingAddress: { fullName: 'Kavya Sharma', phone: '+91 97012 44890', line1: 'Plot 64, Jubilee Hills Road No. 36', city: 'Hyderabad', state: 'Telangana', pincode: '500033' }
        },
        {
          id: 'JS-2604', customerId: 'CUST-1004', customerName: 'Divya Menon', customerEmail: 'divya.menon@example.com',
          date: monthsAgo(2, 20), status: 'Delivered',
          items: [
            { productId: 'P-105', name: 'Maharani Bridal Kundan Set', variant: 'Ivory Pearl Edition', price: 12450, qty: 1, image: IMG.jewelSet }
          ],
          subtotal: 12450, discount: 1245, shipping: 0, tax: 560, total: 11765,
          giftWrap: true, giftNote: 'Bridal trousseau — please include extra tissue.',
          shippingAddress: { fullName: 'Divya Menon', phone: '+91 98951 60214', line1: '17 Panampilly Nagar Avenue', city: 'Kochi', state: 'Kerala', pincode: '682036' }
        },
        {
          id: 'JS-2605', customerId: 'CUST-1001', customerName: 'Ananya Nair', customerEmail: 'ananya@example.com',
          date: monthsAgo(2, 26), status: 'Delivered',
          items: [
            { productId: 'P-402', name: 'Rose Gold 8-Piece Makeup Brush Set', variant: 'Ivory & Rose Gold', price: 2150, qty: 1, image: IMG.cosmetics },
            { productId: 'P-501', name: 'Heirloom Velvet Travel Jewellery Box', variant: 'Blush Pink Velvet', price: 1990, qty: 1, image: IMG.giftFlatlay }
          ],
          subtotal: 4140, discount: 0, shipping: 0, tax: 207, total: 4347,
          giftWrap: true, giftNote: '',
          shippingAddress: { fullName: 'Ananya Nair', phone: '+91 98450 22190', line1: '28 Indiranagar 12th Main, HAL 2nd Stage', city: 'Bengaluru', state: 'Karnataka', pincode: '560038' }
        },
        {
          id: 'JS-2606', customerId: 'CUST-1005', customerName: 'Roshni Kapoor', customerEmail: 'roshni.kapoor@example.com',
          date: monthsAgo(1, 16), status: 'Delivered',
          items: [
            { productId: 'P-403', name: 'Seoul Pearl Acetate Claw Clip Duo', variant: 'Ivory & Champagne', price: 680, qty: 2, image: IMG.earrings },
            { productId: 'P-304', name: 'Dewy Silk SPF 50+ PA++++ Sunscreen', variant: '50 ml Tube', price: 920, qty: 2, image: IMG.skincareAlt },
            { productId: 'P-202', name: 'Lumière Mirror-Shine Lip Gloss', variant: 'Petal Quartz', price: 820, qty: 1, image: IMG.cosmetics }
          ],
          subtotal: 4020, discount: 0, shipping: 0, tax: 201, total: 4221,
          giftWrap: false, giftNote: '',
          shippingAddress: { fullName: 'Roshni Kapoor', phone: '+91 98204 51923', line1: '12B Sea Face Promenade, Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' }
        },
        {
          id: 'JS-2607', customerId: 'CUST-1002', customerName: 'Meera Rajesh', customerEmail: 'meera.rajesh@example.com',
          date: monthsAgo(1, 24), status: 'Shipped',
          items: [
            { productId: 'P-102', name: 'Aurelia Layered Gold Necklace', variant: '16" / 18" Adjustable', price: 3890, qty: 1, image: IMG.necklace },
            { productId: 'P-201', name: 'Velvet Matte Silk Lipstick', variant: '02 Nude Cashmere', price: 980, qty: 1, image: IMG.lipstick }
          ],
          subtotal: 4870, discount: 0, shipping: 0, tax: 244, total: 5114,
          giftWrap: true, giftNote: '',
          shippingAddress: { fullName: 'Meera Rajesh', phone: '+91 98401 77312', line1: '9 Boat Club Road, RA Puram', city: 'Chennai', state: 'Tamil Nadu', pincode: '600028' }
        },
        {
          id: 'JS-2608', customerId: 'CUST-1001', customerName: 'Ananya Nair', customerEmail: 'ananya@example.com',
          date: monthsAgo(0, 12), status: 'Shipped',
          items: [
            { productId: 'P-303', name: 'Saffron & Vitamin C Radiance Serum', variant: '30 ml Dropper', price: 1890, qty: 1, image: IMG.serum },
            { productId: 'P-104', name: 'Solitaire Rose Vermeil Ring', variant: 'Size 7', price: 2190, qty: 1, image: IMG.ring }
          ],
          subtotal: 4080, discount: 0, shipping: 0, tax: 204, total: 4284,
          giftWrap: false, giftNote: '',
          shippingAddress: { fullName: 'Ananya Nair', phone: '+91 98450 22190', line1: '28 Indiranagar 12th Main, HAL 2nd Stage', city: 'Bengaluru', state: 'Karnataka', pincode: '560038' }
        },
        {
          id: 'JS-2609', customerId: 'CUST-1006', customerName: 'Shruti Iyer', customerEmail: 'shruti.iyer@example.com',
          date: monthsAgo(0, 22), status: 'Confirmed',
          items: [
            { productId: 'P-205', name: 'Bridal Glamour Atelier Makeup Kit', variant: 'Classic Rose Edition', price: 3490, qty: 1, image: IMG.palette },
            { productId: 'P-503', name: 'Blush Petals Mini Skincare Discovery Set', variant: '4-Step Travel Ritual', price: 1590, qty: 1, image: IMG.skincareAlt }
          ],
          subtotal: 5080, discount: 508, shipping: 0, tax: 229, total: 4801,
          giftWrap: true, giftNote: 'Congratulations on your engagement!',
          shippingAddress: { fullName: 'Shruti Iyer', phone: '+91 99102 88341', line1: '45 Golf Links, Central Delhi', city: 'New Delhi', state: 'Delhi', pincode: '110003' }
        },
        {
          id: 'JS-2610', customerId: 'CUST-1003', customerName: 'Kavya Sharma', customerEmail: 'kavya.sharma@example.com',
          date: monthsAgo(0, 27), status: 'Pending',
          items: [
            { productId: 'P-505', name: 'Glass Lid Rosewood Jewellery Organizer', variant: 'Walnut & Ivory Suede', price: 3450, qty: 1, image: IMG.jewelSet },
            { productId: 'P-103', name: 'Celeste Freshwater Pearl Bracelet', variant: 'Small (6.5 in)', price: 1850, qty: 1, image: IMG.bracelet }
          ],
          subtotal: 5300, discount: 0, shipping: 0, tax: 265, total: 5565,
          giftWrap: true, giftNote: 'Please dispatch in double protective wrapping.',
          shippingAddress: { fullName: 'Kavya Sharma', phone: '+91 97012 44890', line1: 'Plot 64, Jubilee Hills Road No. 36', city: 'Hyderabad', state: 'Telangana', pincode: '500033' }
        }
      ],

      enquiries: [
        {
          id: 'ENQ-101', customerId: 'CUST-1001',
          name: 'Ananya Nair', email: 'ananya@example.com', phone: '+91 98450 22190',
          subject: 'Bridal & Festive Gift Hampers',
          message: 'Would it be possible to curate 8 customized Royal Ivory hampers with personalized ribbon monograms for my cousin’s sangeet next month?',
          status: 'Resolved',
          reply: 'Delighted to help, Ananya! Our concierge can monogram satin ribbons for orders of 5+ hampers with 7 days notice. We have reserved ivory chests for your review.',
          date: monthsAgo(0, 9)
        },
        {
          id: 'ENQ-102', customerId: 'CUST-1004',
          name: 'Divya Menon', email: 'divya.menon@example.com', phone: '+91 98951 60214',
          subject: 'Skincare Consultation',
          message: 'Can I layer the Saffron & Vitamin C Serum with the Dewy Silk Sunscreen every morning for sensitive skin?',
          status: 'Open',
          reply: '',
          date: monthsAgo(0, 24)
        },
        {
          id: 'ENQ-103', customerId: null,
          name: 'Nandini Rao', email: 'nandini.rao@example.com', phone: '+91 98111 45009',
          subject: 'Product & Shade Guidance',
          message: 'Which Velvet Matte Silk Lipstick shade pairs best with warm medium undertones and a champagne silk saree?',
          status: 'Open',
          reply: '',
          date: monthsAgo(0, 26)
        }
      ]
    };
  }

  /* ------------------------------------------------------------------------
     3. RUNTIME STATE & LOCALSTORAGE HELPERS
     ------------------------------------------------------------------------ */
  let state = loadJSON(STORAGE_KEYS.state, null);
  if (!state || !Array.isArray(state.products) || !Array.isArray(state.categories)) {
    state = buildSeedState();
    saveJSON(STORAGE_KEYS.state, state);
  }

  let cart = loadJSON(STORAGE_KEYS.cart, []);
  let wishlist = loadJSON(STORAGE_KEYS.wishlist, []);
  let activePromo = loadJSON(STORAGE_KEYS.promo, null);
  let currentCustomerId = loadJSON(STORAGE_KEYS.customerSession, null);
  let adminLoggedIn = loadJSON(STORAGE_KEYS.adminSession, false);

  // Transient UI state
  let currentView = 'home';
  let currentAccountTab = 'overview';
  let currentAdminSection = 'overview';
  let shopFilter = { search: '', category: 'All', subcategory: 'All', price: 'all', sort: 'featured' };
  let adminProductFilter = { search: '', category: 'All', stock: 'all' };
  let adminOrderFilter = { search: '', status: 'All' };
  let adminCustomerSearch = '';

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      showToast('Storage quota reached. Try using smaller uploaded images.', 'error');
    }
  }

  const persistState = () => saveJSON(STORAGE_KEYS.state, state);
  const persistCart = () => saveJSON(STORAGE_KEYS.cart, cart);
  const persistWishlist = () => saveJSON(STORAGE_KEYS.wishlist, wishlist);

  /* ------------------------------------------------------------------------
     4. UTILITIES (Currency, Escaping, SVG Fallback, Toast)
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtPrice(num) {
    const cur = state.settings.currency || '₹';
    const val = Math.round(Number(num) || 0);
    return `${cur}${val.toLocaleString('en-IN')}`;
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function initials(name) {
    return String(name || 'JS')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w[0]?.toUpperCase() || '')
      .join('') || 'JS';
  }

  function getCurrentCustomer() {
    if (!currentCustomerId) return null;
    return state.customers.find(c => c.id === currentCustomerId) || null;
  }

  // Bespoke ivory/blush/gold SVG fallback illustration if remote photo is offline
  function makeFallbackSvg(category = 'JAYASHANKAR', label = '') {
    const palettes = {
      Jewellery: ['#FAF3E8', '#ECD8B7', '#9C7A42'],
      Cosmetics: ['#FAEDEA', '#EBC9C3', '#9A635E'],
      Skincare: ['#F1F3EE', '#DCE2D5', '#687660'],
      'Beauty Accessories': ['#F6EFE8', '#E6D6C4', '#8A7058'],
      'Gift Sets': ['#F7ECEB', '#E9D2CE', '#94723C']
    };
    const [bg1, bg2, stroke] = palettes[category] || ['#FAF7F2', '#EFE4D4', '#94723C'];
    const safeCat = esc(category).toUpperCase();
    const safeLbl = esc((label || 'Boutique Edition').slice(0, 26));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="700" fill="url(#g)"/>
      <rect x="28" y="28" width="544" height="644" fill="none" stroke="${stroke}" stroke-opacity="0.35" stroke-width="1.5"/>
      <polygon points="300,200 375,275 300,350 225,275" fill="none" stroke="${stroke}" stroke-width="2" opacity="0.7"/>
      <polygon points="300,224 351,275 300,326 249,275" fill="none" stroke="${stroke}" stroke-width="1.2" opacity="0.45"/>
      <circle cx="300" cy="275" r="7" fill="${stroke}" opacity="0.8"/>
      <text x="300" y="425" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="500" font-size="20" letter-spacing="5" fill="#231F1D">${safeCat}</text>
      <text x="300" y="462" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="300" font-size="13" letter-spacing="1.5" fill="#6D635B">${safeLbl}</text>
      <text x="300" y="618" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="500" font-size="12" letter-spacing="6" fill="${stroke}">JAYASHANKAR</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function attachImageFallbacks(root = document) {
    $$('img', root).forEach(img => {
      if (img.dataset.fbBound) return;
      img.dataset.fbBound = '1';
      img.addEventListener('error', () => {
        if (img.dataset.fbApplied) return;
        img.dataset.fbApplied = '1';
        img.src = makeFallbackSvg(img.dataset.fallbackCat || 'Boutique', img.dataset.fallbackLabel || img.alt);
      });
      // Handle images that already failed before the listener was attached
      if (img.complete && img.naturalWidth === 0) {
        img.dataset.fbApplied = '1';
        img.src = makeFallbackSvg(img.dataset.fallbackCat || 'Boutique', img.dataset.fallbackLabel || img.alt);
      }
    });
  }

  function showToast(message, type = 'info') {
    const container = $('#toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '!' : '';
    el.innerHTML = `${icon ? `<span style="font-weight:600;">${icon}</span>` : ''}<span>${esc(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = '0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     5. BRAND & SETTINGS SYNC
     ------------------------------------------------------------------------ */
  function syncBrandSettings() {
    const s = state.settings;
    document.title = `${s.brandName} — ${s.tagline}`;
    if ($('#header-brand-name')) $('#header-brand-name').textContent = s.brandName;
    if ($('#footer-brand-name')) $('#footer-brand-name').textContent = s.brandName;
    if ($('#footer-copy-brand')) $('#footer-copy-brand').textContent = s.brandName;
    if ($('#footer-tagline')) $('#footer-tagline').textContent = s.tagline;
    if ($('#announcement-text')) $('#announcement-text').textContent = s.announcement;
    if ($('#footer-address')) $('#footer-address').textContent = s.address;
    if ($('#footer-phone')) $('#footer-phone').textContent = s.phone;
    if ($('#footer-email')) $('#footer-email').textContent = s.email;
    if ($('#home-ig-handle')) $('#home-ig-handle').textContent = s.instagram;
    if ($('#admin-brand-label')) $('#admin-brand-label').textContent = s.brandName;
    if ($('#admin-topbar-email')) $('#admin-topbar-email').textContent = s.adminEmail;
    if ($('#footer-year')) $('#footer-year').textContent = String(new Date().getFullYear());
    if ($('#hero-product-count')) $('#hero-product-count').textContent = `${state.products.length}+`;
  }

  /* ------------------------------------------------------------------------
     6. SPA NAVIGATION ENGINE
     ------------------------------------------------------------------------ */
  function navigateTo(view, opts = {}) {
    closeAllDrawers();
    closeSearchOverlay();

    if (view === 'admin' && !adminLoggedIn) {
      view = 'admin-login';
    }

    currentView = view;

    const storefrontShell = $('#storefront-shell');
    const adminShell = $('#admin-shell');

    if (view === 'admin') {
      storefrontShell.hidden = true;
      adminShell.hidden = false;
      renderAdminShell();
      if (opts.adminSection) switchAdminSection(opts.adminSection);
      else switchAdminSection(currentAdminSection);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    adminShell.hidden = true;
    storefrontShell.hidden = false;

    $$('.page-view').forEach(sec => sec.classList.remove('active'));
    const target = $(`#view-${view}`);
    if (target) target.classList.add('active');

    // Update active nav highlight
    $$('.main-nav .nav-link').forEach(btn => {
      const match = btn.dataset.nav === view && (!btn.dataset.filterCat || (opts.filterCat === btn.dataset.filterCat));
      btn.classList.toggle('active', match && !(view === 'shop' && btn.dataset.filterCat && opts.filterCat !== btn.dataset.filterCat));
    });

    if (view === 'home') renderHomeView();
    if (view === 'shop') {
      if (opts.filterCat !== undefined) {
        shopFilter.category = opts.filterCat;
        shopFilter.subcategory = 'All';
      }
      if (opts.sort) shopFilter.sort = opts.sort;
      if (opts.search !== undefined) shopFilter.search = opts.search;
      renderShopView();
    }
    if (view === 'account') {
      if (opts.accountTab) currentAccountTab = opts.accountTab;
      renderAccountView();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     7. PRODUCT CARD COMPONENT (Shared across Home, Shop, Wishlist Tab)
     ------------------------------------------------------------------------ */
  function productCardHTML(p) {
    const wished = wishlist.includes(p.id);
    const out = p.stock <= 0;
    const low = p.stock > 0 && p.stock <= 5;
    let badgeHtml = '';
    if (out) badgeHtml = `<span class="prod-badge out">Out of Stock</span>`;
    else if (p.badge) {
      const cls = p.badge === 'Best Seller' || p.badge === 'Limited' ? 'gold' : 'blush';
      badgeHtml = `<span class="prod-badge ${cls}">${esc(p.badge)}</span>`;
    } else if (low) badgeHtml = `<span class="prod-badge blush">Only ${p.stock} Left</span>`;

    return `
      <article class="product-card" data-id="${esc(p.id)}">
        <div class="product-media" data-quickview="${esc(p.id)}">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"
               data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
          <div class="product-badges">${badgeHtml}</div>
          <button class="wish-toggle ${wished ? 'active' : ''}" data-wish="${esc(p.id)}"
                  aria-label="${wished ? 'Remove from wishlist' : 'Add to wishlist'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
            </svg>
          </button>
          <span class="quick-view-overlay">View Details</span>
        </div>
        <div class="product-body">
          <span class="product-cat-label">${esc(p.subcategory || p.category)}</span>
          <h3 class="product-name" data-quickview="${esc(p.id)}">${esc(p.name)}</h3>
          <div class="product-rating">
            ${'★'.repeat(Math.round(p.rating || 5))}
            <span>(${Number(p.rating || 4.8).toFixed(1)})</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">${fmtPrice(p.price)}</span>
            ${p.comparePrice && p.comparePrice > p.price ? `<span class="price-compare">${fmtPrice(p.comparePrice)}</span>` : ''}
          </div>
          <button class="btn-add-cart" data-add-cart="${esc(p.id)}" ${out ? 'disabled' : ''}>
            ${out ? 'Sold Out' : 'Add to Bag'}
          </button>
        </div>
      </article>`;
  }

  /* ------------------------------------------------------------------------
     8. HOME VIEW RENDERING
     ------------------------------------------------------------------------ */
  function renderHomeView() {
    syncBrandSettings();

    // Featured Collections
    const colGrid = $('#home-collections-grid');
    if (colGrid) {
      colGrid.innerHTML = state.categories.slice(0, 5).map(cat => {
        const count = state.products.filter(p => p.category === cat.name).length;
        return `
          <div class="collection-card" data-nav="shop" data-filter-cat="${esc(cat.name)}">
            <div class="collection-img-wrap">
              <img src="${esc(cat.image || IMG.necklace)}" alt="${esc(cat.name)}" loading="lazy"
                   data-fallback-cat="${esc(cat.name)}" data-fallback-label="${esc(cat.name)}" />
            </div>
            <div class="collection-info">
              <h3>${esc(cat.name)}</h3>
              <span>${count} ${count === 1 ? 'Piece' : 'Pieces'}</span>
            </div>
          </div>`;
      }).join('');
      attachImageFallbacks(colGrid);
    }

    // New Arrivals (newest 4)
    const newArrivals = [...state.products]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4);
    const naGrid = $('#home-new-arrivals');
    if (naGrid) {
      naGrid.innerHTML = newArrivals.map(productCardHTML).join('');
      attachImageFallbacks(naGrid);
    }

    // Best Sellers (top 4 by soldCount / featured)
    const bestSellers = [...state.products]
      .sort((a, b) => (b.featured - a.featured) || ((b.soldCount || 0) - (a.soldCount || 0)))
      .slice(0, 4);
    const bsGrid = $('#home-bestsellers');
    if (bsGrid) {
      bsGrid.innerHTML = bestSellers.map(productCardHTML).join('');
      attachImageFallbacks(bsGrid);
    }

    // Gift Collections (4 Gift Sets)
    const giftProducts = state.products.filter(p => p.category === 'Gift Sets').slice(0, 4);
    const giftGrid = $('#home-gift-products');
    if (giftGrid) {
      giftGrid.innerHTML = giftProducts.map(productCardHTML).join('');
      attachImageFallbacks(giftGrid);
    }

    // Instagram Showcase
    const igGrid = $('#home-instagram-grid');
    if (igGrid) {
      const igTiles = [
        { img: IMG.earrings, cap: 'Bridal Kundan Notes', cat: 'Jewellery' },
        { img: IMG.lipstick, cap: 'Rose Terracotta Swatch', cat: 'Cosmetics' },
        { img: IMG.serum, cap: 'Morning Saffron Ritual', cat: 'Skincare' },
        { img: IMG.giftFlatlay, cap: 'Unwrapping Elegance', cat: 'Gift Sets' },
        { img: IMG.ring, cap: 'Delicate Solitaires', cat: 'Jewellery' },
        { img: IMG.editorial, cap: 'Vanity Sanctuary', cat: 'Cosmetics' }
      ];
      igGrid.innerHTML = igTiles.map(t => `
        <div class="ig-tile" data-nav="shop" data-filter-cat="${esc(t.cat)}">
          <img src="${esc(t.img)}" alt="${esc(t.cap)}" loading="lazy"
               data-fallback-cat="${esc(t.cat)}" data-fallback-label="${esc(t.cap)}" />
          <div class="ig-tile-overlay">
            <span>${esc(t.cap)}</span>
          </div>
        </div>`).join('');
      attachImageFallbacks(igGrid);
    }

    attachImageFallbacks($('#view-home'));
  }

  /* ------------------------------------------------------------------------
     9. SHOP VIEW (Search, Category, Subcategory, Price Filter, Sort)
     ------------------------------------------------------------------------ */
  function renderShopView() {
    const searchInput = $('#shop-search-input');
    const searchClear = $('#shop-search-clear');
    const priceSelect = $('#shop-price-filter');
    const sortSelect = $('#shop-sort-select');

    if (searchInput && searchInput.value !== shopFilter.search) searchInput.value = shopFilter.search;
    if (searchClear) searchClear.hidden = !shopFilter.search;
    if (priceSelect) priceSelect.value = shopFilter.price;
    if (sortSelect) sortSelect.value = shopFilter.sort;

    // Heading updates dynamically
    const heading = $('#shop-heading');
    if (heading) {
      heading.textContent = shopFilter.category === 'All' ? 'All Collections' : shopFilter.category;
    }

    // Category Pills
    const catPillsEl = $('#shop-category-pills');
    const allCats = ['All', ...state.categories.map(c => c.name)];
    catPillsEl.innerHTML = allCats.map(name => `
      <button class="filter-pill ${shopFilter.category === name ? 'active' : ''}" data-shop-cat="${esc(name)}">
        ${esc(name === 'All' ? 'All Categories' : name)}
      </button>`).join('');

    // Subcategory Pills
    const subPillsEl = $('#shop-subcategory-pills');
    const activeCatObj = state.categories.find(c => c.name === shopFilter.category);
    if (activeCatObj && activeCatObj.subcategories && activeCatObj.subcategories.length) {
      subPillsEl.hidden = false;
      const subs = ['All', ...activeCatObj.subcategories];
      subPillsEl.innerHTML = subs.map(sub => `
        <button class="filter-subpill ${shopFilter.subcategory === sub ? 'active' : ''}" data-shop-sub="${esc(sub)}">
          ${esc(sub === 'All' ? `All ${activeCatObj.name}` : sub)}
        </button>`).join('');
    } else {
      subPillsEl.hidden = true;
      subPillsEl.innerHTML = '';
    }

    // Apply filters
    const q = shopFilter.search.trim().toLowerCase();
    let list = state.products.filter(p => {
      if (shopFilter.category !== 'All' && p.category !== shopFilter.category) return false;
      if (shopFilter.subcategory !== 'All' && p.subcategory !== shopFilter.subcategory) return false;
      if (shopFilter.price !== 'all') {
        const [min, max] = shopFilter.price.split('-').map(Number);
        if (p.price < min || p.price > max) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.category} ${p.subcategory} ${p.description} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Apply sorting
    switch (shopFilter.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'newest': list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
      case 'rating': list.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.soldCount || 0) - (a.soldCount || 0)); break;
      case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: list.sort((a, b) => (b.featured - a.featured) || ((b.soldCount || 0) - (a.soldCount || 0)));
    }

    const hasFilters = shopFilter.search || shopFilter.category !== 'All' || shopFilter.subcategory !== 'All' || shopFilter.price !== 'all';
    $('#shop-results-count').textContent = `Showing ${list.length} of ${state.products.length} pieces`;
    $('#shop-reset-filters').hidden = !hasFilters;

    const grid = $('#shop-products-grid');
    const empty = $('#shop-empty-state');
    if (list.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
    } else {
      empty.hidden = true;
      grid.innerHTML = list.map(productCardHTML).join('');
      attachImageFallbacks(grid);
    }
  }

  /* ------------------------------------------------------------------------
     10. HEADER SEARCH OVERLAY
     ------------------------------------------------------------------------ */
  function openSearchOverlay() {
    $('#search-overlay').classList.add('open');
    $('#search-overlay').setAttribute('aria-hidden', 'false');
    setTimeout(() => $('#global-search-input').focus(), 80);
    renderGlobalSearchResults('');
  }

  function closeSearchOverlay() {
    $('#search-overlay').classList.remove('open');
    $('#search-overlay').setAttribute('aria-hidden', 'true');
  }

  function renderGlobalSearchResults(query) {
    const box = $('#global-search-results');
    const q = query.trim().toLowerCase();
    const matches = (q
      ? state.products.filter(p => `${p.name} ${p.category} ${p.subcategory}`.toLowerCase().includes(q))
      : state.products.filter(p => p.featured)
    ).slice(0, 6);

    if (matches.length === 0) {
      box.innerHTML = `<p style="color:var(--muted);font-size:0.88rem;padding:8px 0;">No products found for “${esc(query)}”.</p>`;
      return;
    }
    box.innerHTML = matches.map(p => `
      <button class="search-hit" data-quickview="${esc(p.id)}">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
        <div class="search-hit-meta">
          <strong>${esc(p.name)}</strong>
          <span>${esc(p.subcategory)} · ${fmtPrice(p.price)}</span>
        </div>
      </button>`).join('');
    attachImageFallbacks(box);
  }

  /* ------------------------------------------------------------------------
     11. MODAL SYSTEM
     ------------------------------------------------------------------------ */
  function openModal(html, size = '') {
    const dialog = $('#modal-dialog');
    dialog.className = `modal-dialog ${size}`.trim();
    $('#modal-content').innerHTML = html;
    $('#modal-backdrop').classList.add('open');
    $('#modal-backdrop').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    attachImageFallbacks(dialog);
  }

  function closeModal() {
    $('#modal-backdrop').classList.remove('open');
    $('#modal-backdrop').setAttribute('aria-hidden', 'true');
    if (!$('#cart-drawer').classList.contains('open') && !$('#wishlist-drawer').classList.contains('open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  /* ------------------------------------------------------------------------
     12. PRODUCT DETAILS MODAL
     ------------------------------------------------------------------------ */
  function openProductDetail(productId) {
    closeSearchOverlay();
    const p = state.products.find(x => x.id === productId);
    if (!p) return;

    const wished = wishlist.includes(p.id);
    const variants = Array.isArray(p.variants) && p.variants.length ? p.variants : ['Standard Edition'];
    let selectedVariant = variants[0];
    let qty = 1;

    const stockClass = p.stock <= 0 ? 'out' : p.stock <= 5 ? 'low' : 'in';
    const stockText = p.stock <= 0
      ? 'Currently out of stock'
      : p.stock <= 5
        ? `Only ${p.stock} left in boutique — order soon`
        : `In stock (${p.stock} available) · Complimentary gift wrapping`;

    const related = state.products
      .filter(x => x.id !== p.id && x.category === p.category)
      .slice(0, 4);

    openModal(`
      <div class="product-detail-grid">
        <div class="pd-image-wrap">
          <img src="${esc(p.image)}" alt="${esc(p.name)}"
               data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
        </div>
        <div>
          <div class="pd-meta-line">${esc(p.category)} / ${esc(p.subcategory)} &nbsp;·&nbsp; SKU: ${esc(p.sku || p.id)}</div>
          <h2 class="pd-title">${esc(p.name)}</h2>
          <div class="product-rating">
            ${'★'.repeat(Math.round(p.rating || 5))}
            <span>${Number(p.rating || 4.8).toFixed(1)} · ${p.soldCount || 12} patrons love this</span>
          </div>
          <div class="pd-price-block">
            <span class="price-current">${fmtPrice(p.price)}</span>
            ${p.comparePrice && p.comparePrice > p.price ? `<span class="price-compare">${fmtPrice(p.comparePrice)}</span>` : ''}
          </div>
          <p class="stock-note ${stockClass}">${stockText}</p>
          <p class="pd-desc">${esc(p.description)}</p>
          ${p.highlights && p.highlights.length ? `
            <ul class="pd-highlights">
              ${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}
            </ul>` : ''}
          <div style="margin-bottom:8px;font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--muted);">
            Select Option
          </div>
          <div class="variant-pills" id="pd-variants">
            ${variants.map((v, i) => `<button type="button" class="variant-pill ${i === 0 ? 'active' : ''}" data-variant="${esc(v)}">${esc(v)}</button>`).join('')}
          </div>
          <div class="pd-actions-row">
            <div class="qty-control">
              <button type="button" id="pd-qty-minus" aria-label="Decrease">−</button>
              <span id="pd-qty-val">1</span>
              <button type="button" id="pd-qty-plus" aria-label="Increase">+</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex:1;" id="pd-add-btn" ${p.stock <= 0 ? 'disabled' : ''}>
              ${p.stock <= 0 ? 'Out of Stock' : 'Add to Shopping Bag'}
            </button>
            <button type="button" class="icon-btn" id="pd-wish-btn" aria-label="Toggle wishlist"
                    style="border:1px solid var(--beige-border);color:${wished ? '#B45A5A' : 'var(--ink)'};">
              <svg viewBox="0 0 24 24" fill="${wished ? '#C96B6B' : 'none'}" stroke="currentColor" stroke-width="1.6">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      ${related.length ? `
        <div style="margin-top:34px;padding-top:24px;border-top:1px solid var(--beige-border);">
          <h3 style="font-size:1.45rem;margin-bottom:14px;">Pairs Beautifully With</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px;">
            ${related.map(r => `
              <button type="button" data-quickview="${esc(r.id)}" style="text-align:left;background:var(--ivory);border:1px solid var(--beige-border);border-radius:var(--radius-xs);overflow:hidden;">
                <img src="${esc(r.image)}" alt="${esc(r.name)}" style="width:100%;height:130px;object-fit:cover;"
                     data-fallback-cat="${esc(r.category)}" data-fallback-label="${esc(r.name)}" />
                <div style="padding:10px;">
                  <div style="font-family:var(--font-serif);font-size:0.98rem;line-height:1.2;">${esc(r.name)}</div>
                  <div style="font-size:0.8rem;color:var(--gold-dark);margin-top:3px;">${fmtPrice(r.price)}</div>
                </div>
              </button>`).join('')}
          </div>
        </div>` : ''}
    `, 'wide');

    $$('#pd-variants .variant-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#pd-variants .variant-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedVariant = btn.dataset.variant;
      });
    });

    $('#pd-qty-minus')?.addEventListener('click', () => {
      if (qty > 1) { qty--; $('#pd-qty-val').textContent = qty; }
    });
    $('#pd-qty-plus')?.addEventListener('click', () => {
      if (qty < p.stock) { qty++; $('#pd-qty-val').textContent = qty; }
      else showToast(`Maximum available stock is ${p.stock}`, 'info');
    });
    $('#pd-add-btn')?.addEventListener('click', () => {
      addToCart(p.id, qty, selectedVariant);
      closeModal();
      openDrawer('cart');
    });
    $('#pd-wish-btn')?.addEventListener('click', () => {
      toggleWishlist(p.id);
      const nowWished = wishlist.includes(p.id);
      const svg = $('#pd-wish-btn svg');
      if (svg) svg.setAttribute('fill', nowWished ? '#C96B6B' : 'none');
      $('#pd-wish-btn').style.color = nowWished ? '#B45A5A' : 'var(--ink)';
    });
  }

  /* ------------------------------------------------------------------------
     13. DRAWERS: CART, WISHLIST, MOBILE NAV
     ------------------------------------------------------------------------ */
  function openDrawer(type) {
    closeAllDrawers();
    $('#drawer-overlay').classList.add('open');
    document.body.classList.add('no-scroll');
    if (type === 'cart') {
      renderCartDrawer();
      $('#cart-drawer').classList.add('open');
    } else if (type === 'wishlist') {
      renderWishlistDrawer();
      $('#wishlist-drawer').classList.add('open');
    } else if (type === 'mobile-nav') {
      $('#mobile-nav-drawer').classList.add('open');
    }
  }

  function closeAllDrawers() {
    $('#drawer-overlay')?.classList.remove('open');
    $('#mobile-nav-overlay')?.classList.remove('open');
    $('#cart-drawer')?.classList.remove('open');
    $('#wishlist-drawer')?.classList.remove('open');
    $('#mobile-nav-drawer')?.classList.remove('open');
    if (!$('#modal-backdrop')?.classList.contains('open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  function updateHeaderBadges() {
    const cartTotalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const cBadge = $('#cart-count');
    if (cBadge) {
      cBadge.textContent = cartTotalQty;
      cBadge.classList.toggle('empty', cartTotalQty === 0);
    }
    const wBadge = $('#wishlist-count');
    if (wBadge) {
      wBadge.textContent = wishlist.length;
      wBadge.classList.toggle('empty', wishlist.length === 0);
    }
  }

  function addToCart(productId, qty = 1, variant = null) {
    const p = state.products.find(x => x.id === productId);
    if (!p) return;
    if (p.stock <= 0) {
      showToast('This piece is currently out of stock.', 'error');
      return;
    }
    const chosenVariant = variant || (p.variants && p.variants[0]) || 'Standard Edition';
    const existing = cart.find(i => i.productId === productId && i.variant === chosenVariant);
    const totalInCartForProduct = cart.filter(i => i.productId === productId).reduce((s, i) => s + i.qty, 0);

    if (totalInCartForProduct + qty > p.stock) {
      showToast(`Only ${p.stock} unit(s) of ${p.name} available.`, 'error');
      return;
    }

    if (existing) existing.qty += qty;
    else cart.push({ productId, variant: chosenVariant, qty });

    persistCart();
    updateHeaderBadges();
    showToast(`Added ${p.name} to your bag`, 'success');
    if ($('#cart-drawer').classList.contains('open')) renderCartDrawer();
  }

  function calcCartTotals() {
    const s = state.settings;
    let subtotal = 0;
    const validItems = [];
    cart.forEach(item => {
      const p = state.products.find(x => x.id === item.productId);
      if (p) {
        const lineTotal = p.price * item.qty;
        subtotal += lineTotal;
        validItems.push({ ...item, product: p, lineTotal });
      }
    });

    const discount = activePromo && activePromo.code === s.promoCode
      ? Math.round(subtotal * ((s.promoDiscountPercent || 10) / 100))
      : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const threshold = Number(s.freeShippingThreshold) || 2500;
    const shipping = subtotal === 0 || afterDiscount >= threshold ? 0 : (Number(s.shippingFee) || 149);
    const taxRate = Number(s.taxRate) || 0;
    const tax = Math.round(afterDiscount * (taxRate / 100));
    const total = afterDiscount + shipping + tax;

    return { items: validItems, subtotal, discount, shipping, tax, taxRate, total, threshold };
  }

  function renderCartDrawer() {
    const calc = calcCartTotals();
    const body = $('#cart-drawer-body');
    const footer = $('#cart-drawer-footer');
    const shipBar = $('#cart-shipping-bar');
    const totalQty = calc.items.reduce((s, i) => s + i.qty, 0);
    $('#cart-drawer-sub').textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;

    if (calc.items.length === 0) {
      shipBar.hidden = true;
      footer.hidden = true;
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="empty-icon">◇</div>
          <h4>Your bag is serene and empty</h4>
          <p>Explore our curated jewellery, velvet lipsticks, botanical skincare, and bespoke gift hampers.</p>
          <button class="btn btn-primary" data-close-go-shop>Explore Collection</button>
        </div>`;
      return;
    }

    shipBar.hidden = false;
    footer.hidden = false;

    const afterDiscount = calc.subtotal - calc.discount;
    const rem = Math.max(0, calc.threshold - afterDiscount);
    const pct = Math.min(100, (afterDiscount / Math.max(1, calc.threshold)) * 100);
    $('#cart-shipping-msg').textContent = rem === 0
      ? 'You have unlocked complimentary boutique shipping!'
      : `Add ${fmtPrice(rem)} more for complimentary shipping.`;
    $('#cart-shipping-fill').style.width = `${pct}%`;

    body.innerHTML = calc.items.map(i => `
      <div class="drawer-item">
        <img src="${esc(i.product.image)}" alt="${esc(i.product.name)}"
             data-fallback-cat="${esc(i.product.category)}" data-fallback-label="${esc(i.product.name)}" />
        <div class="drawer-item-info">
          <h4>${esc(i.product.name)}</h4>
          <div class="drawer-item-meta">${esc(i.variant)}</div>
          <div class="drawer-item-price">${fmtPrice(i.lineTotal)}</div>
          <div class="drawer-item-actions">
            <div class="qty-control">
              <button data-cart-dec="${esc(i.productId)}" data-variant="${esc(i.variant)}">−</button>
              <span>${i.qty}</span>
              <button data-cart-inc="${esc(i.productId)}" data-variant="${esc(i.variant)}">+</button>
            </div>
            <button class="remove-link" data-cart-rm="${esc(i.productId)}" data-variant="${esc(i.variant)}">Remove</button>
          </div>
        </div>
      </div>`).join('');
    attachImageFallbacks(body);

    $('#cart-subtotal').textContent = fmtPrice(calc.subtotal);
    const discRow = $('#cart-discount-row');
    if (calc.discount > 0) {
      discRow.hidden = false;
      $('#cart-discount').textContent = `-${fmtPrice(calc.discount)}`;
    } else {
      discRow.hidden = true;
    }
    $('#cart-shipping').textContent = calc.shipping === 0 ? 'Complimentary' : fmtPrice(calc.shipping);
    $('#cart-tax-label').textContent = `GST (${calc.taxRate}%)`;
    $('#cart-tax').textContent = fmtPrice(calc.tax);
    $('#cart-grand-total').textContent = fmtPrice(calc.total);

    const promoApplied = $('#promo-applied-msg');
    if (activePromo && activePromo.code === state.settings.promoCode) {
      promoApplied.hidden = false;
      promoApplied.innerHTML = `<span>Code <strong>${esc(activePromo.code)}</strong> applied (${state.settings.promoDiscountPercent}% off)</span>
        <button type="button" id="remove-promo-btn" style="font-weight:600;text-decoration:underline;">Remove</button>`;
      $('#remove-promo-btn')?.addEventListener('click', () => {
        activePromo = null;
        saveJSON(STORAGE_KEYS.promo, null);
        renderCartDrawer();
        showToast('Promo code removed', 'info');
      });
    } else {
      promoApplied.hidden = true;
    }
  }

  function toggleWishlist(productId) {
    const idx = wishlist.indexOf(productId);
    const p = state.products.find(x => x.id === productId);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      showToast(`Removed ${p?.name || 'item'} from wishlist`, 'info');
    } else {
      wishlist.push(productId);
      showToast(`Saved ${p?.name || 'item'} to wishlist`, 'success');
    }
    persistWishlist();
    updateHeaderBadges();
    // Sync heart buttons visibly in DOM
    $$(`[data-wish="${productId}"]`).forEach(btn => btn.classList.toggle('active', wishlist.includes(productId)));
    if ($('#wishlist-drawer').classList.contains('open')) renderWishlistDrawer();
    // Sync account wishlist tab cleanly if user is viewing it
    if (currentView === 'account' && currentAccountTab === 'wishlist') renderAccountTab('wishlist');
  }

  function renderWishlistDrawer() {
    const body = $('#wishlist-drawer-body');
    const footer = $('#wishlist-drawer-footer');
    const items = wishlist.map(id => state.products.find(p => p.id === id)).filter(Boolean);
    $('#wishlist-drawer-sub').textContent = `${items.length} ${items.length === 1 ? 'saved piece' : 'saved pieces'}`;

    if (items.length === 0) {
      footer.hidden = true;
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="empty-icon">♡</div>
          <h4>No saved favourites yet</h4>
          <p>Tap the heart icon on any jewellery, cosmetic, or skincare piece to curate your personal wishlist.</p>
          <button class="btn btn-outline" data-close-go-shop>Discover Boutique</button>
        </div>`;
      return;
    }
    footer.hidden = false;
    body.innerHTML = items.map(p => `
      <div class="drawer-item">
        <img src="${esc(p.image)}" alt="${esc(p.name)}"
             data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
        <div class="drawer-item-info">
          <h4>${esc(p.name)}</h4>
          <div class="drawer-item-meta">${esc(p.subcategory)}</div>
          <div class="drawer-item-price">${fmtPrice(p.price)}</div>
          <div class="drawer-item-actions">
            <button class="btn btn-primary btn-sm" data-wish-to-cart="${esc(p.id)}" ${p.stock <= 0 ? 'disabled' : ''}>
              ${p.stock <= 0 ? 'Sold Out' : 'Move to Bag'}
            </button>
            <button class="remove-link" data-wish-rm="${esc(p.id)}">Remove</button>
          </div>
        </div>
      </div>`).join('');
    attachImageFallbacks(body);
  }

  /* ------------------------------------------------------------------------
     14. CHECKOUT MODAL (No Payment Gateway Integration)
     ------------------------------------------------------------------------ */
  function openCheckoutModal() {
    const calc = calcCartTotals();
    if (calc.items.length === 0) {
      showToast('Your shopping bag is empty.', 'info');
      return;
    }
    closeAllDrawers();

    const cust = getCurrentCustomer();
    const defAddr = cust?.addresses?.find(a => a.isDefault) || cust?.addresses?.[0] || null;

    openModal(`
      <p class="eyebrow">Express Boutique Checkout</p>
      <h2 style="font-size:2rem;margin-bottom:6px;">Delivery Details</h2>
      <p class="form-intro">Complete your reservation details below. Every order is dispatched with complimentary ivory gift wrapping.</p>

      <div class="checkout-grid">
        <form id="checkout-form" novalidate>
          ${cust && cust.addresses?.length ? `
            <div class="form-field">
              <label for="co-saved-addr">Use Saved Address</label>
              <select id="co-saved-addr">
                ${cust.addresses.map(a => `<option value="${esc(a.id)}" ${a.id === defAddr?.id ? 'selected' : ''}>${esc(a.label)} — ${esc(a.line1)}, ${esc(a.city)}</option>`).join('')}
                <option value="new">+ Enter a new delivery address</option>
              </select>
            </div>` : ''}
          <div class="form-row-2">
            <div class="form-field">
              <label for="co-name">Full Name *</label>
              <input type="text" id="co-name" required value="${esc(defAddr?.fullName || cust?.name || '')}" placeholder="Your full name" />
            </div>
            <div class="form-field">
              <label for="co-phone">Phone Number *</label>
              <input type="tel" id="co-phone" required value="${esc(defAddr?.phone || cust?.phone || '')}" placeholder="+91 98765 43210" />
            </div>
          </div>
          <div class="form-field">
            <label for="co-email">Email Address *</label>
            <input type="email" id="co-email" required value="${esc(cust?.email || '')}" placeholder="you@example.com" />
          </div>
          <div class="form-field">
            <label for="co-line1">Street Address / Apartment *</label>
            <input type="text" id="co-line1" required value="${esc(defAddr?.line1 || '')}" placeholder="House no., street, landmark" />
          </div>
          <div class="form-row-3">
            <div class="form-field">
              <label for="co-city">City *</label>
              <input type="text" id="co-city" required value="${esc(defAddr?.city || '')}" placeholder="City" />
            </div>
            <div class="form-field">
              <label for="co-state">State *</label>
              <input type="text" id="co-state" required value="${esc(defAddr?.state || '')}" placeholder="State" />
            </div>
            <div class="form-field">
              <label for="co-pin">PIN Code *</label>
              <input type="text" id="co-pin" required value="${esc(defAddr?.pincode || '')}" placeholder="560001" />
            </div>
          </div>
          <div class="form-field">
            <label class="checkbox-label">
              <input type="checkbox" id="co-giftwrap" checked />
              <span>Include complimentary satin ribbon &amp; keepsake gift wrapping</span>
            </label>
          </div>
          <div class="form-field">
            <label for="co-giftnote">Handwritten Note / Delivery Instructions</label>
            <textarea id="co-giftnote" rows="2" placeholder="Optional message card or delivery preference..."></textarea>
          </div>
          <div class="payment-notice">
            <strong>Boutique Order Reservation (No Online Payment):</strong> No card details are required. Orders are placed as <em>Pay on Delivery / Boutique Confirmation</em> for demonstration.
          </div>
          <button type="submit" class="btn btn-primary btn-block" style="margin-top:16px;">
            Place Order · ${fmtPrice(calc.total)}
          </button>
        </form>

        <div class="checkout-summary-box">
          <h3 style="font-size:1.35rem;margin-bottom:4px;">Order Summary</h3>
          <span style="font-size:0.78rem;color:var(--muted);">${calc.items.reduce((s, i) => s + i.qty, 0)} curated item(s)</span>
          <div class="checkout-items-list">
            ${calc.items.map(i => `
              <div class="checkout-mini-item">
                <img src="${esc(i.product.image)}" alt="${esc(i.product.name)}"
                     data-fallback-cat="${esc(i.product.category)}" data-fallback-label="${esc(i.product.name)}" />
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(i.product.name)}</div>
                  <div style="font-size:0.74rem;color:var(--muted);">${esc(i.variant)} × ${i.qty}</div>
                </div>
                <strong>${fmtPrice(i.lineTotal)}</strong>
              </div>`).join('')}
          </div>
          <div class="totals-list" style="margin-bottom:0;">
            <div class="total-row"><span>Subtotal</span><strong>${fmtPrice(calc.subtotal)}</strong></div>
            ${calc.discount > 0 ? `<div class="total-row"><span>Promo (${esc(activePromo?.code)})</span><strong>-${fmtPrice(calc.discount)}</strong></div>` : ''}
            <div class="total-row"><span>Shipping</span><strong>${calc.shipping === 0 ? 'Complimentary' : fmtPrice(calc.shipping)}</strong></div>
            <div class="total-row"><span>GST (${calc.taxRate}%)</span><strong>${fmtPrice(calc.tax)}</strong></div>
            <div class="total-row grand-total"><span>Total Payable</span><strong>${fmtPrice(calc.total)}</strong></div>
          </div>
        </div>
      </div>
    `, 'wide');

    // Saved address quick-fill
    $('#co-saved-addr')?.addEventListener('change', e => {
      const val = e.target.value;
      if (val === 'new') {
        $('#co-line1').value = ''; $('#co-city').value = ''; $('#co-state').value = ''; $('#co-pin').value = '';
        return;
      }
      const addr = cust?.addresses?.find(a => a.id === val);
      if (addr) {
        $('#co-name').value = addr.fullName;
        $('#co-phone').value = addr.phone;
        $('#co-line1').value = addr.line1;
        $('#co-city').value = addr.city;
        $('#co-state').value = addr.state;
        $('#co-pin').value = addr.pincode;
      }
    });

    // Submit checkout
    $('#checkout-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#co-name').value.trim();
      const phone = $('#co-phone').value.trim();
      const email = $('#co-email').value.trim();
      const line1 = $('#co-line1').value.trim();
      const city = $('#co-city').value.trim();
      const st = $('#co-state').value.trim();
      const pin = $('#co-pin').value.trim();

      if (!name || !phone || !email || !line1 || !city || !st || !pin) {
        showToast('Please complete all required delivery fields.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      const fresh = calcCartTotals();
      const nextNum = state.orders.reduce((max, o) => {
        const m = parseInt(String(o.id).replace(/\D/g, ''), 10) || 2600;
        return Math.max(max, m);
      }, 2610) + 1;

      const orderId = `JS-${nextNum}`;
      const newOrder = {
        id: orderId,
        customerId: cust?.id || null,
        customerName: name,
        customerEmail: email,
        date: new Date().toISOString(),
        status: 'Pending',
        items: fresh.items.map(i => ({
          productId: i.productId,
          name: i.product.name,
          variant: i.variant,
          price: i.product.price,
          qty: i.qty,
          image: i.product.image
        })),
        subtotal: fresh.subtotal,
        discount: fresh.discount,
        shipping: fresh.shipping,
        tax: fresh.tax,
        total: fresh.total,
        giftWrap: $('#co-giftwrap').checked,
        giftNote: $('#co-giftnote').value.trim(),
        shippingAddress: { fullName: name, phone, line1, city, state: st, pincode: pin }
      };

      // Decrement stock & increment soldCount
      fresh.items.forEach(i => {
        const prod = state.products.find(p => p.id === i.productId);
        if (prod) {
          prod.stock = Math.max(0, prod.stock - i.qty);
          prod.soldCount = (prod.soldCount || 0) + i.qty;
        }
      });

      state.orders.unshift(newOrder);
      persistState();

      // Clear cart & promo
      cart = [];
      activePromo = null;
      persistCart();
      saveJSON(STORAGE_KEYS.promo, null);
      updateHeaderBadges();
      if (currentView === 'shop') renderShopView();
      if (currentView === 'home') renderHomeView();

      showToast(`Order ${orderId} placed successfully!`, 'success');

      openModal(`
        <div class="confirm-box">
          <div class="confirm-icon">✓</div>
          <p class="eyebrow">Thank You for Your Patronage</p>
          <h2>Your Order Is Confirmed</h2>
          <p style="color:var(--muted);max-width:420px;margin:0 auto;">
            We have received your boutique reservation for <strong>${esc(name)}</strong>. Our atelier will carefully wrap and prepare your treasures for dispatch.
          </p>
          <div class="confirm-order-pill">Order ID: ${esc(orderId)} · ${fmtPrice(newOrder.total)}</div>
          <p style="font-size:0.82rem;color:var(--subtle);margin-bottom:22px;">
            Current Status: <span class="status-pill pending">Pending</span> &nbsp;·&nbsp; Confirmation sent to ${esc(email)}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
            ${cust ? `<button class="btn btn-primary" id="cf-track-btn">Track in My Orders</button>` : ''}
            <button class="btn btn-outline" id="cf-shop-btn">Continue Shopping</button>
          </div>
        </div>
      `, 'narrow');

      $('#cf-track-btn')?.addEventListener('click', () => {
        closeModal();
        navigateTo('account', { accountTab: 'orders' });
      });
      $('#cf-shop-btn')?.addEventListener('click', () => {
        closeModal();
        navigateTo('shop', { filterCat: 'All' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     15. CUSTOMER MANAGEMENT (CRM) — ACCOUNT VIEW
     ------------------------------------------------------------------------ */
  function renderAccountView() {
    const cust = getCurrentCustomer();
    const authPanel = $('#account-auth-panel');
    const dashPanel = $('#account-dashboard-panel');

    if (!cust) {
      authPanel.hidden = false;
      dashPanel.hidden = true;
      $('#account-hero-title').textContent = 'Clientele Account';
      return;
    }

    authPanel.hidden = true;
    dashPanel.hidden = false;
    $('#account-hero-title').textContent = `Welcome, ${cust.name.split(' ')[0]}`;
    $('#acct-avatar').textContent = initials(cust.name);
    $('#acct-user-name').textContent = cust.name;
    $('#acct-user-email').textContent = cust.email;

    $$('.account-nav-btn[data-account-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.accountTab === currentAccountTab);
    });
    renderAccountTab(currentAccountTab);
  }

  function orderStatusStepper(status) {
    if (status === 'Cancelled') {
      return `<div style="padding:10px 14px;background:var(--danger-bg);color:var(--danger);border-radius:var(--radius-xs);font-size:0.82rem;margin:12px 0;">This order has been cancelled.</div>`;
    }
    const steps = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];
    const idx = Math.max(0, steps.indexOf(status));
    return `
      <div class="status-stepper">
        ${steps.map((s, i) => {
          const cls = i < idx ? 'done' : i === idx ? 'active' : '';
          return `
            <div class="status-step ${cls}">
              <div class="step-dot">${i < idx ? '✓' : i + 1}</div>
              <span>${s}</span>
            </div>`;
        }).join('')}
      </div>`;
  }

  function renderAccountTab(tab) {
    const cust = getCurrentCustomer();
    if (!cust) return;
    currentAccountTab = tab;

    $$('.account-tab-pane').forEach(p => p.classList.remove('active'));
    const pane = $(`#acct-tab-${tab}`);
    if (!pane) return;
    pane.classList.add('active');

    const myOrders = state.orders.filter(o => o.customerId === cust.id || o.customerEmail.toLowerCase() === cust.email.toLowerCase());
    const totalSpend = myOrders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);

    if (tab === 'overview') {
      pane.innerHTML = `
        <div class="panel-heading"><h2>Patron Overview</h2><button class="btn btn-outline btn-sm" data-nav="shop">Shop Boutique</button></div>
        <div class="mini-stats-grid">
          <div class="mini-stat-card"><span>Total Orders</span><strong>${myOrders.length}</strong></div>
          <div class="mini-stat-card"><span>Total Spend</span><strong>${fmtPrice(totalSpend)}</strong></div>
          <div class="mini-stat-card"><span>Saved Addresses</span><strong>${cust.addresses?.length || 0}</strong></div>
          <div class="mini-stat-card"><span>Wishlist Items</span><strong>${wishlist.length}</strong></div>
        </div>
        <div class="card">
          <div class="panel-card-head">
            <h3>Recent Order</h3>
            <button class="text-link-btn small" data-jump-acct="orders">View All Orders →</button>
          </div>
          ${myOrders.length ? `
            <div class="order-card-head" style="border:none;margin:0;padding:0;">
              <div>
                <span class="order-id-label">${esc(myOrders[0].id)}</span>
                <span class="order-date-label">${fmtDate(myOrders[0].date)} · ${fmtPrice(myOrders[0].total)}</span>
              </div>
              <span class="status-pill ${myOrders[0].status.toLowerCase()}">${esc(myOrders[0].status)}</span>
            </div>
            ${orderStatusStepper(myOrders[0].status)}
          ` : `<p style="color:var(--muted);font-size:0.9rem;">You haven’t placed an order yet. Discover our curated collections whenever you’re ready.</p>`}
        </div>`;
      $('[data-jump-acct]', pane)?.addEventListener('click', () => {
        currentAccountTab = 'orders';
        renderAccountView();
      });
    }

    if (tab === 'profile') {
      pane.innerHTML = `
        <div class="panel-heading"><h2>Edit Profile</h2></div>
        <div class="card">
          <form id="edit-profile-form" novalidate>
            <div class="form-row-2">
              <div class="form-field"><label>Full Name</label><input type="text" id="ep-name" required value="${esc(cust.name)}" /></div>
              <div class="form-field"><label>Phone Number</label><input type="tel" id="ep-phone" required value="${esc(cust.phone || '')}" /></div>
            </div>
            <div class="form-row-2">
              <div class="form-field"><label>Email Address</label><input type="email" id="ep-email" required value="${esc(cust.email)}" /></div>
              <div class="form-field"><label>Style &amp; Skin Preferences</label><input type="text" id="ep-pref" value="${esc(cust.preferences || '')}" placeholder="e.g. Gold Jewellery · Sensitive Skin" /></div>
            </div>
            <hr style="border:none;border-top:1px solid var(--beige-border);margin:20px 0;" />
            <div class="form-field"><label>New Password (leave blank to keep current)</label><input type="password" id="ep-pass" placeholder="Min. 6 characters" /></div>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </form>
        </div>`;
      $('#edit-profile-form').addEventListener('submit', e => {
        e.preventDefault();
        const name = $('#ep-name').value.trim();
        const email = $('#ep-email').value.trim();
        const phone = $('#ep-phone').value.trim();
        const pass = $('#ep-pass').value;
        if (!name || !email) { showToast('Name and email are required.', 'error'); return; }
        if (pass && pass.length < 6) { showToast('New password must be at least 6 characters.', 'error'); return; }
        cust.name = name; cust.email = email; cust.phone = phone; cust.preferences = $('#ep-pref').value.trim();
        if (pass) cust.password = pass;
        persistState();
        renderAccountView();
        showToast('Your profile has been updated.', 'success');
      });
    }

    if (tab === 'addresses') {
      const addrs = cust.addresses || [];
      pane.innerHTML = `
        <div class="panel-heading">
          <h2>Delivery Addresses</h2>
          <button class="btn btn-primary btn-sm" id="add-addr-btn">+ Add Address</button>
        </div>
        ${addrs.length === 0 ? `<div class="empty-state"><div class="empty-icon">⌂</div><h3>No saved addresses</h3><p>Save your home or office address for effortless checkout.</p></div>` : `
          <div class="address-grid">
            ${addrs.map(a => `
              <div class="address-card ${a.isDefault ? 'default' : ''}">
                <h4>${esc(a.label)} ${a.isDefault ? `<span class="prod-badge gold" style="font-size:0.56rem;">Default</span>` : ''}</h4>
                <p><strong>${esc(a.fullName)}</strong><br/>${esc(a.line1)}<br/>${esc(a.city)}, ${esc(a.state)} — ${esc(a.pincode)}<br/>${esc(a.phone)}</p>
                <div class="address-actions">
                  ${!a.isDefault ? `<button class="text-link-btn small" data-addr-def="${esc(a.id)}">Set Default</button>` : ''}
                  <button class="text-link-btn small" data-addr-edit="${esc(a.id)}">Edit</button>
                  <button class="remove-link" data-addr-del="${esc(a.id)}">Delete</button>
                </div>
              </div>`).join('')}
          </div>`}`;

      $('#add-addr-btn')?.addEventListener('click', () => openAddressModal(null));
      $$('[data-addr-def]', pane).forEach(b => b.addEventListener('click', () => {
        cust.addresses.forEach(a => a.isDefault = a.id === b.dataset.addrDef);
        persistState(); renderAccountTab('addresses'); showToast('Default address updated.', 'success');
      }));
      $$('[data-addr-edit]', pane).forEach(b => b.addEventListener('click', () => {
        openAddressModal(cust.addresses.find(a => a.id === b.dataset.addrEdit));
      }));
      $$('[data-addr-del]', pane).forEach(b => b.addEventListener('click', () => {
        cust.addresses = cust.addresses.filter(a => a.id !== b.dataset.addrDel);
        if (cust.addresses.length && !cust.addresses.some(a => a.isDefault)) cust.addresses[0].isDefault = true;
        persistState(); renderAccountTab('addresses'); showToast('Address removed.', 'info');
      }));
    }

    if (tab === 'orders') {
      pane.innerHTML = `
        <div class="panel-heading"><h2>Orders &amp; Tracking</h2></div>
        ${myOrders.length === 0 ? `
          <div class="empty-state"><div class="empty-icon">◇</div><h3>No orders yet</h3><p>Your boutique orders and live dispatch tracking will appear here.</p><button class="btn btn-primary" data-nav="shop">Start Shopping</button></div>
        ` : myOrders.map(o => `
          <div class="order-card">
            <div class="order-card-head">
              <div>
                <span class="order-id-label">Order ${esc(o.id)}</span>
                <span class="order-date-label">${fmtDate(o.date)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px;">
                <strong>${fmtPrice(o.total)}</strong>
                <span class="status-pill ${o.status.toLowerCase()}">${esc(o.status)}</span>
              </div>
            </div>
            ${orderStatusStepper(o.status)}
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
              ${o.items.map(i => `
                <div style="display:flex;align-items:center;gap:10px;background:var(--ivory);padding:8px 12px;border-radius:var(--radius-xs);border:1px solid var(--beige-border);">
                  <img src="${esc(i.image)}" alt="${esc(i.name)}" style="width:42px;height:42px;object-fit:cover;border-radius:4px;"
                       data-fallback-cat="Boutique" data-fallback-label="${esc(i.name)}" />
                  <div style="font-size:0.82rem;"><strong>${esc(i.name)}</strong><div style="color:var(--muted);">${esc(i.variant)} · Qty ${i.qty} · ${fmtPrice(i.price)}</div></div>
                </div>`).join('')}
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-top:10px;border-top:1px solid var(--ivory-deep);font-size:0.8rem;color:var(--muted);">
              <span>Deliver to: ${esc(o.shippingAddress?.line1)}, ${esc(o.shippingAddress?.city)}</span>
              <button class="btn btn-outline btn-sm" data-reorder="${esc(o.id)}">Reorder Items</button>
            </div>
          </div>`).join('')}`;
      attachImageFallbacks(pane);
      $$('[data-reorder]', pane).forEach(b => b.addEventListener('click', () => {
        const ord = myOrders.find(o => o.id === b.dataset.reorder);
        if (!ord) return;
        let added = 0;
        ord.items.forEach(i => {
          const p = state.products.find(x => x.id === i.productId);
          if (p && p.stock > 0) { addToCart(p.id, 1, i.variant); added++; }
        });
        if (added) openDrawer('cart');
        else showToast('Items from this order are currently unavailable.', 'info');
      }));
    }

    if (tab === 'history') {
      const rows = [];
      myOrders.forEach(o => o.items.forEach(i => rows.push({ orderId: o.id, date: o.date, status: o.status, ...i })));
      pane.innerHTML = `
        <div class="panel-heading"><h2>Purchase History</h2><span style="font-size:0.86rem;color:var(--muted);">Lifetime Spend: <strong>${fmtPrice(totalSpend)}</strong></span></div>
        <div class="card">
          ${rows.length === 0 ? `<p style="color:var(--muted);">No purchased items yet.</p>` : `
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Item</th><th>Order</th><th>Date</th><th>Qty</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  ${rows.map(r => `
                    <tr>
                      <td><strong>${esc(r.name)}</strong><div style="font-size:0.74rem;color:var(--muted);">${esc(r.variant)}</div></td>
                      <td>${esc(r.orderId)}</td>
                      <td>${fmtDate(r.date)}</td>
                      <td>${r.qty}</td>
                      <td><strong>${fmtPrice(r.price * r.qty)}</strong></td>
                      <td><span class="status-pill ${r.status.toLowerCase()}">${esc(r.status)}</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>`}
        </div>`;
    }

    if (tab === 'wishlist') {
      const items = wishlist.map(id => state.products.find(p => p.id === id)).filter(Boolean);
      pane.innerHTML = `
        <div class="panel-heading"><h2>My Wishlist (${items.length})</h2></div>
        ${items.length === 0 ? `<div class="empty-state"><div class="empty-icon">♡</div><h3>Your wishlist is empty</h3><p>Save your favourite pieces while browsing the boutique.</p><button class="btn btn-primary" data-nav="shop">Explore Shop</button></div>` : `
          <div class="products-grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));">
            ${items.map(productCardHTML).join('')}
          </div>`}`;
      attachImageFallbacks(pane);
    }

    if (tab === 'enquiries') {
      const myEnq = state.enquiries.filter(e => e.customerId === cust.id || e.email.toLowerCase() === cust.email.toLowerCase());
      pane.innerHTML = `
        <div class="panel-heading"><h2>Enquiries &amp; Concierge Support</h2></div>
        <div class="card" style="margin-bottom:20px;">
          <h3 style="font-size:1.35rem;margin-bottom:14px;">Send a New Enquiry</h3>
          <form id="acct-enquiry-form" novalidate>
            <div class="form-field"><label>Subject</label>
              <select id="aeq-subject">
                <option>Product &amp; Shade Guidance</option>
                <option>Bridal &amp; Festive Gift Hampers</option>
                <option>Order Status &amp; Delivery</option>
                <option>Skincare Consultation</option>
                <option>General Enquiry</option>
              </select>
            </div>
            <div class="form-field"><label>Message</label><textarea id="aeq-msg" rows="3" required placeholder="How may our concierge assist you today?"></textarea></div>
            <button type="submit" class="btn btn-primary btn-sm">Submit Enquiry</button>
          </form>
        </div>
        <div class="card">
          <h3 style="font-size:1.35rem;margin-bottom:14px;">Your Previous Enquiries</h3>
          ${myEnq.length === 0 ? `<p style="color:var(--muted);font-size:0.9rem;">No enquiries submitted yet.</p>` : myEnq.map(en => `
            <div style="padding:14px 0;border-bottom:1px solid var(--ivory-deep);">
              <div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:4px;">
                <strong>${esc(en.subject)}</strong>
                <span class="status-pill ${en.status.toLowerCase()}">${esc(en.status)}</span>
              </div>
              <p style="font-size:0.86rem;color:var(--ink-soft);margin-bottom:6px;">${esc(en.message)}</p>
              <span style="font-size:0.74rem;color:var(--subtle);">${fmtDate(en.date)}</span>
              ${en.reply ? `<div style="margin-top:8px;padding:10px 14px;background:var(--ivory);border-left:2px solid var(--gold);font-size:0.84rem;color:var(--ink-soft);"><strong>Concierge Reply:</strong> ${esc(en.reply)}</div>` : ''}
            </div>`).join('')}
        </div>`;
      $('#acct-enquiry-form').addEventListener('submit', e => {
        e.preventDefault();
        const msg = $('#aeq-msg').value.trim();
        if (!msg) { showToast('Please enter your message.', 'error'); return; }
        state.enquiries.unshift({
          id: `ENQ-${Math.floor(100 + Math.random() * 900)}`,
          customerId: cust.id, name: cust.name, email: cust.email, phone: cust.phone,
          subject: $('#aeq-subject').value, message: msg, status: 'Open', reply: '', date: new Date().toISOString()
        });
        persistState();
        showToast('Your enquiry has been sent to our concierge.', 'success');
        renderAccountTab('enquiries');
      });
    }
  }

  function openAddressModal(existing) {
    const cust = getCurrentCustomer();
    if (!cust) return;
    openModal(`
      <p class="eyebrow">Delivery Directory</p>
      <h2 style="font-size:1.8rem;margin-bottom:16px;">${existing ? 'Edit Address' : 'Add New Address'}</h2>
      <form id="addr-modal-form" novalidate>
        <div class="form-row-2">
          <div class="form-field"><label>Label</label><input type="text" id="am-label" required value="${esc(existing?.label || 'Home')}" placeholder="Home / Office" /></div>
          <div class="form-field"><label>Recipient Name</label><input type="text" id="am-name" required value="${esc(existing?.fullName || cust.name)}" /></div>
        </div>
        <div class="form-field"><label>Phone Number</label><input type="tel" id="am-phone" required value="${esc(existing?.phone || cust.phone || '')}" /></div>
        <div class="form-field"><label>Address Line</label><input type="text" id="am-line1" required value="${esc(existing?.line1 || '')}" placeholder="Flat, street, landmark" /></div>
        <div class="form-row-3">
          <div class="form-field"><label>City</label><input type="text" id="am-city" required value="${esc(existing?.city || '')}" /></div>
          <div class="form-field"><label>State</label><input type="text" id="am-state" required value="${esc(existing?.state || '')}" /></div>
          <div class="form-field"><label>PIN Code</label><input type="text" id="am-pin" required value="${esc(existing?.pincode || '')}" /></div>
        </div>
        <div class="form-field"><label class="checkbox-label"><input type="checkbox" id="am-def" ${existing?.isDefault || !cust.addresses?.length ? 'checked' : ''} /><span>Set as default delivery address</span></label></div>
        <button type="submit" class="btn btn-primary btn-block">${existing ? 'Save Address' : 'Add Address'}</button>
      </form>
    `, 'narrow');

    $('#addr-modal-form').addEventListener('submit', e => {
      e.preventDefault();
      const obj = {
        id: existing?.id || `ADDR-${Date.now()}`,
        label: $('#am-label').value.trim() || 'Home',
        fullName: $('#am-name').value.trim(),
        phone: $('#am-phone').value.trim(),
        line1: $('#am-line1').value.trim(),
        city: $('#am-city').value.trim(),
        state: $('#am-state').value.trim(),
        pincode: $('#am-pin').value.trim(),
        isDefault: $('#am-def').checked
      };
      if (!obj.fullName || !obj.line1 || !obj.city || !obj.state || !obj.pincode) {
        showToast('Please fill all required address fields.', 'error'); return;
      }
      if (!cust.addresses) cust.addresses = [];
      if (obj.isDefault) cust.addresses.forEach(a => a.isDefault = false);
      if (existing) {
        const idx = cust.addresses.findIndex(a => a.id === existing.id);
        if (idx > -1) cust.addresses[idx] = obj;
      } else {
        cust.addresses.push(obj);
      }
      if (!cust.addresses.some(a => a.isDefault)) cust.addresses[0].isDefault = true;
      persistState();
      closeModal();
      renderAccountTab('addresses');
      showToast('Address saved.', 'success');
    });
  }

  /* ------------------------------------------------------------------------
     16. ADMIN DASHBOARD — SHELL & ANALYTICS HELPERS
     ------------------------------------------------------------------------ */
  function renderAdminShell() {
    syncBrandSettings();
    const pendingCount = state.orders.filter(o => o.status === 'Pending').length;
    const badge = $('#admin-pending-badge');
    if (badge) {
      badge.textContent = pendingCount;
      badge.hidden = pendingCount === 0;
    }
    if ($('#admin-current-date')) {
      $('#admin-current-date').textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    }
  }

  function switchAdminSection(sec) {
    currentAdminSection = sec;
    $$('.admin-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.adminSection === sec));
    $$('.admin-section').forEach(el => el.classList.remove('active'));
    $(`#admin-sec-${sec}`)?.classList.add('active');

    const titles = {
      overview: 'Dashboard Overview',
      products: 'Product Management',
      categories: 'Category Management',
      customers: 'Customer Management',
      orders: 'Order Management',
      insights: 'Shop Insights & Analytics',
      settings: 'Boutique Settings'
    };
    $('#admin-page-title').textContent = titles[sec] || 'Dashboard';

    // Close mobile sidebar if open
    $('#admin-sidebar').classList.remove('open');
    $('#admin-sidebar-overlay').classList.remove('open');

    renderAdminShell();
    if (sec === 'overview') renderAdminOverview();
    if (sec === 'products') renderAdminProducts();
    if (sec === 'categories') renderAdminCategories();
    if (sec === 'customers') renderAdminCustomers();
    if (sec === 'orders') renderAdminOrders();
    if (sec === 'insights') renderAdminInsights();
    if (sec === 'settings') renderAdminSettings();
  }

  function getMonthlySeries(numMonths = 6) {
    const now = new Date();
    const buckets = [];
    for (let i = numMonths - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      buckets.push({
        key: `${d.getFullYear()}-${d.getMonth()}`,
        label: d.toLocaleDateString('en-IN', { month: 'short' }),
        revenue: 0,
        orders: 0,
        customers: 0
      });
    }
    state.orders.forEach(o => {
      if (o.status === 'Cancelled') return;
      const d = new Date(o.date);
      const b = buckets.find(x => x.key === `${d.getFullYear()}-${d.getMonth()}`);
      if (b) { b.revenue += o.total; b.orders += 1; }
    });
    state.customers.forEach(c => {
      const d = new Date(c.joinedAt);
      const b = buckets.find(x => x.key === `${d.getFullYear()}-${d.getMonth()}`);
      if (b) b.customers += 1;
    });
    return buckets;
  }

  /* ------------------------------------------------------------------------
     17. CUSTOM RETINA CANVAS CHARTS (Zero external chart libraries)
     ------------------------------------------------------------------------ */
  function setupCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(260, rect.width);
    const h = Math.max(180, rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawBarLineChart(canvas, labels, barValues, lineValues, barLabel = 'Revenue') {
    if (!canvas) return;
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = { top: 24, right: 36, bottom: 34, left: 56 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;

    const maxBar = Math.max(1000, ...barValues) * 1.18;
    const maxLine = Math.max(2, ...(lineValues || [1])) * 1.3;

    ctx.clearRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = '#EFE6D8';
    ctx.lineWidth = 1;
    ctx.font = '11px Montserrat, sans-serif';
    ctx.fillStyle = '#8C8179';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (ch / 4) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      const val = Math.round(maxBar * (1 - i / 4));
      const short = val >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k` : `${val}`;
      ctx.fillText(barLabel === 'Revenue' ? `${state.settings.currency}${short}` : short, pad.left - 8, y + 4);
    }

    // Bars
    const step = cw / Math.max(1, labels.length);
    const bw = Math.min(44, step * 0.52);
    labels.forEach((lbl, i) => {
      const x = pad.left + step * i + (step - bw) / 2;
      const bh = (barValues[i] / maxBar) * ch;
      const y = pad.top + ch - bh;

      const grad = ctx.createLinearGradient(0, y, 0, pad.top + ch);
      grad.addColorStop(0, '#B69257');
      grad.addColorStop(1, '#E6D4B5');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, y, bw, bh, [5, 5, 0, 0]) : ctx.rect(x, y, bw, bh);
      ctx.fill();

      // Label
      ctx.fillStyle = '#70665F';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, pad.left + step * i + step / 2, h - 12);
    });

    // Optional overlay line
    if (lineValues && lineValues.length) {
      ctx.strokeStyle = '#231F1D';
      ctx.lineWidth = 2;
      ctx.beginPath();
      lineValues.forEach((v, i) => {
        const px = pad.left + step * i + step / 2;
        const py = pad.top + ch - (v / maxLine) * ch;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      lineValues.forEach((v, i) => {
        const px = pad.left + step * i + step / 2;
        const py = pad.top + ch - (v / maxLine) * ch;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#231F1D';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }
  }

  function drawAreaChart(canvas, labels, values) {
    if (!canvas) return;
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = { top: 22, right: 20, bottom: 32, left: 38 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;
    const maxVal = Math.max(2, ...values) * 1.25;

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#EFE6D8';
    ctx.font = '11px Montserrat, sans-serif';
    ctx.fillStyle = '#8C8179';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 3; i++) {
      const y = pad.top + (ch / 3) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillText(Math.round(maxVal * (1 - i / 3)), pad.left - 8, y + 4);
    }

    const step = cw / Math.max(1, labels.length - 1);
    const pts = values.map((v, i) => ({
      x: pad.left + step * i,
      y: pad.top + ch - (v / maxVal) * ch
    }));

    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
    grad.addColorStop(0, 'rgba(235, 213, 208, 0.7)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.top + ch);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, pad.top + ch);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#9E6E68';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.stroke();

    pts.forEach((p, i) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#9E6E68';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#70665F';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], p.x, h - 10);
    });
  }

  function drawDonutChart(canvas, entries) {
    if (!canvas) return;
    const size = 180;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2, cy = size / 2, r = 68, lw = 24;
    const total = entries.reduce((s, e) => s + e.value, 0) || 1;
    let angle = -Math.PI / 2;

    ctx.clearRect(0, 0, size, size);
    entries.forEach(e => {
      const slice = (e.value / total) * Math.PI * 2;
      ctx.strokeStyle = e.color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(cx, cy, r, angle, angle + slice);
      ctx.stroke();
      angle += slice;
    });

    ctx.fillStyle = '#231F1D';
    ctx.font = '600 15px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(fmtPrice(total), cx, cy + 3);
    ctx.fillStyle = '#8C8179';
    ctx.font = '9.5px Montserrat, sans-serif';
    ctx.fillText('TOTAL SALES', cx, cy + 18);
  }

  /* ------------------------------------------------------------------------
     18. ADMIN SECTION: OVERVIEW
     ------------------------------------------------------------------------ */
  function renderAdminOverview() {
    const el = $('#admin-sec-overview');
    const validOrders = state.orders.filter(o => o.status !== 'Cancelled');
    const totalRev = validOrders.reduce((s, o) => s + o.total, 0);
    const pending = state.orders.filter(o => o.status === 'Pending').length;
    const lowStock = state.products.filter(p => p.stock <= 5);
    const openEnq = state.enquiries.filter(e => e.status === 'Open').length;

    const recentOrders = [...state.orders].slice(0, 6);
    const topProducts = [...state.products].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0)).slice(0, 5);

    el.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Total Products</span>
          <strong class="kpi-value">${state.products.length}</strong>
          <span class="kpi-foot ${lowStock.length ? 'warn' : ''}">${lowStock.length} low / out of stock</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Total Customers</span>
          <strong class="kpi-value">${state.customers.length}</strong>
          <span class="kpi-foot">${openEnq} open enquiry(s)</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Total Orders</span>
          <strong class="kpi-value">${state.orders.length}</strong>
          <span class="kpi-foot">Revenue: ${fmtPrice(totalRev)}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Pending Orders</span>
          <strong class="kpi-value">${pending}</strong>
          <span class="kpi-foot ${pending ? 'warn' : ''}">${pending ? 'Awaiting confirmation' : 'All caught up'}</span>
        </div>
      </div>

      <div class="admin-grid-2">
        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head">
            <div><h3>Monthly Business Overview</h3><p>Revenue (gold bars) &amp; order volume (charcoal line) — last 6 months</p></div>
            <button class="text-link-btn small" data-go-adm="insights">Full Insights →</button>
          </div>
          <div class="chart-box"><canvas id="ov-monthly-chart"></canvas></div>
        </div>

        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head">
            <div><h3>Top Selling Pieces</h3><p>By cumulative units sold</p></div>
          </div>
          <div class="compact-list">
            ${topProducts.map(p => `
              <div class="compact-item">
                <img src="${esc(p.image)}" alt="${esc(p.name)}"
                     data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
                <div class="compact-item-info">
                  <strong>${esc(p.name)}</strong>
                  <span>${esc(p.subcategory)} · ${fmtPrice(p.price)}</span>
                </div>
                <strong style="font-size:0.84rem;color:var(--gold-dark);">${p.soldCount || 0} sold</strong>
              </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="admin-grid-2" style="margin-top:20px;">
        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head">
            <div><h3>Recent Orders</h3><p>Latest storefront reservations</p></div>
            <button class="text-link-btn small" data-go-adm="orders">Manage All →</button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                ${recentOrders.map(o => `
                  <tr style="cursor:pointer;" data-open-order="${esc(o.id)}">
                    <td><strong>${esc(o.id)}</strong></td>
                    <td>${esc(o.customerName)}</td>
                    <td>${fmtDate(o.date)}</td>
                    <td><strong>${fmtPrice(o.total)}</strong></td>
                    <td><span class="status-pill ${o.status.toLowerCase()}">${esc(o.status)}</span></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head">
            <div><h3>Stock Alerts</h3><p>Items with 5 or fewer units</p></div>
          </div>
          ${lowStock.length === 0 ? `<p style="color:var(--muted);font-size:0.88rem;">All products are comfortably stocked.</p>` : `
            <div class="compact-list">
              ${lowStock.map(p => `
                <div class="compact-item">
                  <img src="${esc(p.image)}" alt="${esc(p.name)}"
                       data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
                  <div class="compact-item-info">
                    <strong>${esc(p.name)}</strong>
                    <span>${esc(p.sku)}</span>
                  </div>
                  <span class="status-pill ${p.stock === 0 ? 'cancelled' : 'pending'}">${p.stock === 0 ? 'Out' : `${p.stock} left`}</span>
                </div>`).join('')}
            </div>`}
        </div>
      </div>`;

    attachImageFallbacks(el);
    $$('[data-go-adm]', el).forEach(b => b.addEventListener('click', () => switchAdminSection(b.dataset.goAdm)));
    $$('[data-open-order]', el).forEach(r => r.addEventListener('click', () => openAdminOrderModal(r.dataset.openOrder)));

    const series = getMonthlySeries(6);
    requestAnimationFrame(() => {
      drawBarLineChart($('#ov-monthly-chart'), series.map(s => s.label), series.map(s => s.revenue), series.map(s => s.orders));
    });
  }

  /* ------------------------------------------------------------------------
     19. ADMIN SECTION: PRODUCT MANAGEMENT (Full CRUD + Image Upload)
     ------------------------------------------------------------------------ */
  function renderAdminProducts() {
    const el = $('#admin-sec-products');
    const q = adminProductFilter.search.trim().toLowerCase();

    const filtered = state.products.filter(p => {
      if (adminProductFilter.category !== 'All' && p.category !== adminProductFilter.category) return false;
      if (adminProductFilter.stock === 'low' && p.stock > 5) return false;
      if (adminProductFilter.stock === 'out' && p.stock > 0) return false;
      if (q && !`${p.name} ${p.sku} ${p.category} ${p.subcategory}`.toLowerCase().includes(q)) return false;
      return true;
    });

    el.innerHTML = `
      <div class="admin-toolbar">
        <div class="admin-toolbar-group">
          <input type="text" class="admin-input" id="adm-prod-search" placeholder="Search name or SKU..." value="${esc(adminProductFilter.search)}" style="min-width:220px;" />
          <select class="admin-select" id="adm-prod-cat">
            <option value="All">All Categories</option>
            ${state.categories.map(c => `<option value="${esc(c.name)}" ${adminProductFilter.category === c.name ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <select class="admin-select" id="adm-prod-stock">
            <option value="all" ${adminProductFilter.stock === 'all' ? 'selected' : ''}>All Stock</option>
            <option value="low" ${adminProductFilter.stock === 'low' ? 'selected' : ''}>Low Stock (≤5)</option>
            <option value="out" ${adminProductFilter.stock === 'out' ? 'selected' : ''}>Out of Stock</option>
          </select>
        </div>
        <button class="btn btn-primary btn-sm" id="adm-add-product-btn">+ Add New Product</button>
      </div>

      <div class="panel-card">
        <div class="panel-card-head">
          <div><h3>Boutique Inventory</h3><p>Showing ${filtered.length} of ${state.products.length} products — changes sync live to the storefront</p></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th>Actions</th></tr></thead>
            <tbody>
              ${filtered.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:32px;">No matching products found.</td></tr>` : filtered.map(p => `
                <tr>
                  <td>
                    <div class="table-product-cell">
                      <img class="table-thumb" src="${esc(p.image)}" alt="${esc(p.name)}"
                           data-fallback-cat="${esc(p.category)}" data-fallback-label="${esc(p.name)}" />
                      <div><strong>${esc(p.name)}</strong><span>${esc(p.sku || p.id)}</span></div>
                    </div>
                  </td>
                  <td>${esc(p.category)}<div style="font-size:0.74rem;color:var(--muted);">${esc(p.subcategory)}</div></td>
                  <td><strong>${fmtPrice(p.price)}</strong>${p.comparePrice > p.price ? `<div style="font-size:0.72rem;color:var(--subtle);text-decoration:line-through;">${fmtPrice(p.comparePrice)}</div>` : ''}</td>
                  <td>
                    <span class="status-pill ${p.stock === 0 ? 'cancelled' : p.stock <= 5 ? 'pending' : 'delivered'}">
                      ${p.stock === 0 ? 'Out' : `${p.stock} in stock`}
                    </span>
                  </td>
                  <td>
                    <label class="switch" title="Toggle featured status">
                      <input type="checkbox" data-toggle-feat="${esc(p.id)}" ${p.featured ? 'checked' : ''} />
                      <span class="slider"></span>
                    </label>
                  </td>
                  <td>
                    <div class="table-actions">
                      <button class="tbl-btn" data-edit-prod="${esc(p.id)}">Edit</button>
                      <button class="tbl-btn danger" data-del-prod="${esc(p.id)}">Delete</button>
                    </div>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    attachImageFallbacks(el);
    $('#adm-prod-search').addEventListener('input', e => {
      const pos = e.target.selectionStart;
      adminProductFilter.search = e.target.value;
      renderAdminProducts();
      const inp = $('#adm-prod-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    $('#adm-prod-cat').addEventListener('change', e => { adminProductFilter.category = e.target.value; renderAdminProducts(); });
    $('#adm-prod-stock').addEventListener('change', e => { adminProductFilter.stock = e.target.value; renderAdminProducts(); });
    $('#adm-add-product-btn').addEventListener('click', () => openProductModal(null));

    $$('[data-toggle-feat]', el).forEach(chk => chk.addEventListener('change', () => {
      const p = state.products.find(x => x.id === chk.dataset.toggleFeat);
      if (p) {
        p.featured = chk.checked;
        persistState();
        showToast(`${p.name} ${p.featured ? 'marked as featured' : 'unfeatured'}.`, 'success');
      }
    }));
    $$('[data-edit-prod]', el).forEach(b => b.addEventListener('click', () => {
      openProductModal(state.products.find(x => x.id === b.dataset.editProd));
    }));
    $$('[data-del-prod]', el).forEach(b => b.addEventListener('click', () => {
      const p = state.products.find(x => x.id === b.dataset.delProd);
      if (!p) return;
      openModal(`
        <p class="eyebrow">Confirm Deletion</p>
        <h2 style="font-size:1.7rem;margin-bottom:8px;">Delete Product?</h2>
        <p style="color:var(--muted);margin-bottom:22px;">Are you sure you want to remove <strong>${esc(p.name)}</strong> from your boutique catalog? This will also update the customer storefront immediately.</p>
        <div style="display:flex;gap:12px;justify-content:flex-end;">
          <button class="btn btn-outline btn-sm" id="del-cancel">Cancel</button>
          <button class="btn btn-danger-outline btn-sm" id="del-confirm">Delete Product</button>
        </div>
      `, 'narrow');
      $('#del-cancel').addEventListener('click', closeModal);
      $('#del-confirm').addEventListener('click', () => {
        state.products = state.products.filter(x => x.id !== p.id);
        cart = cart.filter(i => i.productId !== p.id);
        wishlist = wishlist.filter(id => id !== p.id);
        persistState(); persistCart(); persistWishlist(); updateHeaderBadges();
        closeModal(); renderAdminProducts(); renderAdminShell();
        showToast(`Deleted ${p.name}`, 'info');
      });
    }));
  }

  function compressImageFile(file, maxW = 700, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function openProductModal(existing) {
    const initialCat = existing?.category || state.categories[0]?.name || 'Jewellery';
    const initialImg = existing?.image || IMG.necklace;
    let uploadedDataUrl = existing?.image || '';

    const getSubOptions = (catName, selectedSub) => {
      const cat = state.categories.find(c => c.name === catName);
      const subs = cat?.subcategories?.length ? cat.subcategories : ['Signature'];
      return subs.map(s => `<option value="${esc(s)}" ${s === selectedSub ? 'selected' : ''}>${esc(s)}</option>`).join('');
    };

    openModal(`
      <p class="eyebrow">Catalog Editor</p>
      <h2 style="font-size:1.85rem;margin-bottom:16px;">${existing ? 'Edit Product' : 'Add New Product'}</h2>
      <form id="prod-modal-form" novalidate>
        <div class="form-field">
          <label>Product Image (Upload file or paste URL)</label>
          <div class="upload-zone">
            <img class="upload-preview" id="pm-img-preview" src="${esc(initialImg)}" alt="Preview"
                 data-fallback-cat="${esc(initialCat)}" data-fallback-label="Preview" />
            <div class="upload-controls">
              <input type="file" id="pm-img-file" accept="image/*" />
              <input type="text" id="pm-img-url" value="${esc(existing?.image && !existing.image.startsWith('data:') ? existing.image : '')}" placeholder="Or paste image URL (https://...)" />
            </div>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field"><label>Product Name *</label><input type="text" id="pm-name" required value="${esc(existing?.name || '')}" placeholder="e.g. Pearl Drop Earrings" /></div>
          <div class="form-field"><label>SKU</label><input type="text" id="pm-sku" value="${esc(existing?.sku || '')}" placeholder="JS-JW-099" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-field"><label>Category</label>
            <select id="pm-cat">
              ${state.categories.map(c => `<option value="${esc(c.name)}" ${c.name === initialCat ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field"><label>Subcategory</label>
            <select id="pm-sub">${getSubOptions(initialCat, existing?.subcategory)}</select>
          </div>
        </div>
        <div class="form-row-3">
          <div class="form-field"><label>Price (${esc(state.settings.currency)}) *</label><input type="number" id="pm-price" required min="1" value="${existing?.price || ''}" /></div>
          <div class="form-field"><label>Compare / MRP</label><input type="number" id="pm-compare" min="0" value="${existing?.comparePrice || ''}" /></div>
          <div class="form-field"><label>Stock Qty *</label><input type="number" id="pm-stock" required min="0" value="${existing ? existing.stock : 15}" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-field"><label>Badge</label>
            <select id="pm-badge">
              ${['', 'New', 'Best Seller', 'Limited', 'Low Stock'].map(b => `<option value="${b}" ${(existing?.badge || '') === b ? 'selected' : ''}>${b || 'None'}</option>`).join('')}
            </select>
          </div>
          <div class="form-field"><label>Variants (comma-separated)</label><input type="text" id="pm-variants" value="${esc((existing?.variants || []).join(', '))}" placeholder="Ivory, Blush Pink, Antique Gold" /></div>
        </div>
        <div class="form-field"><label>Description *</label><textarea id="pm-desc" rows="3" required placeholder="Describe craftsmanship, finish, or ingredients...">${esc(existing?.description || '')}</textarea></div>
        <div class="form-field"><label>Key Highlights (one per line)</label><textarea id="pm-highlights" rows="2" placeholder="Hypoallergenic finish&#10;Complimentary velvet box">${esc((existing?.highlights || []).join('\n'))}</textarea></div>
        <div class="form-field">
          <label class="checkbox-label"><input type="checkbox" id="pm-featured" ${existing?.featured ? 'checked' : ''} /><span>Feature this product on the homepage &amp; top of shop</span></label>
        </div>
        <div style="display:flex;gap:12px;justify-content:flex-end;">
          <button type="button" class="btn btn-outline" id="pm-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">${existing ? 'Save Changes' : 'Create Product'}</button>
        </div>
      </form>
    `);

    $('#pm-cat').addEventListener('change', e => {
      $('#pm-sub').innerHTML = getSubOptions(e.target.value, '');
    });
    $('#pm-img-file').addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        uploadedDataUrl = await compressImageFile(file);
        $('#pm-img-preview').src = uploadedDataUrl;
        $('#pm-img-url').value = '';
        showToast('Image loaded and optimized.', 'success');
      } catch {
        showToast('Could not read the selected image file.', 'error');
      }
    });
    $('#pm-img-url').addEventListener('input', e => {
      const url = e.target.value.trim();
      if (url) {
        uploadedDataUrl = url;
        $('#pm-img-preview').src = url;
      }
    });
    $('#pm-cancel').addEventListener('click', closeModal);

    $('#prod-modal-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#pm-name').value.trim();
      const price = Number($('#pm-price').value);
      const stock = Number($('#pm-stock').value);
      const desc = $('#pm-desc').value.trim();
      if (!name || !price || price <= 0 || Number.isNaN(stock) || !desc) {
        showToast('Please enter a valid name, price, stock quantity, and description.', 'error');
        return;
      }

      const cat = $('#pm-cat').value;
      const obj = {
        id: existing?.id || `P-${Math.floor(600 + Math.random() * 399)}`,
        sku: $('#pm-sku').value.trim() || `JS-${cat.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 899)}`,
        name,
        category: cat,
        subcategory: $('#pm-sub').value,
        price,
        comparePrice: Number($('#pm-compare').value) || 0,
        stock: Math.max(0, stock),
        rating: existing?.rating || 4.8,
        soldCount: existing?.soldCount || 0,
        featured: $('#pm-featured').checked,
        badge: $('#pm-badge').value,
        isNew: $('#pm-badge').value === 'New' || !existing,
        variants: $('#pm-variants').value.split(',').map(s => s.trim()).filter(Boolean),
        image: uploadedDataUrl || $('#pm-img-url').value.trim() || state.categories.find(c => c.name === cat)?.image || IMG.necklace,
        description: desc,
        highlights: $('#pm-highlights').value.split('\n').map(s => s.trim()).filter(Boolean),
        createdAt: existing?.createdAt || new Date().toISOString()
      };

      if (existing) {
        const idx = state.products.findIndex(x => x.id === existing.id);
        if (idx > -1) state.products[idx] = obj;
      } else {
        state.products.unshift(obj);
      }

      persistState();
      closeModal();
      renderAdminProducts();
      renderAdminShell();
      showToast(existing ? `Updated ${obj.name}` : `Added ${obj.name} to boutique`, 'success');
    });
  }

  /* ------------------------------------------------------------------------
     20. ADMIN SECTION: CATEGORY MANAGEMENT
     ------------------------------------------------------------------------ */
  function renderAdminCategories() {
    const el = $('#admin-sec-categories');
    el.innerHTML = `
      <div class="admin-toolbar">
        <div><p style="color:var(--muted);font-size:0.88rem;">Manage storefront collections and subcategories dynamically.</p></div>
        <button class="btn btn-primary btn-sm" id="adm-add-cat-btn">+ Add Category</button>
      </div>
      <div class="admin-cat-grid">
        ${state.categories.map(c => {
          const count = state.products.filter(p => p.category === c.name).length;
          return `
            <div class="admin-cat-card">
              <div class="admin-cat-top">
                <div>
                  <h4>${esc(c.name)}</h4>
                  <span style="font-size:0.76rem;color:var(--gold-dark);">${count} product(s)</span>
                </div>
                <img src="${esc(c.image || IMG.necklace)}" alt="${esc(c.name)}" style="width:52px;height:52px;border-radius:var(--radius-xs);object-fit:cover;border:1px solid var(--beige-border);"
                     data-fallback-cat="${esc(c.name)}" data-fallback-label="${esc(c.name)}" />
              </div>
              <p style="font-size:0.84rem;color:var(--muted);font-weight:300;">${esc(c.description || '')}</p>
              <div class="subcat-tags">
                ${(c.subcategories || []).map(s => `<span class="subcat-tag">${esc(s)}</span>`).join('')}
              </div>
              <div style="display:flex;gap:8px;margin-top:auto;padding-top:10px;border-top:1px solid var(--ivory-deep);">
                <button class="tbl-btn" data-edit-cat="${esc(c.id)}">Edit</button>
                <button class="tbl-btn danger" data-del-cat="${esc(c.id)}">Delete</button>
              </div>
            </div>`;
        }).join('')}
      </div>`;

    attachImageFallbacks(el);
    $('#adm-add-cat-btn').addEventListener('click', () => openCategoryModal(null));
    $$('[data-edit-cat]', el).forEach(b => b.addEventListener('click', () => {
      openCategoryModal(state.categories.find(c => c.id === b.dataset.editCat));
    }));
    $$('[data-del-cat]', el).forEach(b => b.addEventListener('click', () => {
      const cat = state.categories.find(c => c.id === b.dataset.delCat);
      if (!cat) return;
      const used = state.products.filter(p => p.category === cat.name).length;
      if (used > 0) {
        showToast(`Cannot delete "${cat.name}" while ${used} product(s) belong to it.`, 'error');
        return;
      }
      state.categories = state.categories.filter(c => c.id !== cat.id);
      persistState(); renderAdminCategories();
      showToast(`Deleted category ${cat.name}`, 'info');
    }));
  }

  function openCategoryModal(existing) {
    openModal(`
      <p class="eyebrow">Collections</p>
      <h2 style="font-size:1.8rem;margin-bottom:16px;">${existing ? 'Edit Category' : 'Add Category'}</h2>
      <form id="cat-modal-form" novalidate>
        <div class="form-field"><label>Category Name *</label><input type="text" id="cm-name" required value="${esc(existing?.name || '')}" /></div>
        <div class="form-field"><label>Description</label><textarea id="cm-desc" rows="2">${esc(existing?.description || '')}</textarea></div>
        <div class="form-field"><label>Subcategories (comma-separated)</label><input type="text" id="cm-subs" value="${esc((existing?.subcategories || []).join(', '))}" placeholder="e.g. Earrings, Necklaces, Rings" /></div>
        <div class="form-field"><label>Cover Image URL</label><input type="text" id="cm-img" value="${esc(existing?.image || '')}" placeholder="https://..." /></div>
        <button type="submit" class="btn btn-primary btn-block">${existing ? 'Save Category' : 'Create Category'}</button>
      </form>
    `, 'narrow');

    $('#cat-modal-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#cm-name').value.trim();
      if (!name) { showToast('Category name is required.', 'error'); return; }
      const subs = $('#cm-subs').value.split(',').map(s => s.trim()).filter(Boolean);
      if (existing) {
        const oldName = existing.name;
        existing.name = name;
        existing.description = $('#cm-desc').value.trim();
        existing.subcategories = subs.length ? subs : ['Signature'];
        existing.image = $('#cm-img').value.trim() || existing.image;
        // Rename category on products if changed
        if (oldName !== name) {
          state.products.forEach(p => { if (p.category === oldName) p.category = name; });
        }
      } else {
        state.categories.push({
          id: `cat-${Date.now()}`,
          name,
          description: $('#cm-desc').value.trim(),
          subcategories: subs.length ? subs : ['Signature'],
          image: $('#cm-img').value.trim() || IMG.necklace
        });
      }
      persistState(); closeModal(); renderAdminCategories();
      showToast(existing ? 'Category updated.' : 'Category created.', 'success');
    });
  }

  /* ------------------------------------------------------------------------
     21. ADMIN SECTION: CUSTOMER MANAGEMENT (CRM) & ENQUIRIES
     ------------------------------------------------------------------------ */
  function renderAdminCustomers() {
    const el = $('#admin-sec-customers');
    const q = adminCustomerSearch.trim().toLowerCase();
    const list = state.customers.filter(c => !q || `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(q));

    el.innerHTML = `
      <div class="admin-toolbar">
        <input type="text" class="admin-input" id="adm-cust-search" placeholder="Search customer name, email, or phone..." value="${esc(adminCustomerSearch)}" style="min-width:290px;" />
        <span style="font-size:0.84rem;color:var(--muted);">${list.length} registered patron(s)</span>
      </div>

      <div class="panel-card">
        <div class="panel-card-head"><div><h3>Customer Directory</h3><p>Click View to inspect profile, addresses &amp; purchase history</p></div></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Customer</th><th>Phone</th><th>Joined</th><th>Orders</th><th>Lifetime Spend</th><th>Actions</th></tr></thead>
            <tbody>
              ${list.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:28px;">No matching customers found.</td></tr>` : list.map(c => {
                const cOrders = state.orders.filter(o => o.customerId === c.id || o.customerEmail.toLowerCase() === c.email.toLowerCase());
                const spend = cOrders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
                return `
                  <tr>
                    <td>
                      <div class="table-product-cell">
                        <span class="avatar-sm">${esc(initials(c.name))}</span>
                        <div><strong>${esc(c.name)}</strong><span>${esc(c.email)}</span></div>
                      </div>
                    </td>
                    <td>${esc(c.phone || '—')}</td>
                    <td>${fmtDate(c.joinedAt)}</td>
                    <td>${cOrders.length}</td>
                    <td><strong>${fmtPrice(spend)}</strong></td>
                    <td><button class="tbl-btn" data-view-cust="${esc(c.id)}">View Details</button></td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card-head"><div><h3>Customer Enquiries (${state.enquiries.length})</h3><p>Respond to styling, gifting, and support questions</p></div></div>
        ${state.enquiries.length === 0 ? `<p style="color:var(--muted);">No enquiries yet.</p>` : state.enquiries.map(en => `
          <div style="padding:14px 0;border-bottom:1px solid var(--ivory-deep);">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-bottom:6px;">
              <div><strong>${esc(en.subject)}</strong> · <span style="font-size:0.82rem;color:var(--muted);">${esc(en.name)} (${esc(en.email)})</span></div>
              <span class="status-pill ${en.status.toLowerCase()}">${esc(en.status)}</span>
            </div>
            <p style="font-size:0.86rem;color:var(--ink-soft);margin-bottom:8px;">${esc(en.message)}</p>
            ${en.reply ? `<p style="font-size:0.82rem;color:var(--success);margin-bottom:8px;"><strong>Replied:</strong> ${esc(en.reply)}</p>` : ''}
            <button class="tbl-btn" data-reply-enq="${esc(en.id)}">${en.reply ? 'Edit Reply' : 'Reply & Resolve'}</button>
          </div>`).join('')}
      </div>`;

    $('#adm-cust-search').addEventListener('input', e => {
      const pos = e.target.selectionStart;
      adminCustomerSearch = e.target.value;
      renderAdminCustomers();
      const inp = $('#adm-cust-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    $$('[data-view-cust]', el).forEach(b => b.addEventListener('click', () => openCustomerDetailModal(b.dataset.viewCust)));
    $$('[data-reply-enq]', el).forEach(b => b.addEventListener('click', () => {
      const en = state.enquiries.find(x => x.id === b.dataset.replyEnq);
      if (!en) return;
      openModal(`
        <p class="eyebrow">Concierge Desk</p>
        <h2 style="font-size:1.7rem;margin-bottom:6px;">Reply to ${esc(en.name)}</h2>
        <p style="font-size:0.86rem;color:var(--muted);margin-bottom:14px;">“${esc(en.message)}”</p>
        <form id="enq-reply-form">
          <div class="form-field"><label>Boutique Response</label><textarea id="er-text" rows="4" required placeholder="Write your helpful reply...">${esc(en.reply || '')}</textarea></div>
          <button type="submit" class="btn btn-primary btn-block">Save Reply &amp; Mark Resolved</button>
        </form>
      `, 'narrow');
      $('#enq-reply-form').addEventListener('submit', e => {
        e.preventDefault();
        en.reply = $('#er-text').value.trim();
        en.status = 'Resolved';
        persistState(); closeModal(); renderAdminCustomers();
        showToast('Enquiry resolved and reply saved.', 'success');
      });
    }));
  }

  function openCustomerDetailModal(custId) {
    const c = state.customers.find(x => x.id === custId);
    if (!c) return;
    const cOrders = state.orders.filter(o => o.customerId === c.id || o.customerEmail.toLowerCase() === c.email.toLowerCase());
    const spend = cOrders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);

    openModal(`
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:22px;">
        <div class="avatar-lg" style="margin:0;">${esc(initials(c.name))}</div>
        <div>
          <p class="eyebrow" style="margin-bottom:2px;">Patron Profile · ${esc(c.id)}</p>
          <h2 style="font-size:1.9rem;">${esc(c.name)}</h2>
          <p style="font-size:0.86rem;color:var(--muted);">${esc(c.email)} · ${esc(c.phone || '—')} · Joined ${fmtDate(c.joinedAt)}</p>
        </div>
      </div>
      <div class="mini-stats-grid" style="grid-template-columns:repeat(3,1fr);">
        <div class="mini-stat-card"><span>Orders</span><strong>${cOrders.length}</strong></div>
        <div class="mini-stat-card"><span>Lifetime Spend</span><strong>${fmtPrice(spend)}</strong></div>
        <div class="mini-stat-card"><span>Saved Addresses</span><strong>${c.addresses?.length || 0}</strong></div>
      </div>
      ${c.preferences ? `<p style="font-size:0.86rem;margin-bottom:16px;"><strong>Preferences:</strong> ${esc(c.preferences)}</p>` : ''}
      <h3 style="font-size:1.3rem;margin-bottom:10px;">Purchase History</h3>
      ${cOrders.length === 0 ? `<p style="color:var(--muted);">No orders placed yet.</p>` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              ${cOrders.map(o => `
                <tr>
                  <td><strong>${esc(o.id)}</strong></td>
                  <td>${fmtDate(o.date)}</td>
                  <td>${o.items.map(i => `${esc(i.name)} (×${i.qty})`).join(', ')}</td>
                  <td><strong>${fmtPrice(o.total)}</strong></td>
                  <td><span class="status-pill ${o.status.toLowerCase()}">${esc(o.status)}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`}
    `);
  }

  /* ------------------------------------------------------------------------
     22. ADMIN SECTION: ORDER MANAGEMENT
     ------------------------------------------------------------------------ */
  function renderAdminOrders() {
    const el = $('#admin-sec-orders');
    const statuses = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
    const q = adminOrderFilter.search.trim().toLowerCase();

    const list = state.orders.filter(o => {
      if (adminOrderFilter.status !== 'All' && o.status !== adminOrderFilter.status) return false;
      if (q && !`${o.id} ${o.customerName} ${o.customerEmail}`.toLowerCase().includes(q)) return false;
      return true;
    });

    el.innerHTML = `
      <div class="filter-pills-row" style="margin-bottom:16px;">
        ${statuses.map(st => {
          const cnt = st === 'All' ? state.orders.length : state.orders.filter(o => o.status === st).length;
          return `<button class="filter-pill ${adminOrderFilter.status === st ? 'active' : ''}" data-ord-filter="${st}">${st} (${cnt})</button>`;
        }).join('')}
      </div>
      <div class="admin-toolbar">
        <input type="text" class="admin-input" id="adm-ord-search" placeholder="Search Order ID or customer..." value="${esc(adminOrderFilter.search)}" style="min-width:260px;" />
      </div>
      <div class="panel-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${list.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:28px;">No orders in this view.</td></tr>` : list.map(o => `
                <tr>
                  <td><strong>${esc(o.id)}</strong></td>
                  <td><strong>${esc(o.customerName)}</strong><div style="font-size:0.74rem;color:var(--muted);">${esc(o.customerEmail)}</div></td>
                  <td>${fmtDate(o.date)}</td>
                  <td>${o.items.reduce((s, i) => s + i.qty, 0)} item(s)</td>
                  <td><strong>${fmtPrice(o.total)}</strong></td>
                  <td>
                    <select class="admin-select" style="height:32px;font-size:0.78rem;" data-inline-status="${esc(o.id)}">
                      ${['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><button class="tbl-btn" data-open-order="${esc(o.id)}">Details</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    $$('[data-ord-filter]', el).forEach(b => b.addEventListener('click', () => { adminOrderFilter.status = b.dataset.ordFilter; renderAdminOrders(); }));
    $('#adm-ord-search').addEventListener('input', e => {
      const pos = e.target.selectionStart;
      adminOrderFilter.search = e.target.value;
      renderAdminOrders();
      const inp = $('#adm-ord-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    $$('[data-inline-status]', el).forEach(sel => sel.addEventListener('change', () => {
      const o = state.orders.find(x => x.id === sel.dataset.inlineStatus);
      if (o) {
        o.status = sel.value;
        persistState(); renderAdminShell(); renderAdminOrders();
        showToast(`Order ${o.id} updated to ${o.status}.`, 'success');
      }
    }));
    $$('[data-open-order]', el).forEach(b => b.addEventListener('click', () => openAdminOrderModal(b.dataset.openOrder)));
  }

  function openAdminOrderModal(orderId) {
    const o = state.orders.find(x => x.id === orderId);
    if (!o) return;
    openModal(`
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px;">
        <div>
          <p class="eyebrow">Order Manifest</p>
          <h2 style="font-size:2rem;">Order ${esc(o.id)}</h2>
          <p style="font-size:0.84rem;color:var(--muted);">Placed on ${fmtDate(o.date)} · ${esc(o.customerName)} (${esc(o.customerEmail)})</p>
        </div>
        <span class="status-pill ${o.status.toLowerCase()}" style="font-size:0.76rem;padding:6px 14px;">${esc(o.status)}</span>
      </div>
      ${orderStatusStepper(o.status)}
      <div class="table-wrap" style="margin:18px 0;">
        <table class="data-table">
          <thead><tr><th>Item</th><th>Option</th><th>Unit</th><th>Qty</th><th>Line Total</th></tr></thead>
          <tbody>
            ${o.items.map(i => `
              <tr>
                <td><strong>${esc(i.name)}</strong></td>
                <td>${esc(i.variant)}</td>
                <td>${fmtPrice(i.price)}</td>
                <td>${i.qty}</td>
                <td><strong>${fmtPrice(i.price * i.qty)}</strong></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="form-row-2" style="gap:24px;align-items:start;">
        <div style="background:var(--ivory);padding:16px;border-radius:var(--radius-xs);border:1px solid var(--beige-border);font-size:0.86rem;">
          <strong style="display:block;margin-bottom:6px;">Delivery Address</strong>
          ${esc(o.shippingAddress?.fullName)}<br/>${esc(o.shippingAddress?.line1)}<br/>
          ${esc(o.shippingAddress?.city)}, ${esc(o.shippingAddress?.state)} — ${esc(o.shippingAddress?.pincode)}<br/>
          Phone: ${esc(o.shippingAddress?.phone)}
          ${o.giftWrap ? `<div style="margin-top:8px;color:var(--gold-dark);">• Luxury Gift Wrapping Included</div>` : ''}
          ${o.giftNote ? `<div style="margin-top:4px;font-style:italic;">“${esc(o.giftNote)}”</div>` : ''}
        </div>
        <div class="totals-list">
          <div class="total-row"><span>Subtotal</span><strong>${fmtPrice(o.subtotal)}</strong></div>
          ${o.discount ? `<div class="total-row"><span>Discount</span><strong>-${fmtPrice(o.discount)}</strong></div>` : ''}
          <div class="total-row"><span>Shipping</span><strong>${o.shipping === 0 ? 'Complimentary' : fmtPrice(o.shipping)}</strong></div>
          <div class="total-row"><span>Tax / GST</span><strong>${fmtPrice(o.tax)}</strong></div>
          <div class="total-row grand-total"><span>Total</span><strong>${fmtPrice(o.total)}</strong></div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:22px;padding-top:16px;border-top:1px solid var(--beige-border);">
        <div style="display:flex;align-items:center;gap:10px;">
          <label style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--muted);">Update Status:</label>
          <select id="om-status-sel" class="admin-select">
            ${['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
          <button class="btn btn-primary btn-sm" id="om-save-status">Update</button>
        </div>
        <button class="btn btn-outline btn-sm" id="om-print-btn">Print Invoice</button>
      </div>
    `);

    $('#om-save-status').addEventListener('click', () => {
      o.status = $('#om-status-sel').value;
      persistState(); renderAdminShell();
      if (currentAdminSection === 'orders') renderAdminOrders();
      if (currentAdminSection === 'overview') renderAdminOverview();
      showToast(`Order ${o.id} marked as ${o.status}.`, 'success');
      openAdminOrderModal(o.id);
    });
    $('#om-print-btn').addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     23. ADMIN SECTION: SHOP INSIGHTS (Charts & Performance)
     ------------------------------------------------------------------------ */
  function renderAdminInsights() {
    const el = $('#admin-sec-insights');
    const validOrders = state.orders.filter(o => o.status !== 'Cancelled');
    const grossRev = validOrders.reduce((s, o) => s + o.total, 0);
    const aov = validOrders.length ? Math.round(grossRev / validOrders.length) : 0;
    const unitsSold = state.products.reduce((s, p) => s + (p.soldCount || 0), 0);
    const repeatCust = state.customers.filter(c => state.orders.filter(o => o.customerId === c.id).length > 1).length;

    // Revenue by Category
    const catColors = ['#B69257', '#D7A9A1', '#7A8B74', '#5A6E82', '#C9B190'];
    const catTotals = {};
    state.categories.forEach(c => { catTotals[c.name] = 0; });
    validOrders.forEach(o => o.items.forEach(i => {
      const p = state.products.find(x => x.id === i.productId);
      const cat = p?.category || 'Other';
      catTotals[cat] = (catTotals[cat] || 0) + (i.price * i.qty);
    }));
    const donutEntries = Object.entries(catTotals)
      .map(([label, value], idx) => ({ label, value, color: catColors[idx % catColors.length] }))
      .filter(e => e.value > 0)
      .sort((a, b) => b.value - a.value);
    const donutSum = donutEntries.reduce((s, e) => s + e.value, 0) || 1;

    // Best-selling ranking
    const ranked = [...state.products].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0)).slice(0, 6);
    const maxSold = Math.max(1, ...ranked.map(r => r.soldCount || 0));

    el.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><span class="kpi-label">Gross Revenue</span><strong class="kpi-value">${fmtPrice(grossRev)}</strong><span class="kpi-foot">${validOrders.length} active orders</span></div>
        <div class="kpi-card"><span class="kpi-label">Avg. Order Value</span><strong class="kpi-value">${fmtPrice(aov)}</strong><span class="kpi-foot">Across all collections</span></div>
        <div class="kpi-card"><span class="kpi-label">Total Units Sold</span><strong class="kpi-value">${unitsSold}</strong><span class="kpi-foot">Catalog cumulative</span></div>
        <div class="kpi-card"><span class="kpi-label">Repeat Patrons</span><strong class="kpi-value">${repeatCust}</strong><span class="kpi-foot">of ${state.customers.length} customers</span></div>
      </div>

      <div class="admin-grid-equal">
        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head"><div><h3>Monthly Sales &amp; Orders</h3><p>6-month boutique performance</p></div></div>
          <div class="chart-box"><canvas id="ins-rev-chart"></canvas></div>
        </div>
        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head"><div><h3>Customer Growth</h3><p>Cumulative patron registrations</p></div></div>
          <div class="chart-box"><canvas id="ins-cust-chart"></canvas></div>
        </div>
      </div>

      <div class="admin-grid-equal" style="margin-top:20px;">
        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head"><div><h3>Popular Categories</h3><p>Share of product revenue</p></div></div>
          <div class="donut-layout">
            <canvas id="ins-donut-chart"></canvas>
            <div class="donut-legend">
              ${donutEntries.map(e => `
                <div class="legend-item">
                  <div class="legend-left"><span class="legend-swatch" style="background:${e.color};"></span><span>${esc(e.label)}</span></div>
                  <strong>${Math.round((e.value / donutSum) * 100)}%</strong>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="panel-card" style="margin-bottom:0;">
          <div class="panel-card-head"><div><h3>Best-Selling Products</h3><p>Top 6 performers by units sold</p></div></div>
          <div class="rank-bars">
            ${ranked.map(p => `
              <div class="rank-bar-item">
                <div class="rank-bar-top"><span>${esc(p.name)}</span><strong>${p.soldCount || 0} units</strong></div>
                <div class="rank-track"><div class="rank-fill" style="width:${Math.round(((p.soldCount || 0) / maxSold) * 100)}%;"></div></div>
              </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="panel-card" style="margin-top:20px;">
        <div class="panel-card-head"><div><h3>Product Performance Report</h3><p>Revenue potential &amp; velocity overview</p></div></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Sold</th><th>Est. Revenue</th><th>Stock</th><th>Performance</th></tr></thead>
            <tbody>
              ${[...state.products].sort((a, b) => (b.soldCount * b.price) - (a.soldCount * a.price)).slice(0, 10).map(p => {
                const rev = (p.soldCount || 0) * p.price;
                const perf = (p.soldCount || 0) >= 35 ? ['High', 'delivered'] : (p.soldCount || 0) >= 20 ? ['Steady', 'shipped'] : ['Growing', 'pending'];
                return `
                  <tr>
                    <td><strong>${esc(p.name)}</strong></td>
                    <td>${esc(p.category)}</td>
                    <td>${fmtPrice(p.price)}</td>
                    <td>${p.soldCount || 0}</td>
                    <td><strong>${fmtPrice(rev)}</strong></td>
                    <td>${p.stock}</td>
                    <td><span class="status-pill ${perf[1]}">${perf[0]}</span></td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    const series = getMonthlySeries(6);
    // Cumulative customers curve
    let running = Math.max(0, state.customers.length - series.reduce((s, x) => s + x.customers, 0));
    const custCumulative = series.map(x => { running += x.customers; return running; });

    requestAnimationFrame(() => {
      drawBarLineChart($('#ins-rev-chart'), series.map(s => s.label), series.map(s => s.revenue), series.map(s => s.orders));
      drawAreaChart($('#ins-cust-chart'), series.map(s => s.label), custCumulative);
      drawDonutChart($('#ins-donut-chart'), donutEntries.length ? donutEntries : [{ label: 'Empty', value: 1, color: '#EFE6D8' }]);
    });
  }

  /* ------------------------------------------------------------------------
     24. ADMIN SECTION: SETTINGS
     ------------------------------------------------------------------------ */
  function renderAdminSettings() {
    const el = $('#admin-sec-settings');
    const s = state.settings;
    el.innerHTML = `
      <div class="admin-grid-equal">
        <div class="panel-card">
          <div class="panel-card-head"><div><h3>Store Identity &amp; Contact</h3><p>Updates reflect instantly on the customer website</p></div></div>
          <form id="set-store-form">
            <div class="form-row-2">
              <div class="form-field"><label>Brand Name</label><input type="text" id="st-brand" value="${esc(s.brandName)}" /></div>
              <div class="form-field"><label>Currency Symbol</label><input type="text" id="st-cur" value="${esc(s.currency)}" maxlength="3" /></div>
            </div>
            <div class="form-field"><label>Tagline</label><input type="text" id="st-tag" value="${esc(s.tagline)}" /></div>
            <div class="form-field"><label>Announcement Bar</label><input type="text" id="st-ann" value="${esc(s.announcement)}" /></div>
            <div class="form-row-2">
              <div class="form-field"><label>Support Email</label><input type="email" id="st-email" value="${esc(s.email)}" /></div>
              <div class="form-field"><label>Phone</label><input type="text" id="st-phone" value="${esc(s.phone)}" /></div>
            </div>
            <div class="form-field"><label>Boutique Address</label><input type="text" id="st-addr" value="${esc(s.address)}" /></div>
            <div class="form-field"><label>Instagram Handle</label><input type="text" id="st-ig" value="${esc(s.instagram)}" /></div>
            <button type="submit" class="btn btn-primary">Save Identity Settings</button>
          </form>
        </div>

        <div>
          <div class="panel-card">
            <div class="panel-card-head"><div><h3>Shipping, Tax &amp; Promo</h3><p>Applied live in Cart &amp; Checkout calculations</p></div></div>
            <form id="set-commerce-form">
              <div class="form-row-3">
                <div class="form-field"><label>Free Ship Min</label><input type="number" id="st-fship" value="${s.freeShippingThreshold}" /></div>
                <div class="form-field"><label>Shipping Fee</label><input type="number" id="st-sfee" value="${s.shippingFee}" /></div>
                <div class="form-field"><label>Tax / GST (%)</label><input type="number" id="st-tax" value="${s.taxRate}" step="0.5" /></div>
              </div>
              <div class="form-row-2">
                <div class="form-field"><label>Promo Code</label><input type="text" id="st-promo" value="${esc(s.promoCode)}" /></div>
                <div class="form-field"><label>Discount (%)</label><input type="number" id="st-disc" value="${s.promoDiscountPercent}" min="1" max="80" /></div>
              </div>
              <button type="submit" class="btn btn-gold">Save Commerce Rules</button>
            </form>
          </div>

          <div class="panel-card">
            <div class="panel-card-head"><div><h3>Admin Access &amp; Demo Data</h3></div></div>
            <form id="set-admin-form" style="margin-bottom:18px;">
              <div class="form-field"><label>Admin Password</label><input type="password" id="st-apass" placeholder="Leave blank to keep unchanged" /></div>
              <button type="submit" class="btn btn-outline btn-sm">Update Admin Password</button>
            </form>
            <div style="padding-top:16px;border-top:1px solid var(--beige-border);display:flex;justify-content:space-between;align-items:center;gap:12px;">
              <div><strong style="display:block;font-size:0.88rem;">Reset Demo Data</strong><span style="font-size:0.78rem;color:var(--muted);">Restore all 25 sample products, customers &amp; orders.</span></div>
              <button type="button" class="btn btn-danger-outline btn-sm" id="st-reset-demo">Reset Data</button>
            </div>
          </div>
        </div>
      </div>`;

    $('#set-store-form').addEventListener('submit', e => {
      e.preventDefault();
      s.brandName = $('#st-brand').value.trim() || 'JAYASHANKAR';
      s.currency = $('#st-cur').value.trim() || '₹';
      s.tagline = $('#st-tag').value.trim();
      s.announcement = $('#st-ann').value.trim();
      s.email = $('#st-email').value.trim();
      s.phone = $('#st-phone').value.trim();
      s.address = $('#st-addr').value.trim();
      s.instagram = $('#st-ig').value.trim();
      persistState(); syncBrandSettings();
      showToast('Boutique identity updated.', 'success');
    });

    $('#set-commerce-form').addEventListener('submit', e => {
      e.preventDefault();
      s.freeShippingThreshold = Number($('#st-fship').value) || 0;
      s.shippingFee = Number($('#st-sfee').value) || 0;
      s.taxRate = Number($('#st-tax').value) || 0;
      s.promoCode = $('#st-promo').value.trim().toUpperCase();
      s.promoDiscountPercent = Number($('#st-disc').value) || 10;
      persistState();
      showToast('Shipping, tax & promo rules saved.', 'success');
    });

    $('#set-admin-form').addEventListener('submit', e => {
      e.preventDefault();
      const pw = $('#st-apass').value;
      if (!pw || pw.length < 6) { showToast('Password must be at least 6 characters.', 'error'); return; }
      s.adminPassword = pw; persistState();
      $('#st-apass').value = '';
      showToast('Admin password updated.', 'success');
    });

    $('#st-reset-demo').addEventListener('click', () => {
      openModal(`
        <p class="eyebrow">Caution</p>
        <h2 style="font-size:1.7rem;margin-bottom:8px;">Reset All Demo Data?</h2>
        <p style="color:var(--muted);margin-bottom:20px;">This restores the default 25 products, 5 categories, 6 customers, 10 orders, and 3 enquiries. Any custom edits will be overwritten.</p>
        <div style="display:flex;gap:12px;justify-content:flex-end;">
          <button class="btn btn-outline btn-sm" id="rst-cancel">Cancel</button>
          <button class="btn btn-danger-outline btn-sm" id="rst-confirm">Yes, Reset Data</button>
        </div>
      `, 'narrow');
      $('#rst-cancel').addEventListener('click', closeModal);
      $('#rst-confirm').addEventListener('click', () => {
        state = buildSeedState();
        cart = []; wishlist = []; activePromo = null;
        persistState(); persistCart(); persistWishlist(); saveJSON(STORAGE_KEYS.promo, null);
        updateHeaderBadges(); syncBrandSettings();
        closeModal(); renderAdminSettings(); renderAdminShell();
        showToast('Demo data restored to defaults.', 'success');
      });
    });
  }

  /* ------------------------------------------------------------------------
     25. GLOBAL EVENT DELEGATION & INITIALIZATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sticky header subtle shadow
    window.addEventListener('scroll', () => {
      $('#site-header')?.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });

    // Resize charts smoothly when admin is active
    window.addEventListener('resize', () => {
      if (currentView === 'admin') {
        if (currentAdminSection === 'overview') renderAdminOverview();
        if (currentAdminSection === 'insights') renderAdminInsights();
      }
    });

    // Global delegated clicks
    document.addEventListener('click', e => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        e.preventDefault();
        navigateTo(navBtn.dataset.nav, {
          filterCat: navBtn.dataset.filterCat,
          sort: navBtn.dataset.sort,
          accountTab: navBtn.dataset.accountTab
        });
        return;
      }

      const wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.wish);
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        e.stopPropagation();
        addToCart(addBtn.dataset.addCart, 1);
        return;
      }

      const qv = e.target.closest('[data-quickview]');
      if (qv) {
        openProductDetail(qv.dataset.quickview);
        return;
      }

      const catPill = e.target.closest('[data-shop-cat]');
      if (catPill) {
        shopFilter.category = catPill.dataset.shopCat;
        shopFilter.subcategory = 'All';
        renderShopView();
        return;
      }

      const subPill = e.target.closest('[data-shop-sub]');
      if (subPill) {
        shopFilter.subcategory = subPill.dataset.shopSub;
        renderShopView();
        return;
      }

      if (e.target.closest('[data-close-go-shop]')) {
        closeAllDrawers();
        navigateTo('shop', { filterCat: 'All' });
        return;
      }

      // Cart drawer item actions
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) {
        addToCart(inc.dataset.cartInc, 1, inc.dataset.variant);
        return;
      }
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) {
        const item = cart.find(i => i.productId === dec.dataset.cartDec && i.variant === dec.dataset.variant);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) cart = cart.filter(i => i !== item);
          persistCart(); updateHeaderBadges(); renderCartDrawer();
        }
        return;
      }
      const rm = e.target.closest('[data-cart-rm]');
      if (rm) {
        cart = cart.filter(i => !(i.productId === rm.dataset.cartRm && i.variant === rm.dataset.variant));
        persistCart(); updateHeaderBadges(); renderCartDrawer();
        return;
      }

      // Wishlist drawer actions
      const w2c = e.target.closest('[data-wish-to-cart]');
      if (w2c) {
        const id = w2c.dataset.wishToCart;
        addToCart(id, 1);
        wishlist = wishlist.filter(x => x !== id);
        persistWishlist(); updateHeaderBadges(); renderWishlistDrawer();
        return;
      }
      const wrm = e.target.closest('[data-wish-rm]');
      if (wrm) {
        toggleWishlist(wrm.dataset.wishRm);
        return;
      }
    });

    // Header actions
    $('#open-search-btn').addEventListener('click', openSearchOverlay);
    $('#close-search-btn').addEventListener('click', closeSearchOverlay);
    $('#global-search-input').addEventListener('input', e => renderGlobalSearchResults(e.target.value));
    $('#global-search-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const q = e.target.value.trim();
        closeSearchOverlay();
        navigateTo('shop', { filterCat: 'All', search: q });
      }
    });

    $('#open-cart-btn').addEventListener('click', () => openDrawer('cart'));
    $('#close-cart-btn').addEventListener('click', closeAllDrawers);
    $('#open-wishlist-btn').addEventListener('click', () => openDrawer('wishlist'));
    $('#close-wishlist-btn').addEventListener('click', closeAllDrawers);
    $('#mobile-menu-toggle').addEventListener('click', () => openDrawer('mobile-nav'));
    $('#close-mobile-nav').addEventListener('click', closeAllDrawers);
    $('#drawer-overlay').addEventListener('click', closeAllDrawers);

    $('#clear-wishlist-btn').addEventListener('click', () => {
      wishlist = []; persistWishlist(); updateHeaderBadges(); renderWishlistDrawer();
      showToast('Wishlist cleared.', 'info');
    });

    // Promo code apply
    $('#apply-promo-btn').addEventListener('click', () => {
      const code = $('#promo-code-input').value.trim().toUpperCase();
      if (!code) { showToast('Enter a promo code first.', 'info'); return; }
      if (code === state.settings.promoCode) {
        activePromo = { code };
        saveJSON(STORAGE_KEYS.promo, activePromo);
        $('#promo-code-input').value = '';
        renderCartDrawer();
        showToast(`Promo code ${code} applied!`, 'success');
      } else {
        showToast(`Invalid promo code. Try ${state.settings.promoCode}.`, 'error');
      }
    });

    $('#proceed-checkout-btn').addEventListener('click', openCheckoutModal);

    // Modal closing
    $('#modal-close-btn').addEventListener('click', closeModal);
    $('#modal-backdrop').addEventListener('click', e => {
      if (e.target === $('#modal-backdrop')) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal(); closeAllDrawers(); closeSearchOverlay();
      }
    });

    // Shop filters
    $('#shop-search-input').addEventListener('input', e => {
      shopFilter.search = e.target.value;
      renderShopView();
    });
    $('#shop-search-clear').addEventListener('click', () => {
      shopFilter.search = '';
      renderShopView();
    });
    $('#shop-price-filter').addEventListener('change', e => {
      shopFilter.price = e.target.value;
      renderShopView();
    });
    $('#shop-sort-select').addEventListener('change', e => {
      shopFilter.sort = e.target.value;
      renderShopView();
    });
    const resetShop = () => {
      shopFilter = { search: '', category: 'All', subcategory: 'All', price: 'all', sort: 'featured' };
      renderShopView();
    };
    $('#shop-reset-filters').addEventListener('click', resetShop);
    $('#empty-reset-btn').addEventListener('click', resetShop);

    // Account Auth Tabs
    $$('.auth-tab').forEach(tab => tab.addEventListener('click', () => {
      $$('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      $$('.auth-form').forEach(f => f.classList.remove('active'));
      $(`#customer-${tab.dataset.authTab}-form`)?.classList.add('active');
    }));

    $('#fill-demo-customer').addEventListener('click', () => {
      $('#login-email').value = 'ananya@example.com';
      $('#login-password').value = 'demo123';
    });

    // Customer Login
    $('#customer-login-form').addEventListener('submit', e => {
      e.preventDefault();
      const email = $('#login-email').value.trim().toLowerCase();
      const pass = $('#login-password').value;
      const cust = state.customers.find(c => c.email.toLowerCase() === email && c.password === pass);
      if (!cust) {
        showToast('Invalid email or password. Try the demo auto-fill button.', 'error');
        return;
      }
      currentCustomerId = cust.id;
      saveJSON(STORAGE_KEYS.customerSession, currentCustomerId);
      currentAccountTab = 'overview';
      renderAccountView();
      showToast(`Welcome back, ${cust.name.split(' ')[0]}!`, 'success');
    });

    // Customer Register
    $('#customer-register-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#reg-name').value.trim();
      const email = $('#reg-email').value.trim().toLowerCase();
      const phone = $('#reg-phone').value.trim();
      const pass = $('#reg-password').value;
      const conf = $('#reg-confirm').value;

      if (!name || !email || !phone || pass.length < 6) {
        showToast('Please complete all fields (password min. 6 chars).', 'error'); return;
      }
      if (pass !== conf) {
        showToast('Passwords do not match.', 'error'); return;
      }
      if (state.customers.some(c => c.email.toLowerCase() === email)) {
        showToast('An account with this email already exists.', 'error'); return;
      }

      const newCust = {
        id: `CUST-${1001 + state.customers.length + Math.floor(Math.random() * 50)}`,
        name, email, phone, password: pass, preferences: '',
        joinedAt: new Date().toISOString(), addresses: []
      };
      state.customers.unshift(newCust);
      persistState();
      currentCustomerId = newCust.id;
      saveJSON(STORAGE_KEYS.customerSession, currentCustomerId);
      currentAccountTab = 'overview';
      renderAccountView();
      showToast('Welcome to JAYASHANKAR! Your account is ready.', 'success');
    });

    // Guest Enquiry
    $('#guest-enquiry-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#geq-name').value.trim();
      const email = $('#geq-email').value.trim();
      const msg = $('#geq-message').value.trim();
      if (!name || !email || !msg) { showToast('Please fill name, email, and message.', 'error'); return; }
      state.enquiries.unshift({
        id: `ENQ-${Math.floor(100 + Math.random() * 900)}`,
        customerId: null, name, email, phone: $('#geq-phone').value.trim(),
        subject: $('#geq-subject').value, message: msg, status: 'Open', reply: '', date: new Date().toISOString()
      });
      persistState();
      $('#guest-enquiry-form').reset();
      showToast('Thank you! Our concierge has received your enquiry.', 'success');
    });

    // Account Sub-navigation
    $$('.account-nav-btn[data-account-tab]').forEach(btn => btn.addEventListener('click', () => {
      currentAccountTab = btn.dataset.accountTab;
      renderAccountView();
    }));

    $('#customer-logout-btn').addEventListener('click', () => {
      currentCustomerId = null;
      saveJSON(STORAGE_KEYS.customerSession, null);
      renderAccountView();
      showToast('You have signed out.', 'info');
    });

    // Admin Login
    $('#fill-demo-admin').addEventListener('click', () => {
      $('#admin-email').value = state.settings.adminEmail;
      $('#admin-password').value = state.settings.adminPassword;
    });

    $('#admin-login-form').addEventListener('submit', e => {
      e.preventDefault();
      const email = $('#admin-email').value.trim().toLowerCase();
      const pass = $('#admin-password').value;
      if (email === state.settings.adminEmail.toLowerCase() && pass === state.settings.adminPassword) {
        adminLoggedIn = true;
        saveJSON(STORAGE_KEYS.adminSession, true);
        navigateTo('admin', { adminSection: 'overview' });
        showToast('Welcome to the Admin Atelier.', 'success');
      } else {
        showToast('Invalid administrator credentials.', 'error');
      }
    });

    // Admin Sidebar & Topbar Controls
    $$('.admin-nav-btn[data-admin-section]').forEach(b => b.addEventListener('click', () => {
      switchAdminSection(b.dataset.adminSection);
    }));
    $('#admin-view-store-btn').addEventListener('click', () => navigateTo('home'));
    $('#admin-logout-btn').addEventListener('click', () => {
      adminLoggedIn = false;
      saveJSON(STORAGE_KEYS.adminSession, false);
      navigateTo('home');
      showToast('Logged out of Admin Atelier.', 'info');
    });
    $('#admin-quick-add-product').addEventListener('click', () => {
      switchAdminSection('products');
      openProductModal(null);
    });
    $('#admin-menu-toggle').addEventListener('click', () => {
      $('#admin-sidebar').classList.add('open');
      $('#admin-sidebar-overlay').classList.add('open');
    });
    const closeAdminSidebar = () => {
      $('#admin-sidebar').classList.remove('open');
      $('#admin-sidebar-overlay').classList.remove('open');
    };
    $('#admin-sidebar-close').addEventListener('click', closeAdminSidebar);
    $('#admin-sidebar-overlay').addEventListener('click', closeAdminSidebar);
  }

  /* ------------------------------------------------------------------------
     26. BOOTSTRAP
     ------------------------------------------------------------------------ */
  function init() {
    syncBrandSettings();
    updateHeaderBadges();
    bindEvents();
    renderHomeView();
    attachImageFallbacks(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
