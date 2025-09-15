"use client";

import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';
import type { ProductCategory, Product } from '@/lib/types';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { useState } from 'react';
import { ProductDetailsModal } from '@/components/product-details-modal';

const categories: ProductCategory[] = ['Cakes', 'Pastries', 'Sweets', 'Breads'];

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get('category') as ProductCategory | null;
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;
  
  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
  }

  const closeProductModal = () => {
    setSelectedProduct(null);
  }

  return (
    <>
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Our Collection</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Baked fresh daily with the finest ingredients.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <Tabs defaultValue={selectedCategory || "all"} className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-5">
            <Link href="/products" className="w-full h-full">
                <TabsTrigger value="all" className="w-full">All</TabsTrigger>
            </Link>
            {categories.map((category) => (
                <Link key={category} href={`/products?category=${category}`} className="w-full h-full">
                    <TabsTrigger value={category} className="w-full">{category}</TabsTrigger>
                </Link>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onProductClick={openProductModal} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center col-span-full py-16">
            <h2 className="text-2xl font-headline">No products found</h2>
            <p className="text-muted-foreground mt-2">Try selecting a different category.</p>
        </div>
      )}
    </div>
     <ProductDetailsModal
        open={!!selectedProduct}
        onOpenChange={(isOpen) => !isOpen && closeProductModal()}
        product={selectedProduct}
      />
    </>
  );
}
