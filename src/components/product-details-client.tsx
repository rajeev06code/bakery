"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart.tsx";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { ChevronDown, Heart } from "lucide-react";

type ProductDetailsClientProps = {
  product: Product;
};

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart!",
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <div className="flex flex-col">
      <div className="relative -mx-6 -mt-6">
        <Image
          src={product.images[0]}
          alt={product.name}
          width={800}
          height={800}
          className="object-cover w-full h-auto aspect-square"
          data-ai-hint={product.category}
          priority
        />
        <Button variant="ghost" size="icon" className="absolute top-4 right-4 bg-white/50 backdrop-blur-sm rounded-full">
            <Heart className="text-foreground"/>
        </Button>
      </div>
      
      <div className="bg-card rounded-t-3xl -mt-8 p-6 z-10 flex-grow flex flex-col">
        <div className="flex-grow">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-muted-foreground mt-2">{product.description}</p>
          <p className="text-2xl font-bold text-primary my-4">${product.price.toFixed(2)}</p>
          
          <div className="space-y-4">
              <div className="flex justify-between items-center">
                  <span className="font-medium">Size</span>
                  <Button variant="ghost" className="text-muted-foreground">
                      Choose size <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
              </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center gap-4 rounded-full bg-secondary p-1">
                <Button size="icon" variant="ghost" className="rounded-full" onClick={decreaseQuantity}>-</Button>
                <span className="font-bold w-6 text-center">{quantity}</span>
                <Button size="icon" variant="ghost" className="rounded-full" onClick={increaseQuantity}>+</Button>
            </div>
            <Button size="lg" onClick={handleAddToCart} className="flex-grow rounded-full">
                Add to cart
            </Button>
        </div>
      </div>
    </div>
  );
}
