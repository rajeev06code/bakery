"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Cake, Cookie, Donut, Wheat, Search, Settings2 } from "lucide-react";
import type { ProductCategory } from "@/lib/types";
import { CategoryModal } from "@/components/category-modal";

const categories = [
  { name: "Breads" as ProductCategory, icon: Wheat },
  { name: "Cakes" as ProductCategory, icon: Cake },
  { name: "Sweets" as ProductCategory, icon: Cookie },
  { name: "Sweets" as ProductCategory, icon: Donut, displayName: "Donuts" },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);

  const openCategoryModal = (category: ProductCategory) => {
    setSelectedCategory(category);
  };

  const closeCategoryModal = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Special Offer Section */}
      <section className="bg-primary/10 w-full mb-6">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-12">
            <div className="flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-6">
                <div className="flex-shrink-0">
                    <Image src="https://picsum.photos/seed/201/200/200" alt="Special Offer" width={100} height={100} className="rounded-full object-cover md:w-[150px] md:h-[150px]" data-ai-hint="dessert pastry"/>
                </div>
                <div className="flex-grow">
                    <p className="text-lg font-medium text-primary">Sweet Deals Just For You</p>
                    <h2 className="text-3xl md:text-5xl font-bold">Up to 50% Off</h2>
                    <p className="text-muted-foreground mt-2 max-w-md mx-auto md:mx-0">on selected cakes and pastries this week! Don't miss out on these delicious savings.</p>
                    <Button asChild size="lg" className="mt-4 rounded-full">
                        <Link href="/products">Shop Now</Link>
                    </Button>
                </div>
            </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6">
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
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
        </div>

      </div>
      <CategoryModal
        open={!!selectedCategory}
        onOpenChange={(isOpen) => !isOpen && closeCategoryModal()}
        category={selectedCategory}
      />
    </div>
  );
}
