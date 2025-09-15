import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Cake, Cookie, Donut, Wheat, Search, Settings2 } from "lucide-react";

const categories = [
  { name: "Bread", href: "/products?category=Breads", icon: Wheat },
  { name: "Cakes", href: "/products?category=Cakes", icon: Cake },
  { name: "Cookies", href: "/products?category=Sweets", icon: Cookie },
  { name: "Donut", href: "/products?category=Sweets", icon: Donut },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-6">
        
        {/* Special Offer */}
        <div className="bg-primary/10 rounded-2xl p-6 flex items-center gap-4 mb-6">
            <div className="flex-shrink-0">
                <Image src="https://picsum.photos/seed/201/200/200" alt="Special Offer" width={100} height={100} className="rounded-lg object-cover" data-ai-hint="dessert pastry"/>
            </div>
            <div className="flex-grow">
                <p className="text-sm font-medium">Get special discount</p>
                <h2 className="text-2xl font-bold text-primary">Up to 50%</h2>
                <Button asChild size="sm" className="mt-2 rounded-full">
                    <Link href="/products">Get now</Link>
                </Button>
            </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search" className="pl-12 h-12 rounded-full bg-secondary border-none" />
          <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full">
            <Settings2 className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>

        {/* Categories */}
        <div className="flex items-center justify-between gap-4 mb-6 overflow-x-auto pb-2 -mx-4 px-4">
          {categories.map((category, index) => (
            <Link href={category.href} key={category.name} className="flex-shrink-0">
              <div className={`flex flex-col items-center gap-2 w-20 ${index === 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${index === 0 ? 'bg-primary/10' : 'bg-secondary'}`}>
                  <category.icon className="h-8 w-8" />
                </div>
                <p className="text-sm font-medium">{category.name}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
