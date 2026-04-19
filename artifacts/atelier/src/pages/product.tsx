import { PageTransition } from "@/components/layout/page-transition";
import { useGetProduct, useAddToCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Product() {
  const { id } = useParams();
  const productId = parseInt(id || "0");
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const addToCartMutation = useAddToCart();
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [colorError, setColorError] = useState(false);
  
  const { data: product, isLoading } = useGetProduct(productId, {
    query: { 
      enabled: !!productId,
    }
  });

  const handleAddToCart = () => {
    let hasError = false;
    
    if (product?.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      hasError = true;
    }
    
    if (product?.colors && product.colors.length > 0 && !selectedColor) {
      setColorError(true);
      hasError = true;
    }

    if (hasError) return;

    addToCartMutation.mutate({
      data: {
        productId: product!.id,
        quantity: 1,
        selectedSize: selectedSize || undefined,
        selectedColor: selectedColor || undefined
      }
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        toast({
          title: "تمت الإضافة إلى حقيبتك",
          description: "تم إضافة المنتج بنجاح",
          duration: 3000,
        });
      }
    });
  };

  if (isLoading) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-24">
        <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 animate-pulse">
          <div className="lg:w-1/2 aspect-[3/4] bg-muted"></div>
          <div className="lg:w-1/2 py-10">
            <div className="h-10 bg-muted w-3/4 mb-4"></div>
            <div className="h-8 bg-muted w-1/2 mb-10"></div>
            <div className="h-4 bg-muted w-full mb-2"></div>
            <div className="h-4 bg-muted w-full mb-2"></div>
            <div className="h-4 bg-muted w-2/3"></div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!product) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center">
        <h1 className="font-serif text-3xl mb-4">Product not found</h1>
        <Link href="/" className="text-secondary hover:underline tracking-widest uppercase text-sm">Return Home</Link>
      </PageTransition>
    );
  }

  // Use product images or fallback to main image, or default placeholder
  const images = product.images && product.images.length > 0 
    ? product.images 
    : [product.imageUrl || "/images/product-caftan-1.png"];

  return (
    <PageTransition className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Images */}
          <div className="lg:w-1/2 flex flex-col gap-6">
            <motion.div 
              className="aspect-[3/4] overflow-hidden bg-muted"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src={images[0]} 
                alt={product.nameEn}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.slice(1).map((img, i) => (
                  <div key={i} className="aspect-[3/4] bg-muted overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-100 lux-transition cursor-pointer" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:w-1/2 lg:py-10 flex flex-col" dir="rtl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link href={`/category/${product.categorySlug}`} className="text-xs font-arabic text-primary/50 hover:text-secondary lux-transition mb-4 block">
                {product.categoryNameAr}
              </Link>
              
              <h1 className="font-arabic text-4xl md:text-5xl text-primary mb-2">
                {product.nameAr}
              </h1>
              <h2 className="font-serif text-xl md:text-2xl tracking-widest uppercase text-primary/70 mb-8" dir="ltr">
                {product.nameEn}
              </h2>
              
              <div className="font-arabic text-2xl tracking-widest mb-10 text-secondary">
                {product.price.toLocaleString()} جنيه
              </div>
              
              <div className="prose prose-sm md:prose-base prose-neutral text-primary/80 font-light leading-relaxed mb-10 max-w-none font-arabic">
                <p>{product.description}</p>
              </div>

              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-arabic text-primary/60">اختر المقاس</h3>
                    {sizeError && <span className="text-xs text-destructive font-arabic">يرجى اختيار المقاس</span>}
                  </div>
                  <div className="flex flex-wrap gap-3" dir="ltr">
                    {product.sizes.map(size => (
                      <button 
                        key={size} 
                        onClick={() => { setSelectedSize(size); setSizeError(false); }}
                        className={`w-12 h-12 border flex items-center justify-center text-sm font-mono lux-transition ${
                          selectedSize === size 
                            ? 'border-secondary text-secondary bg-secondary/5' 
                            : 'border-primary/20 hover:border-secondary hover:text-secondary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.colors && product.colors.length > 0 && (
                <div className="mb-10">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-arabic text-primary/60">الألوان المتاحة</h3>
                    {colorError && <span className="text-xs text-destructive font-arabic">يرجى اختيار اللون</span>}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {product.colors.map(color => (
                      <button 
                        key={color} 
                        onClick={() => { setSelectedColor(color); setColorError(false); }}
                        className={`text-sm font-light font-arabic text-primary/80 capitalize flex items-center gap-2 p-2 border lux-transition rounded-md ${
                          selectedColor === color ? 'border-secondary bg-secondary/5' : 'border-transparent hover:border-primary/20'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full border border-primary/20" style={{ backgroundColor: color.toLowerCase() }}></span>
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto pt-10 border-t border-primary/10">
                <button 
                  onClick={handleAddToCart}
                  disabled={addToCartMutation.isPending}
                  className="w-full bg-primary text-primary-foreground py-5 font-arabic text-lg hover:bg-secondary lux-transition disabled:opacity-70"
                >
                  {addToCartMutation.isPending ? "جاري الإضافة..." : "أضف إلى الحقيبة"}
                </button>
                <p className="text-center text-xs text-primary/40 font-arabic mt-4">
                  الطلبات الخاصة تستغرق 2-3 أسابيع للتفصيل
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
