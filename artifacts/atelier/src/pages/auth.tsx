import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLogin, useRegister, getGetMeQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const loginSchema = z.object({
  email: z.string().email("البريد الإلكتروني غير صالح"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

const registerSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب"),
  email: z.string().email("البريد الإلكتروني غير صالح"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "كلمات المرور غير متطابقة",
  path: ["confirmPassword"],
});

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onLogin = async (data: z.infer<typeof loginSchema>) => {
    loginMutation.mutate({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });
        toast({ title: "مرحباً بك مجدداً في شيماء المغري" });
      },
      onError: () => {
        toast({ variant: "destructive", title: "فشل تسجيل الدخول", description: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
      }
    });
  };

  const onRegister = async (data: z.infer<typeof registerSchema>) => {
    registerMutation.mutate({ data: { name: data.name, email: data.email, password: data.password } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });
        toast({ title: "تم إنشاء الحساب بنجاح" });
      },
      onError: () => {
        toast({ variant: "destructive", title: "فشل إنشاء الحساب", description: "حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى" });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background font-arabic" dir="rtl">
      {/* Visual Section */}
      <div className="hidden md:flex w-1/2 relative bg-primary items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-secondary)_0%,transparent_50%)] opacity-20 blur-3xl"></div>
        <img 
          src="/images/product-caftan-1.png" 
          alt="Shaimaa El Moghery" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-12">
          <h1 className="font-serif text-5xl md:text-7xl text-primary-foreground tracking-widest mb-6">
            Shaimaa El Moghery
          </h1>
          <h2 className="font-arabic text-3xl md:text-5xl text-secondary">
            شيماء المغري
          </h2>
          <p className="mt-8 text-primary-foreground/70 text-lg font-light max-w-md mx-auto leading-relaxed">
            حيث تلتقي الفخامة بالأصالة. تصاميم حصرية للمرأة العربية العصرية.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-muted)_0%,transparent_40%)] opacity-30 blur-3xl pointer-events-none"></div>
        
        <div className="w-full max-w-md relative z-10">
          <div className="md:hidden text-center mb-12">
            <h1 className="font-serif text-3xl text-primary tracking-widest mb-2">Shaimaa El Moghery</h1>
            <h2 className="text-2xl text-secondary">شيماء المغري</h2>
          </div>

          <div className="flex justify-center mb-12 border-b border-primary/10">
            <button 
              className={`px-8 py-4 text-lg font-medium transition-all ${isLogin ? 'text-primary border-b-2 border-secondary' : 'text-primary/50 hover:text-primary/80'}`}
              onClick={() => setIsLogin(true)}
            >
              تسجيل الدخول
            </button>
            <button 
              className={`px-8 py-4 text-lg font-medium transition-all ${!isLogin ? 'text-primary border-b-2 border-secondary' : 'text-primary/50 hover:text-primary/80'}`}
              onClick={() => setIsLogin(false)}
            >
              إنشاء حساب
            </button>
          </div>

          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-6">
                    <FormField
                      control={loginForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary/80">البريد الإلكتروني</FormLabel>
                          <FormControl>
                            <Input className="bg-transparent border-primary/20 focus:border-secondary h-12" placeholder="البريد الإلكتروني" {...field} dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={loginForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary/80">كلمة المرور</FormLabel>
                          <FormControl>
                            <Input type="password" className="bg-transparent border-primary/20 focus:border-secondary h-12" placeholder="كلمة المرور" {...field} dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end">
                      <button type="button" className="text-sm text-primary/60 hover:text-secondary transition-colors">
                        نسيت كلمة المرور؟
                      </button>
                    </div>
                    <Button type="submit" className="w-full h-14 text-lg bg-primary hover:bg-secondary text-primary-foreground transition-colors" disabled={loginMutation.isPending}>
                      {loginMutation.isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
                    </Button>
                  </form>
                </Form>
              </motion.div>
            ) : (
              <motion.div
                key="register"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-6">
                    <FormField
                      control={registerForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary/80">الاسم</FormLabel>
                          <FormControl>
                            <Input className="bg-transparent border-primary/20 focus:border-secondary h-12" placeholder="الاسم الكامل" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary/80">البريد الإلكتروني</FormLabel>
                          <FormControl>
                            <Input className="bg-transparent border-primary/20 focus:border-secondary h-12" placeholder="البريد الإلكتروني" {...field} dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary/80">كلمة المرور</FormLabel>
                          <FormControl>
                            <Input type="password" className="bg-transparent border-primary/20 focus:border-secondary h-12" placeholder="كلمة المرور" {...field} dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-primary/80">تأكيد كلمة المرور</FormLabel>
                          <FormControl>
                            <Input type="password" className="bg-transparent border-primary/20 focus:border-secondary h-12" placeholder="تأكيد كلمة المرور" {...field} dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full h-14 text-lg bg-primary hover:bg-secondary text-primary-foreground transition-colors" disabled={registerMutation.isPending}>
                      {registerMutation.isPending ? "جاري إنشاء الحساب..." : "إنشاء حساب"}
                    </Button>
                  </form>
                </Form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
