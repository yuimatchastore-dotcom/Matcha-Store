import { useCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@/hooks/use-orders";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Separator } from "@/components/ui/separator";

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const { mutate: createOrder, isPending } = useCreateOrder();
  const [, setLocation] = useLocation();

  const handleCheckout = () => {
    if (items.length === 0) return;

    createOrder(
      {
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      },
      {
        onSuccess: () => {
          clearCart();
          setLocation("/success");
        },
      }
    );
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background" dir="rtl">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-md mx-auto space-y-6">
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🛒</span>
            </div>
            <h2 className="text-3xl font-display font-bold">سلتك فارغة</h2>
            <p className="text-muted-foreground">لم تقم بإضافة أي منتجات للسلة بعد.</p>
            <Link href="/">
              <Button size="lg" className="w-full mt-4 rounded-xl text-lg font-bold py-6">
                تسوق الآن
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-display font-bold mb-8 text-right">سلة المشتريات</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-card p-4 rounded-2xl border border-border flex gap-4 items-center shadow-sm">
                <div className="w-24 h-24 bg-secondary/30 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 text-right">
                  <h3 className="font-display font-bold text-lg">{item.name}</h3>
                  <p className="text-primary font-bold mt-1">{item.price} ر.س</p>
                </div>

                <div className="flex items-center gap-3 bg-secondary/50 rounded-lg p-1">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 hover:bg-white rounded-md transition-colors text-primary"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="font-bold w-4 text-center text-sm">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 hover:bg-white rounded-md transition-colors text-primary"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card p-8 rounded-3xl border border-border shadow-lg sticky top-24">
              <h3 className="text-xl font-display font-bold mb-6 text-right">ملخص الطلب</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>المجموع الفرعي</span>
                  <span>{total()} ر.س</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>الضريبة (15%)</span>
                  <span>{(total() * 0.15).toFixed(2)} ر.س</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold text-foreground">
                  <span>الإجمالي</span>
                  <span className="text-primary">{(total() * 1.15).toFixed(2)} ر.س</span>
                </div>
              </div>

              <Button 
                onClick={handleCheckout}
                disabled={isPending}
                className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold py-6 text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                {isPending ? "جاري الطلب..." : "إتمام الشراء"}
              </Button>
              
              <Link href="/" className="block mt-4 text-center text-sm text-muted-foreground hover:text-primary transition-colors">
                متابعة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
