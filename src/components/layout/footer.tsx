import Link from "next/link";
import { Twitter, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-foreground py-8 hidden md:block">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4">Sweet Surrender</h3>
          <p className="text-sm text-muted-foreground">Handcrafted with love, baked to perfection.</p>
        </div>
        <div>
          <h3 className="text-lg font-headline font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-sm hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/products" className="text-sm hover:text-primary transition-colors">Products</Link></li>
            <li><Link href="/pre-order" className="text-sm hover:text-primary transition-colors">Pre-Order</Link></li>
            <li><Link href="/orders" className="text-sm hover:text-primary transition-colors">Track Order</Link></li>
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
        <p>&copy; {new Date().getFullYear()} Sweet Surrender. All rights reserved.</p>
      </div>
    </footer>
  );
}
