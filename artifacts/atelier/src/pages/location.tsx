import { PageTransition } from "@/components/layout/page-transition";
import { MapPin, Phone, Instagram, Facebook, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Location() {
  return (
    <PageTransition className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h1 
            className="font-serif text-4xl md:text-5xl uppercase tracking-widest text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Location & Contact
          </motion.h1>
          <motion.h2 
            className="font-arabic text-3xl md:text-4xl text-primary/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            dir="rtl"
          >
            الموقع والتواصل
          </motion.h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Details */}
          <div className="w-full lg:w-1/3 flex flex-col gap-12">
            
            <motion.div 
              className="flex flex-col gap-4 text-center lg:text-left items-center lg:items-start"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full text-secondary mb-2">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif uppercase tracking-widest text-xl">Atelier</h3>
              <p className="text-primary/70 font-light leading-relaxed">
                Fifth Settlement<br />
                Cairo, Egypt
              </p>
              <p className="font-arabic text-primary/70 mt-2" dir="rtl">
                التجمع الخامس<br />
                القاهرة، مصر
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col gap-4 text-center lg:text-left items-center lg:items-start"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full text-secondary mb-2">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif uppercase tracking-widest text-xl">Inquiries</h3>
              <a href="tel:+201000000000" className="text-primary/70 font-light hover:text-secondary lux-transition" dir="ltr">
                +20 10 000 0000
              </a>
            </motion.div>

            <motion.div 
              className="flex flex-col gap-4 text-center lg:text-left items-center lg:items-start"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-full text-secondary mb-2">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-serif uppercase tracking-widest text-xl">Social</h3>
              <div className="flex gap-6 mt-2">
                <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer" className="text-primary/60 hover:text-[#25D366] lux-transition">
                  <MessageCircle className="w-6 h-6" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary/60 hover:text-[#E1306C] lux-transition">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary/60 hover:text-[#1877F2] lux-transition">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </motion.div>

          </div>

          {/* Map */}
          <motion.div 
            className="w-full lg:w-2/3 h-[500px] bg-muted relative overflow-hidden group"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Placeholder map iframe pointing roughly to Cairo */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.61185040626!2d31.176061328014494!3d30.059611343354964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb296e8423bba!2sCairo%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:filter-none lux-transition duration-1000"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-4 border-background mix-blend-overlay"></div>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}
