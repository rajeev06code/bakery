"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/use-cart.tsx";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trash2, ShoppingBag, ChevronUp, ChevronDown } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart } = useCart();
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
    <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col h-full">
      <div className="flex-grow">
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.product.id} className="overflow-hidden rounded-2xl">
              <CardContent className="flex items-center gap-4 p-3">
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  width={80}
                  height={80}
                  className="rounded-xl object-cover aspect-square"
                />
                <div className="flex-grow">
                  <Link href={`/products/${item.product.id}`} className="font-semibold hover:underline">
                    {item.product.name}
                  </Link>
                  <p className="font-bold text-primary">${item.product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="w-6 text-center font-bold">{item.quantity}</span>
                    <div className="flex flex-col">
                      <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                        <ChevronUp className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeFromCart(item.product.id)}>
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      <div className="mt-8">
        <div className="space-y-2">
          <div className="flex justify-between text-muted-foreground">
            <span>Total items ({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery fee</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
        <Button asChild size="lg" className="w-full mt-6 rounded-full">
          <Link href="/checkout">Check out</Link>
        </Button>
      </div>
    </div>
  );
}
