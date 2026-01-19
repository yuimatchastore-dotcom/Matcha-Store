import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background" dir="rtl">
      <Card className="w-full max-w-md mx-4 rounded-3xl border-2 border-border/50 shadow-xl">
        <CardContent className="pt-6 text-center space-y-6">
          <div className="flex mb-4 gap-2 justify-center">
            <AlertCircle className="h-16 w-16 text-destructive" />
          </div>

          <h1 className="text-3xl font-display font-bold text-foreground">404 - الصفحة غير موجودة</h1>
          <p className="text-muted-foreground text-lg">
            عذراً، يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          </p>

          <Link href="/">
            <Button className="w-full mt-4 rounded-xl py-6 font-bold text-lg">
              العودة للصفحة الرئيسية
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
