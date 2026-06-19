export interface ProductItem {
  name: string;
  variety?: string;
  moq: string; // e.g. "18 MT (1x20ft Container)"
  packaging: string; // e.g. "25kg or 50kg PP Bags"
  origin: string; // e.g. "Nashik, Maharashtra" or "Punjab, India"
  specs: string[];
}

export interface ProductCategory {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string; // Material symbol or Lucide icon name
  image: string; // Illustrative high-quality image link
  products: ProductItem[];
}

export interface Review {
  id: number;
  stars: number;
  text: string;
  author: string;
  role: string;
  country: string;
}

export interface LeadRequest {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
  destinationCountry: string;
}
