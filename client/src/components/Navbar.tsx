import { Link } from "wouter";
import { ShoppingBag, Menu } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const cartItems = useCart((state) => state.items);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-display text-2xl font-bold text-primary flex items-center gap-2">
            <span>🍵</span>
            <span>متجر الماتشا</span>
          </Link>
          
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link>
            <Link href="/#products" className="hover:text-primary transition-colors">منتجاتنا</Link>
            <Link href="/about" className="hover:text-primary transition-colors">قصتنا</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart">
            <Button variant="ghost" className="relative p-2">
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-primary text-primary-foreground text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center animate-in zoom-in">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium hover:text-primary">الرئيسية</Link>
                <Link href="/#products" className="text-lg font-medium hover:text-primary">منتجاتنا</Link>
                <Link href="/about" className="text-lg font-medium hover:text-primary">قصتنا</Link>
                <Link href="/cart" className="text-lg font-medium hover:text-primary">السلة ({itemCount})</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
