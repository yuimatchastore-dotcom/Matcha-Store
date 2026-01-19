import { Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "تمت الإضافة للسلة",
      description: `تم إضافة ${product.name} إلى سلة مشترياتك.`,
      className: "bg-primary text-primary-foreground",
    });
  };

  return (
    <div className="group bg-card rounded-3xl overflow-hidden border border-border/50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary/30">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-6 text-right">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold font-display">{product.name}</h3>
          <span className="text-lg font-bold text-primary">{product.price} ر.س</span>
        </div>
        
        <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
          {product.description}
        </p>
        
        <Button 
          onClick={handleAddToCart}
          className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold py-6 group-hover:shadow-lg group-hover:shadow-primary/25 transition-all"
        >
          <ShoppingCart className="w-5 h-5 ml-2" />
          أضف للسلة
        </Button>
      </div>
    </div>
  );
}
