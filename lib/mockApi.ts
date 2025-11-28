/**
 * Mock API functions that simulate backend calls
 * These mimic the API patterns used in the ngshop project
 */

import { Product, ApiResponse } from './types';

// Simulates network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Classic White Shirt',
    price: 49.99,
    brand: 'Fashion Co',
    imageUrl: 'https://via.placeholder.com/200x250/FFFFFF/000000?text=White+Shirt',
  },
  {
    id: '2',
    name: 'Blue Denim Jeans',
    price: 79.99,
    brand: 'Denim Brand',
    imageUrl: 'https://via.placeholder.com/200x250/4169E1/FFFFFF?text=Denim+Jeans',
  },
  {
    id: '3',
    name: 'Black Sneakers',
    price: 89.99,
    brand: 'Sport Wear',
    imageUrl: 'https://via.placeholder.com/200x250/000000/FFFFFF?text=Sneakers',
  },
  {
    id: '4',
    name: 'Leather Jacket',
    price: 199.99,
    brand: 'Premium',
    imageUrl: 'https://via.placeholder.com/200x250/8B4513/FFFFFF?text=Leather+Jacket',
  },
];

/**
 * Fetches all products from the "backend"
 * Simulates a 800ms network delay
 */
export const fetchProducts = async (): Promise<ApiResponse<Product[]>> => {
  await delay(800);
  
  // Simulate occasional errors (uncomment to test error handling)
  // if (Math.random() > 0.8) {
  //   return {
  //     error: { code: 'NETWORK_ERROR', message: 'Failed to fetch products' },
  //     httpStatus: 500,
  //   };
  // }
  
  return {
    data: mockProducts,
    httpStatus: 200,
  };
};

/**
 * Fetches a single product by ID
 */
export const fetchProductById = async (id: string): Promise<ApiResponse<Product>> => {
  await delay(300);
  
  const product = mockProducts.find(p => p.id === id);
  
  if (!product) {
    return {
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Product not found' },
      httpStatus: 404,
    };
  }
  
  return {
    data: product,
    httpStatus: 200,
  };
};

