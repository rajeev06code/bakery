"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/pre-order", label: "Pre-Order" },
  { href: "/orders", label: "Track Order" },
];

export function Header() {
  const pathname = usePathname();

  const getTitle = () => {
    if (pathname === '/') return 'Home';
    if (pathname.startsWith('/products/')) return '';
    if (pathname === '/products') return 'Our Collection';
    if (pathname === '/cart') return 'My Cart';
    if (pathname === '/checkout') return 'Checkout';
    if (pathname.startsWith('/orders/')) return 'Order Details';
    if (pathname === '/orders') return 'My Orders';
    if (pathname === '/login') return 'Login';
    if (pathname === '/signup') return 'Sign Up';
    return '';
  }

  const title = getTitle();
  const showBackButton = !['/', '/products'].includes(pathname);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <Button variant="ghost" size="icon" asChild>
              <Link href={pathname.includes('/products/') ? '/products' : pathname.includes('/orders/') ? '/orders' : '/'} >
                <ArrowLeft />
              </Link>
            </Button>
          )}
          <h1 className="text-lg font-semibold">{title}</h1>
        </div>
      </div>
    </header>
  );
}
