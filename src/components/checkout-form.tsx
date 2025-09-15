"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart.tsx";
import Image from "next/image";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  address: z.string().min(10, "Please enter a valid address."),
  city: z.string().min(2, "Please enter a valid city."),
  zip: z.string().regex(/^\d{5}$/, "Please enter a valid ZIP code."),
  paymentMethod: z.enum(["upi", "card", "cod"], {
    required_error: "You need to select a payment method.",
  }),
});

interface CheckoutFormProps {
  onOrderPlaced: (orderId: string) => void;
}

export function CheckoutForm({ onOrderPlaced }: CheckoutFormProps) {
  const { items } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = 5.00;
  const total = subtotal + shipping;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      address: "",
      city: "",
      zip: "",
      paymentMethod: "card",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    const mockOrderId = "ORD" + Math.floor(Math.random() * 90000 + 10000);
    onOrderPlaced(mockOrderId);
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
      <div className="md:col-span-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card className="border-none shadow-none p-0">
              <CardHeader className="px-1 pb-4">
                <CardTitle className="font-headline text-lg">Shipping Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-1">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}/>
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl><Input placeholder="123 Sweet Lane" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}/>
                <div className="flex gap-4">
                  <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>City</FormLabel>
                      <FormControl><Input placeholder="Bakerville" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}/>
                  <FormField control={form.control} name="zip" render={({ field }) => (
                    <FormItem>
                      <FormLabel>ZIP Code</FormLabel>
                      <FormControl><Input placeholder="12345" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}/>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-none p-0">
              <CardHeader className="px-1 pb-4">
                <CardTitle className="font-headline text-lg">Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="p-1">
                <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-2">
                        <FormItem className="flex items-center space-x-3 space-y-0 p-3 rounded-md border has-[[data-state=checked]]:border-primary">
                          <FormControl><RadioGroupItem value="card" /></FormControl>
                          <FormLabel className="font-normal flex-grow cursor-pointer">Credit/Debit Card</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 p-3 rounded-md border has-[[data-state=checked]]:border-primary">
                          <FormControl><RadioGroupItem value="upi" /></FormControl>
                          <FormLabel className="font-normal flex-grow cursor-pointer">UPI</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 p-3 rounded-md border has-[[data-state=checked]]:border-primary">
                          <FormControl><RadioGroupItem value="cod" /></FormControl>
                          <FormLabel className="font-normal flex-grow cursor-pointer">Cash on Delivery (COD)</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}/>
              </CardContent>
            </Card>
            <div className="p-1 pt-4">
              <Button type="submit" size="lg" className="w-full h-12 text-base rounded-full">Place Order for ${total.toFixed(2)}</Button>
            </div>
          </form>
        </Form>
      </div>
      <div className="md:col-span-1 bg-secondary/50 rounded-lg p-6">
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="px-1 pb-4">
            <CardTitle className="font-headline text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-1">
            <ScrollArea className="h-72 pr-4">
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <Image src={item.product.images[0]} alt={item.product.name} width={64} height={64} className="rounded-md object-cover" />
                    <div>
                      <p className="font-semibold">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            </ScrollArea>
          </CardContent>
           <Separator className="my-4"/>
          <CardFooter className="flex-col space-y-2 p-1">
            <div className="w-full flex justify-between text-sm">
              <p className="text-muted-foreground">Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="w-full flex justify-between text-sm">
              <p className="text-muted-foreground">Shipping</p>
              <p>${shipping.toFixed(2)}</p>
            </div>
             <Separator className="my-2" />
            <div className="w-full flex justify-between font-bold text-lg">
              <p>Total</p>
              <p>${total.toFixed(2)}</p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
