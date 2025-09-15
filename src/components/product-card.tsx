import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { ArrowRight } from "lucide-react";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl">
      <Link href={`/products/${product.id}`}>
        <div className="overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.category}
          />
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-headline font-semibold truncate">{product.name}</h3>
          <p className="text-lg font-semibold text-primary">${product.price.toFixed(2)}</p>
          <Button variant="ghost" className="w-full justify-start p-0 h-auto mt-2 text-accent">
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Link>
    </Card>
  );
}
