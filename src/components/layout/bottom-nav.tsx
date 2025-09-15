
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, User, ListOrdered, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/use-cart.tsx";
import { Button } from "../ui/button";
import { useState } from "react";
import { AuthModal } from "../auth/auth-modal";
import { OrdersModal } from "../orders-modal";
import { PreOrderModal } from "../pre-order-modal";


const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/cart", icon: ShoppingCart, label: "Cart" },
  { id: "pre-order", icon: ClipboardList, label: "Pre-order"},
  { id: "track-order", icon: ListOrdered, label: "Orders" },
];

export function BottomNav() {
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
    } else if (id === 'login') {
      setAuthModalOpen(true);
    }
  }


  return (
    <>
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t shadow-lg md:hidden z-50">
      <div className="container h-full">
        <nav className="grid grid-cols-5 items-center h-full text-center">
          {navItems.map((item) => {
            const isActive = item.href ? pathname === item.href : false;
            return (
              item.href ? (
              <Link href={item.href} key={item.label}>
                <div
                  className={cn(
                    "flex flex-col items-center gap-1 transition-colors w-16 mx-auto",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
                  )}
                >
                  <div className="relative">
                    <item.icon className="h-6 w-6" />
                    {item.label === "Cart" && totalItems > 0 && (
                      <span className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {totalItems}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium">{item.label}</span>
                </div>
              </Link>
              ) : (
                <div
                  key={item.label}
                  onClick={() => handleNavClick(item.id)}
                  className="flex flex-col items-center gap-1 transition-colors w-16 mx-auto text-muted-foreground hover:text-primary cursor-pointer"
                >
                  <item.icon className="h-6 w-6" />
                  <span className="text-xs font-medium">{item.label}</span>
                </div>
              )
            );
          })}
           <div
            onClick={() => handleNavClick('login')}
            className={cn(
                "flex flex-col items-center gap-1 transition-colors w-16 mx-auto text-muted-foreground hover:text-primary cursor-pointer"
            )}
            >
                <User className="h-6 w-6" />
                <span className="text-xs font-medium">Login</span>
            </div>
        </nav>
      </div>
    </div>
    <AuthModal open={isAuthModalOpen} onOpenChange={setAuthModalOpen} />
    <PreOrderModal open={isPreOrderModalOpen} onOpenChange={setPreOrderModalOpen} />
    <OrdersModal open={isOrdersModalOpen} onOpenChange={setOrdersModalOpen} />
    </>
  );
}
