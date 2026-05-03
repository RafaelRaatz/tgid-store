import axios from "axios";
import type { Product } from "@/types";

const api = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 8000,
});

export const productService = {
  getAll: async (): Promise<Product[]> => {
    const { data } = await api.get<Product[]>("/products");
    return data;
  },

  getById: async (id: number): Promise<Product> => {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },

  getByCategory: async (category: string): Promise<Product[]> => {
    const { data } = await api.get<Product[]>(`/products?category=${category}`);
    return data;
  },

  search: async (query: string): Promise<Product[]> => {
    const { data } = await api.get<Product[]>(`/products?name_like=${query}`);
    return data;
  },

  getFeatured: async (): Promise<Product[]> => {
    const { data } = await api.get<Product[]>("/products?featured=true");
    return data;
  },
};
