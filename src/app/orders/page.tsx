import Link from 'next/link';
import { orders } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Your Orders</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline text-xl">Order #{order.id}</CardTitle>
                <CardDescription>
                  Placed on {new Date(order.orderDate).toLocaleDateString()}
                </CardDescription>
              </div>
              <Button asChild>
                <Link href={`/orders/${order.id}`}>Track Order</Link>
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
                <Button asChild className="mt-4">
                    <Link href="/products">Start Shopping</Link>
                </Button>
            </div>
        )}
      </div>
    </div>
  );
}
