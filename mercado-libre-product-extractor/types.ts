
export interface ProductImage {
  id: string;
  url: string;
  thumbnailUrl: string;
}

export interface TechSpecAttribute {
  id: string;
  text: string;
}

export interface TechSpecGroup {
  title: string;
  attributes: TechSpecAttribute[];
}

export interface ProductPrice {
    value: number;
    originalValue?: number;
    currencySymbol: string;
    discount?: number;
}

export interface ProductRating {
    average: number;
    count: number;
}

export interface ProductData {
  title: string;
  subtitle: string;
  price: ProductPrice;
  images: ProductImage[];
  description: string;
  technicalSpecs: TechSpecGroup[];
  seller: string;
  rating: ProductRating;
  url: string;
}
