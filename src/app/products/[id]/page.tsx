import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProductDetailsClient } from '@/components/product-details-client';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-0 md:px-6 md:py-12 h-full">
       <div className="max-w-5xl mx-auto h-full">
         <ProductDetailsClient product={product} />
       </div>
    </div>
  );
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
