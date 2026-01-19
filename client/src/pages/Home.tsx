import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { ArrowLeft, Leaf } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: products, isLoading } = useProducts();

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary/30 py-20 lg:py-32">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 transform rotate-12">
            <Leaf className="w-64 h-64 text-primary" />
          </div>
          <div className="absolute bottom-10 left-10 transform -rotate-45">
            <Leaf className="w-96 h-96 text-primary" />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              أفضل جودة ماتشا في المملكة
            </span>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-foreground leading-tight">
              استمتع بطعم <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                الماتشا الأصلي
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              نقدم لكم أجود أنواع الماتشا اليابانية الفاخرة، مستوردة خصيصاً لتمنحكم تجربة تذوق استثنائية مليئة بالطاقة والحيوية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/#products" className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-1">
                تصفح المنتجات
                <ArrowLeft className="mr-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-display font-bold">منتجاتنا المختارة</h2>
            <p className="text-muted-foreground text-lg">اخترنا لكم أفضل المحاصيل بعناية فائقة</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-card rounded-3xl h-[500px] animate-pulse bg-muted/50" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display">طبيعي 100%</h3>
              <p className="text-primary-foreground/80">خالٍ من الإضافات والمواد الحافظة، زراعة عضوية بالكامل.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm">
                <span className="text-3xl">🇯🇵</span>
              </div>
              <h3 className="text-xl font-bold font-display">جودة يابانية</h3>
              <p className="text-primary-foreground/80">مستورد مباشرة من مزارع اليابان العريقة المتخصصة.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold font-display">طاقة ونشاط</h3>
              <p className="text-primary-foreground/80">مصدر طبيعي للطاقة والتركيز يدوم طوال اليوم.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/20 py-12 border-t">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-primary mb-4">🍵 متجر الماتشا</h2>
          <p className="text-muted-foreground mb-8">جميع الحقوق محفوظة © 2024</p>
          <div className="flex justify-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary">الرئيسية</Link>
            <Link href="/cart" className="hover:text-primary">السلة</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
