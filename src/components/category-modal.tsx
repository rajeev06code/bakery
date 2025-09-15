"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import type { ProductCategory, Product } from "@/lib/types";
import { useCart } from "@/hooks/use-cart.tsx";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { ProductDetailsModal } from "./product-details-modal";

interface CategoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: ProductCategory | null;
}

export function CategoryModal({ open, onOpenChange, category }: CategoryModalProps) {
  const { toast } = useToast();
  const { items, addToCart, updateQuantity } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    return products.filter((product) => product.category === category);
  }, [category]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const getCartItem = (productId: string) => {
    return items.find((item) => item.product.id === productId);
  };
  
  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
  }

  const closeProductModal = () => {
    setSelectedProduct(null);
  }


  if (!category) return null;

  return (
    <>
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-md p-0 flex flex-col h-full md:h-[90vh]">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-2xl font-bold font-headline">{category}</DialogTitle>
          <DialogDescription>
            Browse our delicious selection of {category.toLowerCase()}.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-grow px-6">
          <div className="space-y-4 pb-24">
            {categoryProducts.map((product) => {
              const cartItem = getCartItem(product.id);
              return (
                <div key={product.id} className="flex items-center gap-4" onClick={() => openProductModal(product)} role="button">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={80}
                    height={80}
                    className="rounded-lg object-cover aspect-square"
                  />
                  <div className="flex-grow">
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                  </div>
                  {cartItem ? (
                     <div className="flex items-center gap-1 bg-secondary rounded-full p-1" onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => updateQuantity(cartItem.product.id, cartItem.quantity - 1)}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-6 text-center font-bold text-sm">{cartItem.quantity}</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => updateQuantity(cartItem.product.id, cartItem.quantity + 1)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                      onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                      }}
                    >
                      <Plus className="mr-2 h-4 w-4" /> Add
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollArea>
        {totalItems > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t">
             <Button asChild size="lg" className="w-full rounded-full text-base">
                <Link href="/cart" onClick={() => onOpenChange(false)}>
                    <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-2">
                             <ShoppingCart className="h-5 w-5" />
                            <span>{totalItems} Item{totalItems > 1 ? 's' : ''}</span>
                        </div>
                        <div className="font-bold">
                            <span>Proceed to Cart</span>
                            <span className="ml-2">${totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </Link>
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
    <ProductDetailsModal
        open={!!selectedProduct}
        onOpenChange={(isOpen) => !isOpen && closeProductModal()}
        product={selectedProduct}
      />
    </>
  );
}
