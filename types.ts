export interface Product {
  name: string;
  price: number;
  stock: number;
  unit: string;
}

export interface Farmer {
  id: number;
  name: string;
  province: string;
  district: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  area: number;
  products: Product[];
  certifications: string[];
  capacity: string;
  memberSince: string;
  completedOrders: number;
  disputes: number;
  description: string;
  farming: {
    method: string;
    water: string;
    seasons: string[];
    equipment: string;
  };
}

export interface Review {
  id: number;
  buyerName: string;
  buyerAvatar: string;
  rating: number;
  comment: string;
  date: string;
  productBought: string;
}

export interface Order {
  id: string;
  farmerId: number;
  farmerName: string;
  factoryName: string;
  productName: string;
  quantity: number;
  unit: string;
  totalPrice: number;
  status: 'pending' | 'processing' | 'shipping' | 'completed' | 'canceled';
  date: string;
  trackingStep: number; // 1 to 4
  expectedDelivery: string;
  driverName?: string;
  driverPhone?: string;
  vehicleNo?: string;
  progressPercent: number;
  shippingRoute: string; // "Cần Thơ → HCM", etc.
  paymentStatus: 'paid' | 'unpaid' | 'refunding';
}

export interface NewsPost {
  id: number;
  title: string;
  summary: string;
  content: string[];
  image: string;
  tag: string;
  date: string;
  author: string;
  views: number;
}

export interface PurchaseRequest {
  id: number;
  factoryName: string;
  logo: string;
  productName: string;
  quantity: number;
  unit: string;
  priceRange: string;
  province: string;
  description: string;
  deadline: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Account {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'farmer' | 'factory' | 'admin';
  status: 'active' | 'locked';
  joinedDate: string;
  details?: string;
}

export interface Dispute {
  id: string;
  orderId: string;
  farmerName: string;
  factoryName: string;
  complainant: 'farmer' | 'factory';
  reason: string;
  amount: number;
  status: 'pending' | 'resolved';
  resolution?: string;
  date: string;
}

export interface MarketStandard {
  id: string;
  country: string;
  flag: string;
  standards: {
    pesticide: string;
    packaging: string;
    quarantine: string;
    certifications: string[];
  };
  checklists: { id: string; text: string; checked: boolean }[];
}

export interface QualityChecklistItem {
  id: number;
  text: string;
  category: string;
  checked: boolean;
}
