export interface Vehicle {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  currency: string;
  mileage: number;
  fuelType: string;
  transmission: string;
  engineCapacity: string;
  color: string;
  bodyType: string;
  condition: "New" | "Used" | "Certified Pre-Owned";
  location: string;
  description: string;
  features: string[];
  images: string[];
  status: "available" | "sold" | "reserved";
  category: "local" | "import" | "export";
  createdAt: string;
  updatedAt: string;
}

export interface CustomerSubmission {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: number;
  askingPrice: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  condition: string;
  city: string;
  description: string;
  images: string[];
  status: "pending" | "reviewed" | "accepted" | "rejected";
  createdAt: string;
}

export interface FilterOptions {
  make?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  fuelType?: string;
  transmission?: string;
  bodyType?: string;
  condition?: string;
  category?: string;
}
