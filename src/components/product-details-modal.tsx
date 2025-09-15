"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart.tsx";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { ChevronDown, Heart, Minus, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

type ProductDetailsModalProps = {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProductDetailsModal({ product, open, onOpenChange }: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart!",
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
    onOpenChange(false);
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl p-0">
          <div className="flex flex-col md:grid md:grid-cols-2 md:gap-12">
            {/* Image Section */}
            <div className="relative -mx-6 md:mx-0 md:-mt-0">
              <Image
                src={product.images[0]}
                alt={product.name}
                width={800}
                height={800}
                className="object-cover w-full h-auto aspect-square md:rounded-l-lg"
                data-ai-hint={product.category}
                priority
              />
              <Button variant="ghost" size="icon" className="absolute top-4 right-4 bg-white/50 backdrop-blur-sm rounded-full hidden md:flex">
                  <Heart className="text-foreground"/>
              </Button>
            </div>
            
            {/* Details Section */}
            <div className="bg-card rounded-t-3xl -mt-8 p-6 z-10 flex-grow flex flex-col md:rounded-none md:mt-0 md:p-8">
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <h1 className="text-2xl md:text-4xl font-bold font-headline">{product.name}</h1>
                  <Button variant="ghost" size="icon" className="rounded-full md:hidden -mt-2">
                      <Heart className="text-foreground"/>
                  </Button>
                </div>
                <p className="text-2xl font-bold text-primary my-4">${product.price.toFixed(2)}</p>
                <p className="text-muted-foreground mt-2 md:text-base">{product.description}</p>
                
                <div className="space-y-4 mt-6">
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
                      <Button size="icon" variant="ghost" className="rounded-full h-10 w-10" onClick={decreaseQuantity}>
                        <Minus className="w-4 h-4"/>
                      </Button>
                      <span className="font-bold w-6 text-center text-lg">{quantity}</span>
                      <Button size="icon" variant="ghost" className="rounded-full h-10 w-10" onClick={increaseQuantity}>
                        <Plus className="w-4 h-4"/>
                      </Button>
                  </div>
                  <Button size="lg" onClick={handleAddToCart} className="flex-grow rounded-full h-12 text-base">
                      Add to cart
                  </Button>
              </div>
            </div>
          </div>
      </DialogContent>
    </Dialog>
  );
}
