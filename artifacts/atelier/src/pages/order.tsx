import { PageTransition } from "@/components/layout/page-transition";
import { useCreateOrder } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const orderSchema = z.object({
  customerName: z.string().min(2, { message: "Name is required" }),
  phone: z.string().min(8, { message: "Valid phone number required" }),
  address: z.string().min(10, { message: "Full delivery address required" }),
  quantity: z.coerce.number().min(1).max(10),
  notes: z.string().optional(),
});

export default function Order() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const productId = searchParams.get("productId");
  const productName = searchParams.get("productName");
  
  const [isSuccess, setIsSuccess] = useState(false);
  const createOrder = useCreateOrder();
  
  const form = useForm<z.infer<typeof orderSchema>>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      address: "",
      quantity: 1,
      notes: "",
    }
  });

  const onSubmit = (data: z.infer<typeof orderSchema>) => {
    createOrder.mutate({
      data: {
        productId: productId ? parseInt(productId) : 0,
        productName: productName || "Custom Order",
        customerName: data.customerName,
        phone: data.phone,
        address: data.address,
        quantity: data.quantity,
        notes: data.notes,
      }
    }, {
      onSuccess: () => {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  if (isSuccess) {
    return (
      <PageTransition className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="container max-w-2xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 mx-auto border border-secondary rounded-full flex items-center justify-center mb-8">
              <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="font-serif text-4xl uppercase tracking-widest text-primary mb-4">Request Received</h1>
            <h2 className="font-arabic text-2xl text-primary/80 mb-8" dir="rtl">تم استلام طلبك</h2>
            
            <p className="text-primary/60 font-light leading-relaxed mb-10 max-w-lg mx-auto">
              Thank you for choosing Dar Noor. Our team will review your request and contact you shortly to confirm the details and arrange delivery.
            </p>
            
            <a href="/" className="inline-block uppercase tracking-[0.2em] text-xs border-b border-primary pb-1 hover:text-secondary hover:border-secondary lux-transition">
              Return to Atelier
            </a>
          </motion.div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        
        <div className="text-center mb-16">
          <h1 className="font-serif text-3xl md:text-4xl uppercase tracking-widest text-primary mb-4">Bespoke Request</h1>
          <h2 className="font-arabic text-2xl text-primary/70" dir="rtl">طلب تصميم</h2>
        </div>

        <div className="bg-card p-8 md:p-12 shadow-sm border border-border/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50"></div>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <div className="pb-8 border-b border-border/50">
                <label className="text-xs uppercase tracking-widest text-primary/60 mb-2 block">Selected Piece</label>
                <div className="font-serif text-xl text-primary tracking-wide">
                  {productName || "General Inquiry"}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-primary/80">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-secondary bg-transparent lux-transition" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-primary/80">Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+966 5X XXX XXXX" className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-secondary bg-transparent lux-transition" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-destructive" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs uppercase tracking-widest text-primary/80">Delivery Address</FormLabel>
                    <FormControl>
                      <Textarea placeholder="City, District, Street..." className="min-h-[100px] border border-border rounded-sm focus-visible:ring-0 focus-visible:border-secondary bg-transparent resize-none lux-transition" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs text-destructive" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-primary/80">Quantity</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="10" className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-secondary bg-transparent lux-transition" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-destructive" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs uppercase tracking-widest text-primary/80">Measurements / Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Specific sizing requirements or customization requests..." className="min-h-[100px] border border-border rounded-sm focus-visible:ring-0 focus-visible:border-secondary bg-transparent resize-none lux-transition" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs text-destructive" />
                  </FormItem>
                )}
              />

              <div className="pt-8">
                <button 
                  type="submit" 
                  disabled={createOrder.isPending}
                  className="w-full bg-primary text-primary-foreground py-4 uppercase tracking-[0.2em] text-sm hover:bg-secondary disabled:opacity-50 lux-transition"
                >
                  {createOrder.isPending ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </form>
          </Form>
          
        </div>
      </div>
    </PageTransition>
  );
}
