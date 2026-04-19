import { PageTransition } from "@/components/layout/page-transition";
import { useListCategories } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { data: categories = [], isLoading } = useListCategories();

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract luxury background */}
        <div className="absolute inset-0 bg-background z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-muted)_0%,transparent_70%)] opacity-30 blur-3xl"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,var(--color-secondary)_0%,transparent_50%)] opacity-10 blur-3xl"></div>
        </div>
        
        <div className="container relative z-10 px-6 text-center flex flex-col items-center gap-6 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tighter uppercase text-primary mb-4">
              Shaimaa El Moghery
            </h1>
            <h2 className="font-arabic text-4xl md:text-5xl lg:text-6xl text-primary/80" dir="rtl">
              شيماء المغري
            </h2>
          </motion.div>
          
          <motion.p 
            className="mt-8 max-w-2xl text-primary/60 text-lg md:text-xl font-serif italic tracking-wide leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Refined femininity. Artisanal craftsmanship.
            <br />
            Where elegance meets timeless tradition.
          </motion.p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 mb-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl tracking-widest uppercase mb-4">Collections</h2>
          <p className="font-arabic text-xl text-primary-foreground/70 tracking-widest" dir="rtl">مجموعاتنا</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-20">
            <div className="w-8 h-8 border-t-2 border-secondary rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {categories.map((category, index) => (
              <Link key={category.id} href={`/category/${category.slug}`}>
                <motion.div 
                  className={`group relative aspect-[3/4] overflow-hidden cursor-pointer ${
                    index === 0 ? "lg:col-span-2 lg:aspect-auto" : ""
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                >
                  <img 
                    src={category.imageUrl || "/images/category-caftans.png"} 
                    alt={category.nameEn}
                    className="object-cover w-full h-full transform scale-105 group-hover:scale-100 lux-transition duration-1000"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 lux-transition duration-700" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="overflow-hidden">
                      <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white uppercase tracking-widest transform translate-y-8 group-hover:translate-y-0 lux-transition duration-500">
                        {category.nameEn}
                      </h3>
                    </div>
                    <div className="overflow-hidden mt-4">
                      <p className="font-arabic text-2xl md:text-3xl text-white/90 transform -translate-y-8 group-hover:translate-y-0 lux-transition duration-500 delay-75" dir="rtl">
                        {category.nameAr}
                      </p>
                    </div>
                    <div className="mt-8 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 lux-transition duration-500 delay-150">
                      <span className="text-xs uppercase tracking-[0.3em] text-secondary border-b border-secondary pb-1">
                        Explore
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Atelier Intro */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-muted rounded-full blur-[100px] opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-serif italic text-secondary tracking-widest mb-8">The Shaimaa El Moghery Promise</p>
            <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight mb-10">
              Crafted for the woman who speaks volumes without saying a word.
            </h2>
            <div className="w-16 h-[1px] bg-secondary mx-auto mb-10"></div>
            <p className="text-primary/70 leading-relaxed tracking-wide text-lg md:text-xl font-light">
              Every garment at Shaimaa El Moghery is a testament to the enduring allure of Middle Eastern elegance. 
              We source the finest silks, the most delicate lace, and employ master artisans who understand 
              that true luxury lies in the details unseen. We do not make clothes; we craft legacies.
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
