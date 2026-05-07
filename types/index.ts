export interface Store {
  id: string;
  nameJa: string;
  descriptionJa: string;
  tone: string;
  category: string;
}

export interface ProductData {
  name: string;
  category: string;
  features: string;
  targetAudience: string;
  priceRange: string;
  photoDescription?: string;
  photo?: string;
  photoMediaType?: string;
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
