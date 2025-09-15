"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/use-cart.tsx";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trash2, ShoppingBag, ChevronUp, ChevronDown } from "lucide-react";
import { CheckoutModal } from "@/components/checkout-modal";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart } = useCart();
  const [isCheckoutModalOpen, setCheckoutModalOpen] = useState(false);
  
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = 5.00; // Flat rate
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-12 text-center">
        <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 text-3xl font-bold">Your Cart is Empty</h1>
        <p className="mt-4 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild className="mt-6 rounded-full">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 py-6 md:py-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8 text-center md:text-left">Shopping Cart</h1>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.product.id} className="overflow-hidden rounded-2xl">
                <CardContent className="flex items-center gap-4 p-3">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    width={100}
                    height={100}
                    className="rounded-xl object-cover aspect-square"
                  />
                  <div className="flex-grow">
                    <Link href={`/products/${item.product.id}`} className="font-semibold text-base hover:underline">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.product.category}</p>
                    <p className="font-bold text-lg text-primary mt-1">${item.product.price.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-1 bg-secondary rounded-full p-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                        <ChevronUp className="h-4 w-4" />
                      </Button>
                    </div>
                     <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => removeFromCart(item.product.id)}>
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="md:col-span-1">
              <Card className="rounded-2xl shadow-lg">
                  <CardHeader>
                      <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <div className="space-y-4">
                          <div className="flex justify-between text-muted-foreground">
                              <span>Subtotal</span>
                              <span>${subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-muted-foreground">
                              <span>Shipping Fee</span>
                              <span>${shipping.toFixed(2)}</span>
                          </div>
                          <Separator className="my-2" />
                          <div className="flex justify-between font-bold text-xl">
                              <span>Total</span>
                              <span>${total.toFixed(2)}</span>
                          </div>
                      </div>
                      <Button onClick={() => setCheckoutModalOpen(true)} size="lg" className="w-full mt-6 rounded-full text-base">
                          Proceed to Checkout
                      </Button>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
      <CheckoutModal open={isCheckoutModalOpen} onOpenChange={setCheckoutModalOpen} />
    </>
  );
}
