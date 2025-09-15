
"use client";

import Link from 'next/link';
import { orders } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from './ui/scroll-area';
import { useState } from 'react';
import { OrderDetailsModal } from './order-details-modal';
import type { Order } from '@/lib/types';


interface OrdersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrdersModal({ open, onOpenChange }: OrdersModalProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleTrackOrder = (order: Order) => {
    setSelectedOrder(order);
  }

  const handleCloseDetails = () => {
    setSelectedOrder(null);
  }

  return (
    <>
      <Dialog open={open && !selectedOrder} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold font-headline">Your Orders</DialogTitle>
            <DialogDescription>
              View the status of your recent orders.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6 py-4">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="font-headline text-xl">Order #{order.id}</CardTitle>
                    <CardDescription>
                      Placed on {new Date(order.orderDate).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <Button onClick={() => handleTrackOrder(order)}>
                    Track Order
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">Status: {order.status}</p>
                      <p className="text-muted-foreground">Total: ${order.total.toFixed(2)}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{order.items.length} item(s)</p>
                  </div>
                </CardContent>
              </Card>
            ))}
            {orders.length === 0 && (
                <div className="text-center py-16">
                    <h2 className="text-2xl font-headline">No orders yet!</h2>
                    <p className="text-muted-foreground mt-2">When you place an order, it will appear here.</p>
                    <Button asChild className="mt-4" onClick={() => onOpenChange(false)}>
                        <Link href="/#">Start Shopping</Link>
                    </Button>
                </div>
            )}
          </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
      <OrderDetailsModal open={!!selectedOrder} order={selectedOrder} onOpenChange={(isOpen) => !isOpen && handleCloseDetails()} />
    </>
  );
}
