
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingCart, User, Menu } from "lucide-react";
import { usePathname } from 'next/navigation';
import { useCart } from "@/hooks/use-cart.tsx";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/pre-order", label: "Pre-Order" },
  { href: "/orders", label: "Track Order" },
];

export function Header() {
  const pathname = usePathname();
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 hidden md:flex">
      {/* Desktop Header */}
      <div className="container h-20 items-center justify-between flex">
        <Link href="/" className="text-2xl font-bold font-headline">
          Sweet Surrender
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-primary ${pathname === link.href ? 'text-primary' : 'text-muted-foreground'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart">
              <div className="relative">
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                   <span className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/login"><User className="h-6 w-6" /></Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
