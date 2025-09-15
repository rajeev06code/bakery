import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { CakeSlice, Cookie, Wheat, IceCream2 } from "lucide-react";

const categories = [
  { name: "Cakes", href: "/products?category=Cakes", icon: CakeSlice },
  { name: "Pastries", href: "/products?category=Pastries", icon: Cookie },
  { name: "Sweets", href: "/products?category=Sweets", icon: IceCream2 },
  { name: "Breads", href: "/products?category=Breads", icon: Wheat },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[60vh] md:h-[80vh]">
        <Image
          src="https://picsum.photos/seed/1/1800/1200"
          alt="Artisanal cake"
          fill
          priority
          className="object-cover"
          data-ai-hint="bakery interior"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-primary-foreground p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg">
            Sweet Surrender
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/90 drop-shadow-md">
            A delightful journey into the world of artisanal bakery and sweets.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section className="w-full py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold text-center mb-10">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link href={category.href} key={category.name}>
                <Card className="group overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col items-center justify-center gap-4">
                    <category.icon className="h-12 w-12 text-accent" />
                    <h3 className="text-xl font-semibold font-headline text-center">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold text-center mb-10">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-headline font-bold mb-4">Special Offer!</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Get 15% off on all pre-orders for your special events. Plan your celebration with us!
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/pre-order">Pre-order Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
