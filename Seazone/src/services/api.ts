import { Property, PropertyFilters } from '@/types/property';
import axios from 'axios';

const API_BASE_URL = 'https://mock-api-temporada.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export class PropertyService {
  static async getProperties(filters?: PropertyFilters): Promise<Property[]> {
    try {
      const params = new URLSearchParams();
      
      // Filtros suportados pela API
      if (filters?.propertyType) params.append('type', filters.propertyType);
      if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString());
      if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
      if (filters?.maxGuests) params.append('maxGuests', filters.maxGuests.toString());
      if (filters?.bedrooms) params.append('bedrooms', filters.bedrooms.toString());
      if (filters?.availableOnly) params.append('available', 'true');
      if (filters?.amenities && filters.amenities.length > 0) {
        params.append('amenities', filters.amenities.join(','));
      }

      const response = await api.get(`/properties?${params.toString()}`);
      let properties: Property[] = response.data;
      
      // Filtros aplicados no frontend (não suportados pela API) ou eu não sabia fazer com a api
      if (filters?.city) {
        properties = properties.filter(property => 
          property.location.city.toLowerCase().includes(filters.city!.toLowerCase())
        );
      }
      
      if (filters?.state) {
        properties = properties.filter(property => 
          property.location.state.toLowerCase().includes(filters.state!.toLowerCase())
        );
      }

      return properties;
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw new Error('Falha ao carregar propriedades');
    }
  }

  static async getPropertyById(id: string): Promise<Property> {
    try {
      const response = await api.get(`/properties/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching property:', error);
      throw new Error('Falha ao carregar propriedade');
    }
  }

  static async getAvailableCities(): Promise<string[]> {
    try {
      const response = await api.get('/properties');
      const properties: Property[] = response.data;
      
      // Extrair todas as cidades únicas
      const allCities = properties.map(property => property.location.city);
      const uniqueCities = Array.from(new Set(allCities)).sort();
      
      return uniqueCities;
    } catch (error) {
      console.error('Error fetching cities:', error);
      return [];
    }
  }

  static async getAvailableStates(): Promise<string[]> {
    try {
      const response = await api.get('/properties');
      const properties: Property[] = response.data;
      
      const allStates = properties.map(property => property.location.state);
      const uniqueStates = Array.from(new Set(allStates)).sort();
      
      return uniqueStates;
    } catch (error) {
      console.error('Error fetching states:', error);
      return [];
    }
  }

  static async getAvailableAmenities(): Promise<string[]> {
    try {
      const response = await api.get('/properties');
      const properties: Property[] = response.data;
      
      // Extrair todas as comodidades únicas
      const allAmenities = properties.flatMap(property => property.amenities);
      const uniqueAmenities = Array.from(new Set(allAmenities)).sort();
      
      return uniqueAmenities;
    } catch (error) {
      console.error('Error fetching amenities:', error);
      return [];
    }
  }
}

export default api;
