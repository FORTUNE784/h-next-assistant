export interface Store {
  id: string;
  name: string;
  description: string;
}

export interface ProductData {
  name: string;
  category: string;
  features: string;
  targetAudience: string;
  priceRange: string;
}

export interface TrendData {
  name: string;
  description: string;
  keywords: string;
}

export interface GenerateRequest {
  store: Store;
  product: ProductData;
  trend: TrendData;
}

export const STORES: Store[] = [
  { id: "fashion", name: "Fashion & Apparel", description: "Clothing, shoes, and accessories" },
  { id: "electronics", name: "Electronics & Tech", description: "Gadgets, devices, and tech accessories" },
  { id: "home", name: "Home & Living", description: "Furniture, decor, and household items" },
  { id: "beauty", name: "Beauty & Wellness", description: "Skincare, makeup, and wellness products" },
  { id: "sports", name: "Sports & Outdoors", description: "Fitness equipment and outdoor gear" },
];

export const EMPTY_PRODUCT: ProductData = {
  name: "",
  category: "",
  features: "",
  targetAudience: "",
  priceRange: "",
};

export const EMPTY_TREND: TrendData = {
  name: "",
  description: "",
  keywords: "",
};
