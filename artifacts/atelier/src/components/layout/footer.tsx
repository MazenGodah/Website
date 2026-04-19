import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-24 border-t border-border/10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center md:text-right" dir="rtl">
        
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link href="/" className="flex flex-col items-center md:items-start group">
            <span className="font-serif text-3xl tracking-widest uppercase text-primary-foreground group-hover:text-secondary lux-transition" dir="ltr">
              Shaimaa
            </span>
            <span className="font-arabic text-xl tracking-widest text-primary-foreground/80 group-hover:text-secondary lux-transition mt-1">
              شيماء المغري
            </span>
          </Link>
          <p className="font-arabic text-primary-foreground/60 text-sm max-w-sm mt-4 leading-relaxed">
            عالم من الأنوثة الراقية. تلتقي فيه الحرفية العالية مع الفخامة الأصيلة. كل قطعة هي بيان للأناقة.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start gap-4">
          <h4 className="font-arabic text-lg tracking-widest mb-2">تواصل معنا</h4>
          <a href="tel:+201000000000" className="font-mono text-primary-foreground/70 hover:text-secondary lux-transition tracking-wider" dir="ltr">
            +20 10 000 0000
          </a>
          <p className="font-arabic text-primary-foreground/70 text-sm tracking-wider leading-relaxed">
            القاهرة، مصر<br/>
            التجمع الخامس
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start gap-4">
          <h4 className="font-arabic text-lg tracking-widest mb-2">التواصل الاجتماعي</h4>
          <div className="flex flex-col gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="font-serif text-primary-foreground/70 hover:text-secondary lux-transition text-sm tracking-wider uppercase">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="font-serif text-primary-foreground/70 hover:text-secondary lux-transition text-sm tracking-wider uppercase">
              Facebook
            </a>
          </div>
        </div>

      </div>
      
      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-arabic text-primary-foreground/40 text-xs tracking-widest order-2 md:order-1">
          جميع الحقوق محفوظة لشيماء المغري © {new Date().getFullYear()}
        </p>
        <p className="text-primary-foreground/40 text-xs tracking-widest uppercase font-serif order-1 md:order-2">
          © {new Date().getFullYear()} Shaimaa El Moghery. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
