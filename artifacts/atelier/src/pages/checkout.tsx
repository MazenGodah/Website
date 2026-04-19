import { PageTransition } from "@/components/layout/page-transition";
import { useGetCart, useCreateOrder, getGetCartQueryKey, getListMyOrdersQueryKey, useGetMe } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

const governorates = [
  "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الشرقية", "الدقهلية", "البحيرة", "الغربية", "المنوفية", "كفر الشيخ", 
  "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر", "الوادي الجديد", 
  "مطروح", "شمال سيناء", "جنوب سيناء", "بورسعيد", "الإسماعيلية", "السويس", "دمياط"
];

const checkoutSchema = z.object({
  fullName: z.string().min(2, "الاسم مطلوب"),
  phone: z.string().min(10, "رقم الهاتف غير صالح"),
  email: z.string().email("البريد الإلكتروني غير صالح"),
  governorate: z.string().min(2, "الرجاء اختيار المحافظة"),
  address: z.string().min(10, "العنوان التفصيلي مطلوب"),
});

export default function Checkout() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { data: cart, isLoading: isCartLoading } = useGetCart();
  const { data: user } = useGetMe();
  const createOrderMutation = useCreateOrder();
  const [orderSuccess, setOrderSuccess] = useState(false);

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      governorate: "",
      address: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.setValue("fullName", user.name || "");
      form.setValue("email", user.email || "");
    }
  }, [user, form]);

  useEffect(() => {
    if (!isCartLoading && (!cart || cart.items.length === 0) && !orderSuccess) {
      setLocation("/cart");
    }
  }, [cart, isCartLoading, setLocation, orderSuccess]);

  const onSubmit = (data: z.infer<typeof checkoutSchema>) => {
    createOrderMutation.mutate({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        queryClient.invalidateQueries({ queryKey: getListMyOrdersQueryKey() });
        setOrderSuccess(true);
      }
    });
  };

  if (isCartLoading && !orderSuccess) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-24 bg-background">
        <div className="container mx-auto flex justify-center">
          <div className="w-8 h-8 border-t-2 border-secondary rounded-full animate-spin"></div>
        </div>
      </PageTransition>
    );
  }

  if (orderSuccess) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-24 bg-background flex flex-col items-center justify-center" dir="rtl">
        <motion.div 
          className="flex flex-col items-center max-w-md text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-8 text-secondary">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="font-arabic text-3xl md:text-4xl text-primary mb-4">تم تأكيد طلبك بنجاح</h1>
          <p className="font-arabic text-primary/70 mb-8 leading-relaxed">
            شكراً لتسوقك من شيماء المغري. تم استلام طلبك وسنقوم بالتواصل معك قريباً لتأكيد تفاصيل الشحن.
          </p>
          <Link href="/" className="bg-primary text-primary-foreground px-10 py-4 font-arabic text-lg hover:bg-secondary lux-transition">
            العودة للرئيسية
          </Link>
        </motion.div>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container mx-auto px-6 max-w-6xl" dir="rtl">
        <div className="mb-12 text-center md:text-right border-b border-primary/10 pb-6">
          <h1 className="font-arabic text-3xl md:text-4xl text-primary">إتمام الطلب</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:w-2/3">
            <h2 className="font-arabic text-xl text-primary mb-6">معلومات التوصيل</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary/80 font-arabic">الاسم الكامل</FormLabel>
                        <FormControl>
                          <Input className="bg-transparent border-primary/20 focus:border-secondary h-12 font-arabic" placeholder="الاسم ثلاثي" {...field} />
                        </FormControl>
                        <FormMessage className="font-arabic" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary/80 font-arabic">رقم الهاتف</FormLabel>
                        <FormControl>
                          <Input className="bg-transparent border-primary/20 focus:border-secondary h-12 font-mono text-left" placeholder="01xxxxxxxxx" {...field} dir="ltr" />
                        </FormControl>
                        <FormMessage className="font-arabic" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary/80 font-arabic">البريد الإلكتروني</FormLabel>
                      <FormControl>
                        <Input className="bg-transparent border-primary/20 focus:border-secondary h-12 font-mono text-left" placeholder="email@example.com" {...field} dir="ltr" />
                      </FormControl>
                      <FormMessage className="font-arabic" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="governorate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary/80 font-arabic">المحافظة</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                        <FormControl>
                          <SelectTrigger className="bg-transparent border-primary/20 focus:border-secondary h-12 font-arabic text-right">
                            <SelectValue placeholder="اختر المحافظة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="font-arabic max-h-60" dir="rtl">
                          {governorates.map(gov => (
                            <SelectItem key={gov} value={gov} className="text-right justify-end flex-row-reverse">{gov}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="font-arabic" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary/80 font-arabic">العنوان بالتفصيل</FormLabel>
                      <FormControl>
                        <Textarea 
                          className="bg-transparent border-primary/20 focus:border-secondary min-h-24 resize-none font-arabic" 
                          placeholder="المدينة، الحي، الشارع، رقم المبنى، الدور، الشقة" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="font-arabic" />
                    </FormItem>
                  )}
                />

                <div className="pt-6">
                  <button 
                    type="submit" 
                    disabled={createOrderMutation.isPending}
                    className="w-full bg-primary text-primary-foreground py-4 font-arabic text-lg hover:bg-secondary lux-transition disabled:opacity-70"
                  >
                    {createOrderMutation.isPending ? "جاري تأكيد الطلب..." : "تأكيد الطلب"}
                  </button>
                </div>
              </form>
            </Form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-primary/5 p-8 sticky top-32">
              <h3 className="font-arabic text-xl text-primary mb-6 border-b border-primary/10 pb-4">ملخص الطلب</h3>
              
              <div className="flex flex-col gap-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {cart?.items.map(item => (
                  <div key={item.id} className="flex gap-4 items-start">
                    <div className="w-16 h-20 bg-muted overflow-hidden flex-shrink-0">
                      <img src={item.imageUrl || "/images/product-caftan-1.png"} alt={item.nameAr} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <span className="font-arabic text-sm text-primary line-clamp-1">{item.nameAr}</span>
                      <span className="text-xs font-arabic text-primary/60 mt-1">الكمية: {item.quantity}</span>
                      <span className="font-arabic text-sm text-primary mt-auto">{(item.price * item.quantity).toLocaleString()} جنيه</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-primary/10 pt-4 mb-4">
                <div className="flex justify-between items-center mb-2 font-arabic text-primary/80">
                  <span>المجموع الفرعي</span>
                  <span>{cart?.total.toLocaleString()} جنيه</span>
                </div>
                <div className="flex justify-between items-center font-arabic text-primary/80">
                  <span>التوصيل</span>
                  <span className="text-xs">مجاني</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-primary/10 font-arabic text-xl text-primary font-medium">
                <span>الإجمالي</span>
                <span>{cart?.total.toLocaleString()} جنيه</span>
              </div>
              
              <div className="mt-8 flex justify-center text-primary/30">
                <p className="font-serif text-[10px] uppercase tracking-widest text-center max-w-[200px]">
                  Payment is securely processed upon delivery or via bank transfer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
