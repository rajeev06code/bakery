"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/use-cart.tsx";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { CheckoutForm } from "./checkout-form";
import { Button } from "./ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";


interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  const [orderId, setOrderId] = useState<string | null>(null);
  const { clearCart, items } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleOrderPlaced = (newOrderId: string) => {
    setOrderId(newOrderId);
    clearCart();
    toast({
      title: "Order Placed!",
      description: "Thank you for your purchase. Your order is being processed.",
    });
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state after a delay to allow the modal to close
    setTimeout(() => {
        setOrderId(null);
    }, 300);
  }

  const handleTrackOrder = () => {
    handleClose();
    if(orderId) router.push(`/orders/${orderId}`);
  }
  
  if (items.length === 0 && open) {
    handleClose();
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl p-0">
        <div className="p-6 md:p-8">
            {orderId ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                    <CheckCircle2 className="h-20 w-20 text-green-500 mb-6" />
                    <h2 className="text-2xl font-bold font-headline">Order Placed Successfully!</h2>
                    <p className="text-muted-foreground mt-2">Your Order ID is <span className="font-bold text-primary">{orderId}</span>.</p>
                    <div className="flex gap-4 mt-8">
                        <Button onClick={handleTrackOrder}>
                            Track Your Order
                        </Button>
                        <Button variant="outline" onClick={handleClose}>
                           Continue Shopping
                        </Button>
                    </div>
                </div>
            ) : (
                <>
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold font-headline">Checkout</DialogTitle>
                        <DialogDescription>
                            Complete your order by providing the details below.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="mt-6">
                        <CheckoutForm onOrderPlaced={handleOrderPlaced} />
                    </div>
                </>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
