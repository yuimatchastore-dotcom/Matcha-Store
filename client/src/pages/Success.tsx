import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function Success() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="max-w-md mx-auto space-y-8 animate-in zoom-in duration-500">
          <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
            <CheckCircle className="w-16 h-16" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-display font-bold text-primary">شكراً لطلبك!</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              تم استلام طلبك بنجاح. سنقوم بتجهيز الماتشا الرائعة وإرسالها إليك في أقرب وقت.
            </p>
          </div>

          <div className="pt-8">
            <Link href="/">
              <Button size="lg" className="rounded-xl px-8 py-6 text-lg font-bold shadow-lg shadow-primary/20">
                العودة للرئيسية
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
