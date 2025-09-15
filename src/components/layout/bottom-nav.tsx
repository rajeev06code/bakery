"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Heart, ShoppingCart, User,Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/use-cart.tsx";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/products", icon: Compass, label: "Products" },
  { href: "/cart", icon: ShoppingCart, label: "Cart" },
  { href: "/orders", icon: User, label: "Orders" },
];

export function BottomNav() {
  const pathname = usePathname();
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t shadow-lg md:hidden z-50">
      <div className="container h-full">
        <nav className="flex justify-around items-center h-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link href={item.href} key={item.label}>
                <div
                  className={cn(
                    "flex flex-col items-center gap-1 transition-colors w-16",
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
            );
          })}
        </nav>
      </div>
    </div>
  );
}
