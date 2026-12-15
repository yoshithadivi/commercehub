
export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
}

export const categories: Category[] = [
  {
    id: "fashion",
    name: "Fashion",
    description: "Everyday styles, made simple.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    href: "/shop/fashion",
  },
  {
    id: "electronics",
    name: "Electronics",
    description: "Technology for everyday life.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900",
    href: "/shop/electronics",
  },
  {
    id: "home",
    name: "Home & Living",
    description: "Make your space feel like home.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    href: "/shop/home",
  },
  {
    id: "beauty",
    name: "Beauty",
    description: "Little things that make a difference.",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900",
    href: "/shop/beauty",
  },
];

export const featuredProducts: Product[] = [
  {
    id: "product-1",
    name: "Classic Everyday Sneakers",
    category: "Fashion",
    price: 2499,
    originalPrice: 3299,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    badge: "Bestseller",
  },
  {
    id: "product-2",
    name: "Minimal Wireless Headphones",
    category: "Electronics",
    price: 3999,
    originalPrice: 4999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    badge: "Popular",
  },
  {
    id: "product-3",
    name: "Modern Table Lamp",
    category: "Home & Living",
    price: 1799,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
  },
  {
    id: "product-4",
    name: "Daily Skincare Essentials",
    category: "Beauty",
    price: 1299,
    originalPrice: 1599,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
    badge: "New",
  },
];
