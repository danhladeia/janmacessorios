
// Types for the Janmily Acessórios application

/**
 * Interface representing a jewelry product.
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  badge?: string;
  img: string;
  rating: number;
  reviews: number;
  description?: string;
}

/**
 * Interface representing an item within the shopping cart, extending Product with quantity.
 */
export interface CartItem extends Product {
  quantity: number;
}

/**
 * Interface representing a product category for navigation.
 */
export interface Category {
  id: string;
  label: string;
  icon: string;
}
