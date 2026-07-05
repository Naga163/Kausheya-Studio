import { Saree, Collection, Testimonial } from "./types";

export const BRAND_INFO = {
  name: "Kausheya Studio",
  tagline: "Handpicked Sarees Crafted for Elegance",
  subTagline: "Handpicked Mulcotton and Premium Silk Sarees delivered worldwide.",
  whatsapp: "95029 99013",
  whatsappUrl: "https://wa.me/919502999013",
  instagram: "kausheyastudio",
  instagramUrl: "https://instagram.com/kausheyastudio",
  stats: {
    followers: "32.7K+",
    happyCustomers: "10K+",
    worldwideShipped: "5K+",
    rating: "4.9/5",
  },
  policies: [
    "100% Quality Guaranteed",
    "Worldwide Insured Express Shipping",
    "Video Call Shopping Facility (for 5+ Sarees)",
    "Personalized Customer Support via DM/WhatsApp",
    "No COD available (Safe Pre-paid Orders)",
    "Strict 360° Uncut Opening Video Mandatory for claims",
  ]
};

export const COLLECTIONS: Collection[] = [
  {
    id: "mulcotton",
    title: "120 Count Mulcotton",
    subtitle: "Breathable & Ultra Soft",
    description: "Our signature handloom mulcotton sarees, renowned for their featherlight weight, exceptional breathability, and intricate gold-silver motifs.",
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=800&auto=format&fit=crop",
    count: "45+ Styles",
    category: "Mulcotton"
  },
  {
    id: "premium-silk",
    title: "Royal Silk & Kanchipuram",
    subtitle: "Pure Ethnic Luxury",
    description: "Lustrous heritage weaves featuring magnificent zari borders, rich weaves, and stunning traditional motifs crafted for high-end celebrations.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    count: "30+ Weaves",
    category: "Silk"
  },
  {
    id: "onam-special",
    title: "Kanchi Border Onam Special",
    subtitle: "Festive Ivory Harmony",
    description: "Classic pristine cream/ivory foundation contrasted beautifully with rich gold zari borders and gorgeous purple, maroon, or orange bands.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
    count: "Limited Edition",
    category: "Onam Special"
  },
  {
    id: "new-arrivals",
    title: "Handpicked New Arrivals",
    subtitle: "Fresh From the Loom",
    description: "Our latest weekly releases featuring lotus embroidery, custom pom-poms, and modern pastel palettes for the contemporary woman.",
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=800&auto=format&fit=crop",
    count: "Newly Released",
    category: "New Arrivals"
  }
];

export const SAREES: Saree[] = [
  {
    id: "s1",
    name: "Kanchi Border Onam Special",
    category: "Onam Special",
    price: "1099",
    originalPrice: "1899",
    description: "Prise-winning 120 Count premium Mulcotton saree with gorgeous traditional Kanchi golden zari border. Extremely soft texture, lightweight feel, and elegant traditional motifs.",
    material: "120 Count Mulcotton (Handpicked)",
    threadCount: "120 Count",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
    tag: "Onam Special",
    details: [
      "120 Count Premium Weaving",
      "Soft & Highly Breathable Cotton",
      "Traditional Kanchi Border in Gold Zari",
      "Lightweight & Comfortable for 12+ Hour Wear",
      "Elegant Pallu with Handmade Fringe details"
    ],
    features: [
      "Authentic handloom touch",
      "Premium Quality Guaranteed",
      "Contrast Blouse Fabric Included",
      "Feather-light: ~320 grams"
    ]
  },
  {
    id: "s2",
    name: "Lotus Silver Embossed Mulcotton",
    category: "Mulcotton",
    price: "1199",
    originalPrice: "1999",
    description: "Gorgeous hand-blocked or embroidered Lotus motifs in metallic silver threads on a premium vibrantly dyed mulcotton base. Comes with contrast colored pom-pom details.",
    material: "Pure Mulcotton",
    threadCount: "100 Count Super-Soft",
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=800&auto=format&fit=crop",
    tag: "Best Seller",
    details: [
      "Metallic Silver Lotus Block/Embroidery Work",
      "Feather-soft Mulcotton fabric",
      "Contrasting handmade tassels/pom-poms on the Pallu",
      "Rich organic vegetable dyes",
      "Width: 44 inches, Length: 6.3 meters (with blouse)"
    ],
    features: [
      "Beautiful color range (Vibrant Yellow, Emerald, Deep Purple)",
      "Breathable summer-friendly build",
      "Authentic Kausheya weave",
      "Pre-shrunk material"
    ]
  },
  {
    id: "s3",
    name: "Heritage Kanchipuram Silk Saree",
    category: "Silk",
    price: "4299",
    originalPrice: "6999",
    description: "Luxurious royal purple silk saree draped with pure gold zari borders, featuring intricate peacock and floral designs. A masterpiece made for wedding events and traditional celebrations.",
    material: "Pure Mulberry Silk Blend",
    threadCount: "Heritage Silk Weave",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop",
    tag: "Luxury Weave",
    details: [
      "Exquisite Pure Gold-Threaded Zari",
      "Lustrous Mulberry Silk material",
      "Extremely rich Pallu with dense floral designs",
      "Sourced directly from master artisans",
      "Stately fall and drape accentuating elegance"
    ],
    features: [
      "Authentic Silk Mark standard craft",
      "Includes premium silk blouse piece",
      "Intense color fastness",
      "Highly durable heirloom saree"
    ]
  },
  {
    id: "s4",
    name: "Flamingo Bloom Chanderi Silk",
    category: "New Arrivals",
    price: "1499",
    originalPrice: "2499",
    description: "A playful yet regal representation from our video call selections. Adorned with beautiful hand-painted or embroidered Flamingo figures, completed with dual gold zari stripes.",
    material: "Chanderi Silk Cotton",
    threadCount: "Semi-Transparent Premium",
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=800&auto=format&fit=crop",
    tag: "New Release",
    details: [
      "Exclusive Flamingo motifs styled with embroidery",
      "Beautiful contrasting border colors with tassels",
      "Perfect balance of silk sheen and cotton comfort",
      "Includes running designer blouse fabric",
      "Suited for formal gatherings and kitty parties"
    ],
    features: [
      "Limited edition exclusive design",
      "Unique contemporary motif",
      "Rich golden zari border stripes",
      "Easy-to-drape stiffness"
    ]
  },
  {
    id: "s5",
    name: "Crimson Royal Zari Banarasi",
    category: "Silk",
    price: "4899",
    originalPrice: "7999",
    description: "Stunning, high-end deep crimson red silk saree with all-over intricate gold zari creepers (Jaal work). Beautifully represents the luxury and prestige of traditional Indian brides.",
    material: "Banarasi Silk",
    threadCount: "Dense Artisan Zari",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    tag: "Festive Pick",
    details: [
      "All-over gold zari weave",
      "Vibrant classic Indian Crimson Red",
      "Magnificent designer border and heavy pallu",
      "Excellent heavy weight and crisp drape",
      "Ideal for weddings and high-profile festivals"
    ],
    features: [
      "Traditional bridal heritage look",
      "Premium weight of authentic silk",
      "Free designer latkan tassels on pallu",
      "Includes plain heavy silk blouse with border"
    ]
  },
  {
    id: "s6",
    name: "Pastel Lotus Sage Mulcotton",
    category: "Mulcotton",
    price: "1249",
    originalPrice: "1999",
    description: "A calming pastel sage green base highlighted by soft silver lotus embroideries. The ultimate lightweight summer drape that looks extremely sophisticated.",
    material: "120 Count Mulcotton",
    threadCount: "120 Count Fine Yarn",
    image: "https://images.unsplash.com/photo-1590736969955-71cb94801759?q=80&w=800&auto=format&fit=crop",
    tag: "Trending",
    details: [
      "Fine 120 Count premium thread count",
      "Elegant pastel sage green shade",
      "Delicate silver lotus floral bootis",
      "Extremely soft and adapts to body shape beautifully",
      "Hand-finished thread tassels"
    ],
    features: [
      "Handmade by rural weavers",
      "100% skin friendly organic cotton",
      "Breathable and sweat absorbent",
      "Highly durable weave structure"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Anjali Deshmukh",
    location: "Mumbai",
    text: "I was hesitant to buy sarees on Instagram, but Kausheya Studio's video call shopping was a game-changer! They showed me 8 different Mulcotton sarees, and the quality is incredibly soft. Ordered 5 and got them delivered in 3 days. Highly recommend!",
    rating: 5,
    sareePurchased: "120 Count Mulcotton (Onam Special)",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "t2",
    name: "Dr. Kavitha Ramaswamy",
    location: "Chennai",
    text: "The Kanchi Border Onam Special saree is exactly as pictured. Beautiful gold borders, lightweight mulcotton, perfect for Chennai's weather. The customer support on WhatsApp is very personalized and polite. They even guided me on styling!",
    rating: 5,
    sareePurchased: "Kanchi Border Onam Special Saree",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "t3",
    name: "Sneha Nair",
    location: "Singapore",
    text: "Amazing international delivery. I received my parcel in Singapore within 5 days of placing the order via WhatsApp! The unboxing instruction video they insist on shows how professional they are about customer satisfaction. Will buy silk sarees next!",
    rating: 5,
    sareePurchased: "Lotus Silver Embossed Mulcotton Saree",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "t4",
    name: "Meera Sen",
    location: "Kolkata",
    text: "Their sarees have this beautiful, earthy premium aroma and standard weave density. The 120 count mulcotton feels like air! Definitely stands out from cheap, non-branded options. It's absolute ethnic luxury.",
    rating: 5,
    sareePurchased: "Crimson Royal Zari Banarasi",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=150&auto=format&fit=crop"
  }
];

export const AI_BOT_SCRIPT = {
  welcomeMessage: "Namaste! Welcome to Kausheya Studio's Smart Assistant. 🌸 I can help you explore our collection, calculate prices, check shipping, or guide you on how to order. How can I assist you today?",
  options: [
    {
      id: "price",
      label: "Check Saree Pricing",
      reply: "Our premium 120 Count Mulcotton sarees range from ₹1099 to ₹1299. Our heritage Silk and Banarasi collection starts from ₹4299. DM/WhatsApp us at 95029 99013 to get active catalogs! Would you like to view our current top models here?",
      nextOptions: ["mulcotton-info", "view-catalog", "order-how"]
    },
    {
      id: "video-call",
      label: "Book Video Call Shopping",
      reply: "Planning to take 5 or more sarees? 📹 We offer a personalized video call facility! You can connect with our saree experts live to examine our beautiful collection up close. You can schedule a date and time slot right on this website, or DM/WhatsApp us to lock your slot!",
      nextOptions: ["book-slot", "whatsapp-direct"]
    },
    {
      id: "unboxing",
      label: "Unboxing Rule (360° Video)",
      reply: "To ensure absolute trust and transparency, a 360° UNCUT opening video of the package is mandatory for claiming any damage or missing items. Please record continuously from all sides before opening the parcel. It is our standard safety policy to protect our lovely customers! 📦",
      nextOptions: ["shipping-info", "whatsapp-direct"]
    },
    {
      id: "shipping",
      label: "Worldwide Shipping Rates",
      reply: "We ship worldwide! ✈️ Free shipping across India. International shipping is calculated on checkout weight, usually delivered via DHL/FedEx in 5-7 business days with active tracking. No Cash on Delivery (COD) or returns accepted.",
      nextOptions: ["order-how", "whatsapp-direct"]
    }
  ],
  subReplies: {
    "mulcotton-info": "Mulcotton is a ultra-fine, premium counts weave (we use 120 count yarn). It is exceptionally soft, skin-friendly, breathable, and pre-shrunk. Ideal for daily wear and grand occasions alike! 🌸",
    "view-catalog": "You can view our collection on this page or directly message us on Instagram @kausheyastudio where we post daily Reels and Stories showing our handpicked weaves!",
    "order-how": "Ordering is super easy! Simply take a screenshot of your favorite saree, tap the 'WhatsApp Us' button or chat directly at +91 95029 99013, send us the picture, and we will confirm availability and share payment options immediately! 📱",
    "book-slot": "Great choice! Use the video call schedule booking form just below in the 'Video Shopping' section to pick a convenient date & time! It takes less than a minute.",
    "whatsapp-direct": "Perfect! Click the green floating WhatsApp button or WhatsApp us directly at 95029 99013 to chat with a live representative immediately. Happy Shopping! 🛍️"
  }
};
