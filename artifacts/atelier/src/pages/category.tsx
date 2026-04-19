import { PageTransition } from "@/components/layout/page-transition";
import { useListProducts, useListCategories, useAddToCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Category() {
  const { slug } = useParams();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const addToCartMutation = useAddToCart();
  
  const { data: categories = [] } = useListCategories();
  const category = categories.find(c => c.slug === slug);
  
  const { data: products = [], isLoading } = useListProducts(
    category ? { categoryId: category.id } : undefined,
    { query: { enabled: !!category } }
  );

  const handleAddToCart = (e: React.MouseEvent, productId: number) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCartMutation.mutate({
      data: {
        productId,
        quantity: 1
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

  if (!category && !isLoading) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center">
        <h1 className="font-serif text-3xl mb-4">Category not found</h1>
        <Link href="/" className="text-secondary hover:underline tracking-widest uppercase text-sm">Return Home</Link>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        {/* Category Header */}
        <div className="mb-20 text-center">
          <motion.h1 
            className="font-serif text-5xl md:text-6xl uppercase tracking-widest text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {category?.nameEn}
          </motion.h1>
          <motion.h2 
            className="font-arabic text-3xl md:text-4xl text-primary/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            dir="rtl"
          >
            {category?.nameAr}
          </motion.h2>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-muted mb-6"></div>
                <div className="h-6 bg-muted w-3/4 mb-2"></div>
                <div className="h-4 bg-muted w-1/4"></div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-primary/50 font-serif italic">
            No pieces available in this collection yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {products.map((product, index) => (
              <motion.div 
                key={product.id}
                className="group flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden mb-6 bg-muted">
                  <img 
                    src={product.imageUrl || `/images/product-${slug}-1.png`} 
                    alt={product.nameEn}
                    className="object-cover w-full h-full transform group-hover:scale-105 lux-transition duration-700"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 lux-transition" />
                </Link>
                
                <div className="flex flex-col flex-grow text-center">
                  <Link href={`/product/${product.id}`} className="group-hover:text-secondary lux-transition">
                    <h3 className="font-serif text-xl tracking-wide uppercase mb-2">{product.nameEn}</h3>
                    <h4 className="font-arabic text-lg text-primary/80 mb-3" dir="rtl">{product.nameAr}</h4>
                  </Link>
                  <p className="text-primary/60 text-sm line-clamp-2 mb-4 px-4 font-light">
                    {product.description}
                  </p>
                  <div className="mt-auto pt-4 flex flex-col items-center gap-4">
                    <span className="font-arabic text-sm tracking-widest" dir="rtl">
                      {product.price.toLocaleString()} جنيه
                    </span>
                    <button 
                      onClick={(e) => handleAddToCart(e, product.id)}
                      disabled={addToCartMutation.isPending}
                      className="font-arabic text-sm text-primary uppercase tracking-[0.1em] border-b border-primary/30 pb-1 hover:text-secondary hover:border-secondary lux-transition"
                      dir="rtl"
                    >
                      {addToCartMutation.isPending ? "جاري الإضافة..." : "أضف إلى الحقيبة"}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
