export type ProductCategory = 'Cakes' | 'Pastries' | 'Sweets' | 'Breads';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  images: string[];
  ingredients: string[];
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Out for Delivery' | 'Delivered';
  orderDate: string;
  customerName: string;
  shippingAddress: string;
};
