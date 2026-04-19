import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetCart, useLogout, getGetMeQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

export function Navbar({ userName }: { userName?: string }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const queryClient = useQueryClient();
  const logoutMutation = useLogout();
  
  const { data: cart } = useGetCart();
  const itemCount = cart?.itemCount || 0;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });
      }
    });
  };

  const navLinks = [
    { href: "/", labelEn: "Home", labelAr: "الرئيسية" },
    { href: "/location", labelEn: "Location", labelAr: "الموقع" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
          isScrolled 
            ? "bg-background/90 backdrop-blur-md border-border py-4 shadow-sm" 
            : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="group flex flex-col items-center">
            <span className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-primary group-hover:text-secondary lux-transition">
              Shaimaa
            </span>
            <span className="font-arabic text-sm md:text-base tracking-widest text-primary/80 group-hover:text-secondary lux-transition">
              شيماء المغري
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className="group flex flex-col items-center gap-1 relative overflow-hidden"
              >
                <span className={cn(
                  "text-sm uppercase tracking-widest lux-transition group-hover:text-secondary",
                  location === link.href ? "text-secondary" : "text-primary/70"
                )}>
                  {link.labelEn}
                </span>
                <span className={cn(
                  "font-arabic text-xs tracking-widest lux-transition group-hover:text-secondary",
                  location === link.href ? "text-secondary" : "text-primary/70"
                )}>
                  {link.labelAr}
                </span>
                <span className={cn(
                  "absolute -bottom-1 left-0 w-full h-[1px] bg-secondary transform origin-left lux-transition",
                  location === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )} />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            {userName && (
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2 text-primary/80 text-sm font-arabic">
                  <User size={18} />
                  <span>{userName}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="text-xs text-primary/60 hover:text-secondary lux-transition underline-offset-4 hover:underline"
                >
                  تسجيل الخروج
                </button>
              </div>
            )}
            
            <Link href="/cart" className="relative text-primary hover:text-secondary lux-transition p-2">
              <ShoppingBag size={22} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-secondary text-primary-foreground text-[10px] font-bold flex items-center justify-center rounded-full transform translate-x-1/4 -translate-y-1/4 shadow-sm border border-background">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden text-primary p-2 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={cn(
          "fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-in-out md:hidden",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {navLinks.map((link) => (
          <Link 
            key={link.href} 
            href={link.href}
            className="flex flex-col items-center gap-2"
          >
            <span className={cn(
              "text-2xl uppercase tracking-widest",
              location === link.href ? "text-secondary" : "text-primary"
            )}>
              {link.labelEn}
            </span>
            <span className={cn(
              "font-arabic text-xl tracking-widest",
              location === link.href ? "text-secondary" : "text-primary"
            )}>
              {link.labelAr}
            </span>
          </Link>
        ))}
        {userName && (
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="text-primary/60 text-lg flex items-center gap-2 font-arabic">
              <User size={20} />
              <span>مرحباً، {userName}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="text-sm text-primary/60 hover:text-secondary"
            >
              تسجيل الخروج
            </button>
          </div>
        )}
      </div>
    </>
  );
}
