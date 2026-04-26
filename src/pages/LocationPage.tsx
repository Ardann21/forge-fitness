import React from 'react';
import { MapPin, Clock, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { BentoGrid } from '@/components/ui/bento-grid';

export default function LocationPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto"
    >
      <section className="relative py-24 overflow-hidden border-b border-neutral-900">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 mb-6"
            >
              <Badge className="bg-orange-600 text-black text-[10px] tracking-[0.3em] font-black uppercase px-4 py-1 rounded-none border-black">Facility Access</Badge>
              <span className="text-neutral-500 font-mono text-[10px] tracking-widest">[ SECTOR-7 HQ ]</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12 text-[#f2f2f2]"
            >
              Precision Tactical <br />
              <span className="text-orange-600 italic">Training Facility.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neutral-400 text-xl font-light leading-relaxed max-w-2xl"
            >
              Our facility is built for those who demand the highest standard in tactical precision. Visit our primary HQ for training, assessments, and gear integration.
            </motion.p>
          </div>
        </div>
        
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.02] pointer-events-none hidden lg:block">
          <span className="text-[20vw] font-black uppercase tracking-tighter leading-none whitespace-nowrap">TIER-PROTOCOL</span>
        </div>
      </section>

      <BentoGrid items={[
        {
          title: "Headquarters",
          description: "123 Tactical Way, Precision City, PC 54321",
          icon: <MapPin className="text-orange-600 w-5 h-5" />,
          tags: ["Location", "HQ"],
          hasPersistentHover: true,
        },
        {
          title: "Hours",
          description: "Mon-Fri: 08:00 - 20:00, Sat-Sun: 10:00 - 18:00",
          icon: <Clock className="text-orange-600 w-5 h-5" />,
          tags: ["Schedule"],
        },
        {
          title: "Contact",
          description: "contact@tactical.com, +1 (555) 123-4567",
          icon: <Phone className="text-orange-600 w-5 h-5" />,
          tags: ["Support"],
        },
      ]} />
      
      {/* Map Integration */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-12 border border-neutral-800 h-96 overflow-hidden"
      >
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2662.812314594247!2d-118.2437!3d34.0522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAzJzA4LjAiTiAxMTjCsDE0JzM3LjMiVw!5e0!3m2!1sen!2sus!4v1714151600000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border:0, filter: 'grayscale(1) invert(1) contrast(1.2)' }}
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale invert-[0.8] brightness-[0.8]"
        ></iframe>
      </motion.div>
    </motion.div>
  );
}
