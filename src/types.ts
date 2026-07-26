export type ProductCategory = "earbuds" | "chargers";
export type ProductTier = "premium" | "standard" | "value";

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  tier?: ProductTier;
  image: string;
  chinaRmb: number;
  ddpEuropeRmb: number;
  moq: number;
  colours: string[];
  specifications: Record<string, string>;
  packaging?: string;
  description: string;
  notes?: string[];
  plugType?: string;
  cableLength?: string;
  connectorType?: string;
};

export type DeliveryPreference = "china" | "ddp_europe";

export type EnquiryItem = {
  product: Product;
  quantity: number;
  selectedColour: string;
  deliveryPreference: DeliveryPreference;
};

export type BuyerInfo = {
  name: string;
  company: string;
  country: string;
  email: string;
  whatsapp: string;
  deliveryPreference: DeliveryPreference;
  message: string;
};

export type SortOption =
  | "featured"
  | "china_asc"
  | "china_desc"
  | "ddp_asc"
  | "ddp_desc";

export type FilterState = {
  category: "all" | ProductCategory;
  tier: "all" | ProductTier;
  search: string;
  sortBy: SortOption;
};
