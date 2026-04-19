import { PageTransition } from "@/components/layout/page-transition";
import { useGetCart, useUpdateCartItem, useRemoveCartItem, getGetCartQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { data: cart, isLoading } = useGetCart();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const updateItemMutation = useUpdateCartItem();
  const removeItemMutation = useRemoveCartItem();

  const handleUpdateQuantity = (itemId: number, currentQuantity: number, change: number) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity < 1) return;
    
    updateItemMutation.mutate(
      { itemId, data: { quantity: newQuantity } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        }
      }
    );
  };

  const handleRemoveItem = (itemId: number) => {
    removeItemMutation.mutate({ itemId }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        toast({ title: "تم إزالة المنتج من الحقيبة" });
      }
    });
  };

  if (isLoading) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="w-8 h-8 border-t-2 border-secondary rounded-full animate-spin mx-auto"></div>
        </div>
      </PageTransition>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <PageTransition className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container mx-auto px-6 max-w-5xl" dir="rtl">
        <div className="mb-16 text-center">
          <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-widest text-primary mb-4" dir="ltr">
            Shopping Bag
          </h1>
          <h2 className="font-arabic text-2xl text-primary/70">
            حقيبة التسوق
          </h2>
        </div>

        {isEmpty ? (
          <motion.div 
            className="flex flex-col items-center justify-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mb-6 text-primary/20">
              <ShoppingBag size={40} />
            </div>
            <h3 className="font-arabic text-2xl text-primary mb-4">حقيبتك فارغة</h3>
            <p className="font-arabic text-primary/60 mb-8">لم تقومي بإضافة أي منتجات إلى حقيبتك بعد.</p>
            <Link href="/" className="bg-primary text-primary-foreground px-10 py-4 font-arabic text-lg hover:bg-secondary lux-transition">
              تسوقي الآن
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="border-b border-primary/10 pb-4 mb-6 flex justify-between font-arabic text-primary/60 text-sm">
                <span>المنتجات</span>
                <span>السعر</span>
              </div>
              
              <div className="flex flex-col gap-8">
                {cart.items.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pb-8 border-b border-primary/5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link href={`/product/${item.productId}`} className="w-24 h-32 sm:w-32 sm:h-40 flex-shrink-0 bg-muted overflow-hidden group">
                      <img 
                        src={item.imageUrl || "/images/product-caftan-1.png"} 
                        alt={item.nameAr}
                        className="w-full h-full object-cover group-hover:scale-105 lux-transition"
                      />
                    </Link>
                    
                    <div className="flex-1 flex flex-col sm:flex-row justify-between w-full">
                      <div className="flex flex-col mb-4 sm:mb-0">
                        <Link href={`/product/${item.productId}`}>
                          <h3 className="font-arabic text-xl text-primary hover:text-secondary lux-transition">{item.nameAr}</h3>
                          <h4 className="font-serif text-sm tracking-widest text-primary/60 uppercase mt-1" dir="ltr">{item.nameEn}</h4>
                        </Link>
                        
                        <div className="mt-4 flex flex-col gap-1 text-sm font-arabic text-primary/70">
                          {item.selectedSize && <span>المقاس: <span className="font-mono" dir="ltr">{item.selectedSize}</span></span>}
                          {item.selectedColor && (
                            <span className="flex items-center gap-2">
                              اللون: 
                              <span className="w-3 h-3 rounded-full border border-primary/20" style={{ backgroundColor: item.selectedColor.toLowerCase() }}></span>
                              <span className="capitalize" dir="ltr">{item.selectedColor}</span>
                            </span>
                          )}
                        </div>
                        
                        <div className="mt-6 flex items-center gap-6">
                          <div className="flex items-center border border-primary/20" dir="ltr">
                            <button 
                              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/5 lux-transition disabled:opacity-30"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                              disabled={updateItemMutation.isPending || item.quantity <= 1}
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-10 text-center font-mono text-sm">{item.quantity}</span>
                            <button 
                              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/5 lux-transition disabled:opacity-30"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                              disabled={updateItemMutation.isPending}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleRemoveItem(item.id)}
                            disabled={removeItemMutation.isPending}
                            className="text-xs font-arabic text-primary/50 hover:text-destructive flex items-center gap-1 lux-transition"
                          >
                            <X size={14} />
                            <span>إزالة</span>
                          </button>
                        </div>
                      </div>
                      
                      <div className="font-arabic text-lg sm:text-left text-primary">
                        {(item.price * item.quantity).toLocaleString()} جنيه
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-primary/5 p-8">
                <h3 className="font-arabic text-xl text-primary mb-6 border-b border-primary/10 pb-4">ملخص الطلب</h3>
                
                <div className="flex justify-between items-center mb-4 font-arabic text-primary/80">
                  <span>المجموع الفرعي ({cart.itemCount} منتج)</span>
                  <span>{cart.total.toLocaleString()} جنيه</span>
                </div>
                
                <div className="flex justify-between items-center mb-8 font-arabic text-primary/80">
                  <span>التوصيل</span>
                  <span className="text-sm text-primary/50">يحسب في الخطوة التالية</span>
                </div>
                
                <div className="flex justify-between items-center mb-8 pt-4 border-t border-primary/10 font-arabic text-xl text-primary font-medium">
                  <span>الإجمالي</span>
                  <span>{cart.total.toLocaleString()} جنيه</span>
                </div>
                
                <Link href="/checkout" className="block text-center w-full bg-primary text-primary-foreground py-4 font-arabic text-lg hover:bg-secondary lux-transition">
                  المتابعة للدفع
                </Link>
                
                <div className="mt-6 flex items-center justify-center gap-2">
                  <span className="w-1/4 h-[1px] bg-primary/10"></span>
                  <span className="font-serif text-xs uppercase tracking-widest text-primary/40">Secure Checkout</span>
                  <span className="w-1/4 h-[1px] bg-primary/10"></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
