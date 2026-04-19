import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-24 border-t border-border/10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex flex-col items-start group">
            <span className="font-serif text-3xl tracking-widest uppercase text-primary-foreground group-hover:text-secondary lux-transition">
              Dar Noor
            </span>
            <span className="font-arabic text-xl tracking-widest text-primary-foreground/80 group-hover:text-secondary lux-transition">
              دار النور
            </span>
          </Link>
          <p className="text-primary-foreground/60 text-sm max-w-sm mt-4 leading-relaxed">
            A world of refined femininity. Artisanal craftsmanship meets Middle Eastern opulence. Every piece is a statement of elegance.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4">
          <h4 className="font-serif text-lg tracking-widest uppercase mb-2">Contact</h4>
          <a href="tel:+966500000000" className="text-primary-foreground/70 hover:text-secondary lux-transition text-sm tracking-wider">
            +966 50 000 0000
          </a>
          <p className="text-primary-foreground/70 text-sm tracking-wider leading-relaxed">
            Riyadh, Saudi Arabia<br/>
            Al Olaya District
          </p>
        </div>

        <div className="flex flex-col items-start gap-4">
          <h4 className="font-serif text-lg tracking-widest uppercase mb-2">Social</h4>
          <div className="flex flex-col gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-secondary lux-transition text-sm tracking-wider uppercase">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-secondary lux-transition text-sm tracking-wider uppercase">
              Facebook
            </a>
          </div>
        </div>

      </div>
      
      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-primary-foreground/40 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} Dar Noor. All rights reserved.
        </p>
        <p className="font-arabic text-primary-foreground/40 text-xs tracking-widest">
          جميع الحقوق محفوظة لدار النور © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
