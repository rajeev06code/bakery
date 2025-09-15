
import { orders } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { OrderStatusTracker } from '@/components/order-status-tracker';
import Image from 'next/image';
import type { Order } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';


interface OrderDetailsModalProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDetailsModal({ order, open, onOpenChange }: OrderDetailsModalProps) {
  if (!order) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0">
        <DialogHeader className="p-6 pb-0">
            <CardTitle className="text-3xl font-headline">Order #{order.id}</CardTitle>
            <CardDescription>
              Placed on {new Date(order.orderDate).toLocaleDateString()}
            </CardDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[80vh]">
        <div className="p-6 pt-4 space-y-8">
            <div>
                <h2 className="font-headline text-xl mb-4">Order Status</h2>
                <div className="flex justify-center">
                    <OrderStatusTracker status={order.status} />
                </div>
            </div>

            <Separator />
            
            <div>
              <h2 className="font-headline text-xl mb-4">Items Ordered</h2>
              <ul className="space-y-4">
                {order.items.map((item) => (
                  <li key={item.product.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        width={64}
                        height={64}
                        className="rounded-md object-cover"
                      />
                      <div>
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} x ${item.product.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
            </div>
            
            <Separator />

            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h2 className="font-headline text-xl mb-4">Shipping Address</h2>
                    <p className="font-semibold">{order.customerName}</p>
                    <p className="text-muted-foreground">{order.shippingAddress}</p>
                </div>
                <div>
                    <h2 className="font-headline text-xl mb-4">Order Summary</h2>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>${(order.total - 5).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Shipping</span>
                            <span>$5.00</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${order.total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>

          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
