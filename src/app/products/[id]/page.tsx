import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProductDetailsClient } from '@/components/product-details-client';
import { Card, CardContent } from '@/components/ui/card';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <Card>
            <CardContent className="p-6 md:p-8">
                <ProductDetailsClient product={product} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
