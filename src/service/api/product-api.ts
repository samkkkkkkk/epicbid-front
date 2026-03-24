import apiClient from './client';

export interface AdminProductRequest {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  conditionGrade: 'NEW' | 'S' | 'A' | 'B' | 'C';
  price: number;
  stock: number;
}

export interface UsedProductRequest {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  conditionGrade: 'S' | 'A' | 'B' | 'C';
  price: number;
  stock: number;
  saleType: 'USED';
}

export const createAdminProduct = async (data: AdminProductRequest) => {
  const response = await apiClient.post('/api/v1/products/admin', data);
  return response.data;
};

export const createUsedProduct = async (data: UsedProductRequest) => {
  const response = await apiClient.post('/api/v1/products/used', data);
  return response.data;
};

export const getProducts = async (saleType?: string | null) => {
  const params = saleType ? { saleType } : {};
  const response = await apiClient.get('/api/v1/products', { params });
  return response.data;
};

export const getProductById = async (id: number | string) => {
  const response = await apiClient.get(`/api/v1/products/${id}`);
  return response.data;
};

export const postBid = async (productId: number | string, bidAmount: number) => {
  const response = await apiClient.post(`/api/v1/products/${productId}/bid`, { bidAmount });
  return response.data;
};
