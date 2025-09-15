import type { Product, Order } from './types';

export const products: Product[] = [
  {
    id: 'cake-1',
    name: 'Classic Chocolate Fudge Cake',
    description: 'A rich, moist chocolate cake layered with a decadent fudge frosting. Perfect for any celebration.',
    price: 35.00,
    category: 'Cakes',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zfl33kgZtlImP7_P5JWTwjLto-6UF65wzw&s', 'https://ocakes.in/storage/app/public/images/item/item-642f5ad0783b8.jpg'],
    ingredients: ['Flour', 'Sugar', 'Cocoa Powder', 'Eggs', 'Milk', 'Butter', 'Chocolate'],
  },
  {
    id: 'cake-2',
    name: 'Velvet Dream Red Velvet Cake',
    description: 'A southern classic with a hint of cocoa, topped with a luscious cream cheese frosting.',
    price: 38.00,
    category: 'Cakes',
    images: ['https://ocakes.in/storage/app/public/images/item/item-642f5ad0783b8.jpg', 'https://www.angesdesucre.com/cdn/shop/articles/Birthday_Cake_Square_5_53dd2a6f-ddc5-4cda-a777-9837060cdd2b_1600x.jpg?v=1738259304'],
    ingredients: ['Flour', 'Sugar', 'Buttermilk', 'Eggs', 'Red Food Coloring', 'Cream Cheese'],
  },
  {
    id: 'pastry-1',
    name: 'Butter Croissant',
    description: 'A flaky, buttery, and light croissant, freshly baked throughout the day. The perfect breakfast treat.',
    price: 4.50,
    category: 'Pastries',
    images: ['https://www.angesdesucre.com/cdn/shop/articles/Birthday_Cake_Square_5_53dd2a6f-ddc5-4cda-a777-9837060cdd2b_1600x.jpg?v=1738259304', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zfl33kgZtlImP7_P5JWTwjLto-6UF65wzw&s'],
    ingredients: ['Flour', 'Butter', 'Yeast', 'Sugar', 'Salt'],
  },
  {
    id: 'pastry-2',
    name: 'Almond Croissant',
    description: 'A classic croissant filled with a sweet almond frangipane and topped with toasted almonds.',
    price: 5.50,
    category: 'Pastries',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zfl33kgZtlImP7_P5JWTwjLto-6UF65wzw&s'],
    ingredients: ['Flour', 'Butter', 'Yeast', 'Almonds', 'Sugar', 'Eggs'],
  },
  {
    id: 'sweet-1',
    name: 'Assorted Macarons (Box of 6)',
    description: 'A delightful selection of our finest French macarons. Flavors may include pistachio, raspberry, vanilla, and chocolate.',
    price: 18.00,
    category: 'Sweets',
    images: ['https://ocakes.in/storage/app/public/images/item/item-642f5ad0783b8.jpg'],
    ingredients: ['Almond Flour', 'Sugar', 'Egg Whites', 'Ganache'],
  },
  {
    id: 'sweet-2',
    name: 'Decadent Chocolate Brownie',
    description: 'A fudgy, chewy brownie made with premium dark chocolate. Pure indulgence.',
    price: 4.00,
    category: 'Sweets',
    images: ['https://www.angesdesucre.com/cdn/shop/articles/Birthday_Cake_Square_5_53dd2a6f-ddc5-4cda-a777-9837060cdd2b_1600x.jpg?v=1738259304'],
    ingredients: ['Chocolate', 'Butter', 'Sugar', 'Eggs', 'Flour'],
  },
  {
    id: 'bread-1',
    name: 'Artisanal Sourdough Loaf',
    description: 'A crusty, tangy sourdough bread with a soft, open crumb. Made from a traditional starter.',
    price: 8.00,
    category: 'Breads',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zfl33kgZtlImP7_P5JWTwjLto-6UF65wzw&s'],
    ingredients: ['Flour', 'Water', 'Salt', 'Sourdough Starter'],
  },
  {
    id: 'bread-2',
    name: 'Whole Wheat Brioche',
    description: 'A soft, rich brioche loaf made with whole wheat flour for a wholesome twist.',
    price: 9.50,
    category: 'Breads',
    images: ['https://ocakes.in/storage/app/public/images/item/item-642f5ad0783b8.jpg'],
    ingredients: ['Whole Wheat Flour', 'Butter', 'Eggs', 'Sugar', 'Yeast'],
  },
];

export const orders: Order[] = [
    {
        id: 'ORD12345',
        items: [
            { product: products[0], quantity: 1 },
            { product: products[3], quantity: 2 },
        ],
        total: 44.00,
        status: 'Out for Delivery',
        orderDate: new Date().toISOString(),
        customerName: 'Jane Doe',
        shippingAddress: '123 Main St, Anytown, USA 12345',
    }
];
