export type Category = "footwear" | "apparel" | "electronics" | "home";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface StoreStock {
  storeId: string;
  qty: number;
  aisle: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: "USD";
  rating: number;
  reviewCount: number;
  category: Category;
  tags: string[];
  description: string;
  colors: ProductColor[];
  sizes?: string[];
  images: string[];
  arEnabled: boolean;
  storeStock: StoreStock[];
}

export interface Store {
  id: string;
  name: string;
  distanceKm: number;
  hours: string;
  coordinates: { lat: number; lng: number };
}

export interface CartLine {
  product: Product;
  size?: string;
  colorName?: string;
  qty: number;
}
