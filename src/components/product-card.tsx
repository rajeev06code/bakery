"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { Plus } from "lucide-react";
import { useCart } from "@/hooks/use-cart.tsx";
import { useToast } from "@/hooks/use-toast";

type ProductCardProps = {
  product: Product;
  onProductClick: (product: Product) => void;
};

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleClick = () => {
    onProductClick(product);
  }

  return (
    <div className="group overflow-hidden rounded-2xl bg-card transition-all duration-300 shadow-sm hover:shadow-lg" onClick={handleClick} role="button">
      <div className="block p-3">
        <Image
          src={product.images[0]}
          alt={product.name}
          width={400}
          height={400}
          className="aspect-square w-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={product.category}
        />
        <div className="pt-3">
          <h3 className="text-base font-semibold truncate">{product.name}</h3>
          <div className="flex items-center justify-between mt-1">
            <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
            <Button size="icon" className="h-8 w-8 rounded-full" onClick={handleAddToCart}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
