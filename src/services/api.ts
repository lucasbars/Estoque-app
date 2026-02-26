import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Types
export interface RawMaterial {
  id: number;
  name: string;
  stock: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductRawMaterial {
  id: number;
  productId: number;
  rawMaterialId: number;
  quantity: string;
  rawMaterial: RawMaterial;
}

export interface Product {
  id: number;
  name: string;
  value: string;
  createdAt: string;
  updatedAt: string;
  rawMaterials: ProductRawMaterial[];
}

export interface ProductionSuggestion {
  productId: number;
  productName: string;
  value: number;
  quantity: number;
  totalValue: number;
}

export interface ProductionResponse {
  suggestion: ProductionSuggestion[];
  grandTotal: number;
}

// Raw Materials
export const getRawMaterials = () => api.get<RawMaterial[]>("/raw-materials");
export const createRawMaterial = (data: { name: string; stock: number }) =>
  api.post<RawMaterial>("/raw-materials", data);
export const updateRawMaterial = (
  id: number,
  data: { name: string; stock: number },
) => api.put<RawMaterial>(`/raw-materials/${id}`, data);
export const deleteRawMaterial = (id: number) =>
  api.delete(`/raw-materials/${id}`);

// Products
export const getProducts = () => api.get<Product[]>("/products");
export const createProduct = (data: {
  name: string;
  value: number;
  rawMaterials: { rawMaterialId: number; quantity: number }[];
}) => api.post<Product>("/products", data);
export const updateProduct = (
  id: number,
  data: {
    name: string;
    value: number;
    rawMaterials: { rawMaterialId: number; quantity: number }[];
  },
) => api.put<Product>(`/products/${id}`, data);
export const deleteProduct = (id: number) => api.delete(`/products/${id}`);

// Production
export const getProductionSuggestion = () =>
  api.get<ProductionResponse>("/production/suggestion");
