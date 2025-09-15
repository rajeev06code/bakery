import { PreOrderForm } from "./pre-order-form";

export default function PreOrderPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-headline font-bold">Pre-Order for Your Event</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Plan ahead for your special occasion. Select your desired items and date, and we'll handle the rest.
          </p>
        </div>
        <PreOrderForm />
      </div>
    </div>
  );
}
