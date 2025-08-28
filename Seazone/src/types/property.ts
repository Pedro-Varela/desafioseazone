export interface Property {
  id: number;
  title: string;
  description?: string;
  images: string[];
  location: {
    city: string;
    state: string;
    country: string;
  };
  pricePerNight: number;
  rating: number;
  reviewsCount: number;
  isAvailable: boolean;
  type: PropertyType;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  sizeM2: number;
  amenities: string[];
  host: {
    name: string;
    superHost: boolean;
    since: string;
  };
}

export type PropertyType = 'Apartamento' | 'Casa' | 'Chalé' | 'Cabana' | 'Flat' | 'Studio' | 'Cobertura' | 'Loft' | 'Sítio';

export interface PropertyFilters {
  city?: string;
  state?: string;
  propertyType?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  maxGuests?: number;
  bedrooms?: number;
  amenities?: string[];
  availableOnly?: boolean;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PropertyListResponse {
  properties: Property[];
  total: number;
  page: number;
  limit: number;
}
