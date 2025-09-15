"use client";

import Link from "next/link";
import { Twitter, Instagram, Facebook } from 'lucide-react';
import { useState } from "react";
import { PreOrderModal } from "../pre-order-modal";
import { OrdersModal } from "../orders-modal";

export function Footer() {
  const [isPreOrderModalOpen, setPreOrderModalOpen] = useState(false);
  const [isOrdersModalOpen, setOrdersModalOpen] = useState(false);
  
  return (
    <>
    <footer className="bg-secondary text-foreground py-8 hidden md:block">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4">Bake Point</h3>
          <p className="text-sm text-muted-foreground">Handcrafted with love, baked to perfection.</p>
        </div>
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-sm hover:text-primary transition-colors">Home</Link></li>
            <li><button onClick={() => setPreOrderModalOpen(true)} className="text-sm hover:text-primary transition-colors">Pre-Order</button></li>
            <li><button onClick={() => setOrdersModalOpen(true)} className="text-sm hover:text-primary transition-colors">Track Order</button></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-accent hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-6 w-6 text-accent hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-6 w-6 text-accent hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Bake Point. All rights reserved.</p>
      </div>
    </footer>
    <PreOrderModal open={isPreOrderModalOpen} onOpenChange={setPreOrderModalOpen} />
    <OrdersModal open={isOrdersModalOpen} onOpenChange={setOrdersModalOpen} />
    </>
  );
}
