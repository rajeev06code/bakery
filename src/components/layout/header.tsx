
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingCart, User, Menu, Search, Settings2, ListOrdered, ClipboardList } from "lucide-react";
import { usePathname } from 'next/navigation';
import { useCart } from "@/hooks/use-cart.tsx";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "../ui/input";
import { useState } from "react";
import { AuthModal } from "../auth/auth-modal";
import { PreOrderModal } from "../pre-order-modal";
import { OrdersModal } from "../orders-modal";

const navLinks = [
  { href: "/", label: "Home" },
  { id: "pre-order", label: "Pre-Order" },
  { id: "track-order", label: "Track Order" },
];

export function Header() {
  const pathname = usePathname();
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isPreOrderModalOpen, setPreOrderModalOpen] = useState(false);
  const [isOrdersModalOpen, setOrdersModalOpen] = useState(false);

  const handleNavClick = (id?: string) => {
    if (id === 'pre-order') {
      setPreOrderModalOpen(true);
    } else if (id === 'track-order') {
      setOrdersModalOpen(true);
    }
  }

  return (
    <>
      {/* Mobile Header */}
       <header className="fixed top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
         <div className="container h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold font-headline">
              Bake Point
            </Link>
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
         </div>
       </header>


      {/* Desktop Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 hidden md:flex">
        <div className="container h-20 items-center justify-between flex gap-6">
          <Link href="/" className="text-2xl font-bold font-headline flex-shrink-0">
            Bake Point
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium">
            {navLinks.map((link) => (
              link.href ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors hover:text-primary whitespace-nowrap ${pathname === link.href ? 'text-primary' : 'text-muted-foreground'}`}
                >
                  {link.label}
                </Link>
              ) : (
                 <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="transition-colors hover:text-primary whitespace-nowrap text-muted-foreground"
                >
                  {link.label}
                </button>
              )
            ))}
          </nav>
          <div className="flex items-center gap-4 flex-grow justify-end">
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search for treats..." className="pl-12 h-10 rounded-full bg-secondary border-none" />
              <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full">
                <Settings2 className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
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
            <Button variant="ghost" size="icon" onClick={() => setAuthModalOpen(true)}>
              <User className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>
      <AuthModal open={isAuthModalOpen} onOpenChange={setAuthModalOpen} />
      <PreOrderModal open={isPreOrderModalOpen} onOpenChange={setPreOrderModalOpen} />
      <OrdersModal open={isOrdersModalOpen} onOpenChange={setOrdersModalOpen} />
    </>
  );
}
