import { PageTransition } from "@/components/layout/page-transition";
import { MapPin, Phone, Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Location() {
  return (
    <PageTransition className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-widest text-primary mb-4">Location & Contact</h1>
          <h2 className="font-arabic text-3xl md:text-4xl text-primary/70" dir="rtl">الموقع والتواصل</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Details */}
          <div className="w-full lg:w-1/3 flex flex-col gap-12">
            
            <div className="flex flex-col gap-4 text-center lg:text-left items-center lg:items-start">
              <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full text-secondary mb-2">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif uppercase tracking-widest text-xl">Atelier</h3>
              <p className="text-primary/70 font-light leading-relaxed">
                Al Olaya District<br />
                Riyadh, Saudi Arabia
              </p>
              <p className="font-arabic text-primary/70 mt-2" dir="rtl">
                حي العليا<br />
                الرياض، المملكة العربية السعودية
              </p>
            </div>

            <div className="flex flex-col gap-4 text-center lg:text-left items-center lg:items-start">
              <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full text-secondary mb-2">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif uppercase tracking-widest text-xl">Inquiries</h3>
              <a href="tel:+966500000000" className="text-primary/70 font-light hover:text-secondary lux-transition">
                +966 50 000 0000
              </a>
            </div>

            <div className="flex flex-col gap-4 text-center lg:text-left items-center lg:items-start">
              <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full text-secondary mb-2">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-serif uppercase tracking-widest text-xl">Social</h3>
              <div className="flex gap-6 mt-2">
                <a href="https://wa.me/966500000000" target="_blank" rel="noopener noreferrer" className="text-primary/60 hover:text-[#25D366] lux-transition">
                  <MessageCircle className="w-6 h-6" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary/60 hover:text-[#E1306C] lux-transition">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary/60 hover:text-[#1877F2] lux-transition">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>

          </div>

          {/* Map */}
          <div className="w-full lg:w-2/3 h-[500px] bg-muted relative overflow-hidden group">
            {/* Placeholder map iframe pointing roughly to Riyadh */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d463877.31243144884!2d46.93175811055745!3d24.725455372138243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:filter-none lux-transition duration-1000"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-4 border-background mix-blend-overlay"></div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
