export interface Saree {
  id: string;
  name: string;
  category: "Mulcotton" | "Silk" | "Onam Special" | "New Arrivals";
  price: string;
  originalPrice?: string;
  details: string[];
  description: string;
  threadCount?: string;
  material: string;
  image: string;
  tag?: string;
  features: string[];
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  count: string;
  category: Saree["category"];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  sareePurchased: string;
  avatar: string;
}

export interface Booking {
  id: string;
  name: string;
  whatsapp: string;
  date: string;
  timeSlot: string;
  sareeCount: string;
  status: "Confirmed" | "Pending";
}
