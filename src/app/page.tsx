
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Cake, Cookie, Donut, Wheat, Search, Settings2 } from "lucide-react";
import type { ProductCategory, Product } from "@/lib/types";
import { CategoryModal } from "@/components/category-modal";
import { ProductDetailsModal } from "@/components/product-details-modal";


const categories = [
  { name: "Breads" as ProductCategory, icon: Wheat },
  { name: "Cakes" as ProductCategory, icon: Cake },
  { name: "Sweets" as ProductCategory, icon: Cookie },
  { name: "Sweets" as ProductCategory, icon: Donut, displayName: "Donuts" },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);


  const openCategoryModal = (category: ProductCategory) => {
    setSelectedCategory(category);
  };

  const closeCategoryModal = () => {
    setSelectedCategory(null);
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
  }

  const closeProductModal = () => {
    setSelectedProduct(null);
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Special Offer Section */}
        <section className="relative w-full rounded-2xl overflow-hidden mb-8 shadow-lg h-40 md:h-52">
          <Image 
            src="https://hicaps.com.ph/wp-content/uploads/2022/12/bakery-products.jpg"
            alt="Assortment of baked goods" 
            width={1200} 
            height={150}
            className="w-full h-auto object-cover"
            data-ai-hint="bakery products"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm p-4 md:p-6 flex flex-col justify-center">
            <div className="text-white">
              <p className="text-sm font-medium">Get special discount</p>
              <h2 className="text-2xl md:text-3xl font-bold">Up to 50%</h2>
              <Button asChild size="sm" className="mt-3 rounded-full bg-white/20 backdrop-blur-sm border-white/30 border text-white hover:bg-white/30">
                <Link href="/products">Get now</Link>
              </Button>
            </div>
          </div>
        </section>


        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            {/* Search Bar */}
            <div className="relative w-full md:w-1/3">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search for treats..." className="pl-12 h-12 rounded-full bg-secondary border-none" />
              <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full">
                <Settings2 className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
             {/* Categories */}
            <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-1 md:justify-end">
              {categories.map((category) => (
                <button
                  key={category.displayName || category.name}
                  onClick={() => openCategoryModal(category.name)}
                  className="flex-shrink-0 focus:outline-none"
                >
                  <div className={`flex flex-col items-center gap-2 w-20`}>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-secondary hover:bg-primary/10 transition-colors`}>
                      <category.icon className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">{category.displayName || category.name}</p>
                  </div>
                </button>
              ))}
            </div>
        </div>

        {/* Featured Products */}
        <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-center">Featured Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onProductClick={openProductModal} />
              ))}
            </div>
        </div>

      </div>
      <CategoryModal
        open={!!selectedCategory}
        onOpenChange={(isOpen) => !isOpen && closeCategoryModal()}
        category={selectedCategory}
      />
      <ProductDetailsModal
        open={!!selectedProduct}
        onOpenChange={(isOpen) => !isOpen && closeProductModal()}
        product={selectedProduct}
      />
    </div>
  );
}
