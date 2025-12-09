import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

export const getProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PRODUCTS);
    }, 800); // Simulate network latency
  });
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PRODUCTS.find((p) => p.id === id));
    }, 800); // Simulate network latency
  });
};
