export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  rating: number;
  reviews: number;
  colors: string[];
  sizes?: string[];
  featured?: boolean;
  trending?: boolean;
  deal?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}

export const CATEGORIES = [
  { id: "all", name: "All", icon: "grid-outline" as const },
  { id: "clothing", name: "Clothing", icon: "shirt-outline" as const },
  { id: "shoes", name: "Shoes", icon: "footsteps-outline" as const },
  { id: "accessories", name: "Accessories", icon: "watch-outline" as const },
  { id: "bags", name: "Bags", icon: "bag-outline" as const },
  { id: "electronics", name: "Tech", icon: "headset-outline" as const },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic Leather Jacket",
    price: 189.99,
    originalPrice: 249.99,
    description: "Premium Italian leather jacket with a modern slim fit. Crafted from the finest full-grain leather with a silk lining. Perfect for both casual and semi-formal occasions.",
    category: "clothing",
    rating: 4.8,
    reviews: 342,
    colors: ["#2D2D2D", "#8B4513", "#654321"],
    sizes: ["S", "M", "L", "XL"],
    featured: true,
    deal: true,
  },
  {
    id: "2",
    name: "Minimalist Canvas Sneakers",
    price: 79.99,
    description: "Lightweight canvas sneakers with memory foam insole. Clean design that pairs well with everything from jeans to chinos.",
    category: "shoes",
    rating: 4.6,
    reviews: 218,
    colors: ["#FFFFFF", "#2D2D2D", "#C4A882"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    trending: true,
  },
  {
    id: "3",
    name: "Titanium Chronograph Watch",
    price: 329.99,
    originalPrice: 399.99,
    description: "Swiss-movement chronograph with titanium case and sapphire crystal. Water resistant to 100m. A timepiece that commands attention.",
    category: "accessories",
    rating: 4.9,
    reviews: 156,
    colors: ["#C0C0C0", "#FFD700", "#2D2D2D"],
    featured: true,
  },
  {
    id: "4",
    name: "Handcrafted Leather Tote",
    price: 149.99,
    description: "Spacious tote bag made from vegetable-tanned leather. Features interior organizer pockets and a detachable shoulder strap.",
    category: "bags",
    rating: 4.7,
    reviews: 89,
    colors: ["#C4A882", "#8B4513", "#2D2D2D"],
    trending: true,
  },
  {
    id: "5",
    name: "Wireless Noise-Cancelling Headphones",
    price: 249.99,
    originalPrice: 299.99,
    description: "Premium over-ear headphones with adaptive noise cancellation. 40-hour battery life and Hi-Res Audio certified for the ultimate listening experience.",
    category: "electronics",
    rating: 4.8,
    reviews: 512,
    colors: ["#2D2D2D", "#F5F5DC", "#1B4D3E"],
    featured: true,
    deal: true,
  },
  {
    id: "6",
    name: "Merino Wool Crewneck",
    price: 89.99,
    description: "Ultra-soft merino wool sweater. Temperature regulating, breathable, and naturally odor-resistant. A wardrobe essential for any season.",
    category: "clothing",
    rating: 4.5,
    reviews: 167,
    colors: ["#1B4D3E", "#8B0000", "#2C3E50", "#F5F5DC"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    trending: true,
  },
  {
    id: "7",
    name: "Suede Chelsea Boots",
    price: 159.99,
    originalPrice: 199.99,
    description: "Classic Chelsea boots in premium suede with a Goodyear-welted sole. The elastic side panels provide a sleek silhouette and easy on/off.",
    category: "shoes",
    rating: 4.7,
    reviews: 203,
    colors: ["#C4A882", "#654321", "#2D2D2D"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    deal: true,
  },
  {
    id: "8",
    name: "Crossbody Messenger Bag",
    price: 119.99,
    description: "Water-resistant messenger bag with padded laptop compartment. Adjustable strap and quick-access front pocket for daily carry.",
    category: "bags",
    rating: 4.4,
    reviews: 78,
    colors: ["#2D2D2D", "#3C4F5C", "#8B4513"],
  },
  {
    id: "9",
    name: "Polarized Aviator Sunglasses",
    price: 129.99,
    description: "Classic aviator frame with polarized lenses. UV400 protection with anti-reflective coating. Includes premium leather case.",
    category: "accessories",
    rating: 4.6,
    reviews: 291,
    colors: ["#FFD700", "#C0C0C0", "#2D2D2D"],
    trending: true,
  },
  {
    id: "10",
    name: "Smart Fitness Tracker",
    price: 199.99,
    originalPrice: 249.99,
    description: "Advanced fitness tracker with AMOLED display, heart rate monitoring, SpO2 tracking, and 14-day battery life. 50m water resistance.",
    category: "electronics",
    rating: 4.7,
    reviews: 384,
    colors: ["#2D2D2D", "#1B4D3E", "#E8734A"],
    deal: true,
  },
  {
    id: "11",
    name: "Linen Relaxed Shirt",
    price: 69.99,
    description: "Breathable linen shirt with a relaxed fit. Perfect for warm weather with its lightweight construction and natural texture.",
    category: "clothing",
    rating: 4.3,
    reviews: 134,
    colors: ["#F5F5DC", "#87CEEB", "#2D2D2D"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "12",
    name: "Leather Card Wallet",
    price: 49.99,
    description: "Slim card wallet crafted from full-grain leather. Holds up to 8 cards with a center pocket for cash. RFID blocking technology.",
    category: "accessories",
    rating: 4.5,
    reviews: 412,
    colors: ["#2D2D2D", "#654321", "#C4A882"],
  },
];
