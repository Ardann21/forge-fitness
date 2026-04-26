import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  ShieldCheck, 
  Timer, 
  Zap, 
  Layers,
  ArrowRight,
  CheckCircle2,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const EQUIPMENT_CATEGORIES = [
  {
    title: "Precision Barbells",
    sub: "Olympic Grade",
    description: "Our collection features 28mm competition shafts from Eleiko and Rogue. Every bar is inspected weekly for spin, straightness, and knurl integrity.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    specs: ["215,000 PSI Tensile Strength", "IWF Competition Certified", "Custom Forge Coatings"],
    brands: ["Eleiko", "Rogue", "Uesaka"]
  },
  {
    title: "Calibrated Iron",
    sub: "Zero Tolerance",
    description: "We don't use standard gym plates. Our arsenal consists entirely of calibrated steel, accurate within 10 grams of their stated weight.",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    specs: ["±10g Weight Tolerance", "Thin-profile Chrome", "Color-coded Loading"],
    brands: ["Ivanko", "Kabuki", "Rogue"]
  },
  {
    title: "Force Development",
    sub: "Arsenal Strength",
    description: "Custom-built machines designed for maximum muscle fiber recruitment. No commercial grade filler—only pieces that serve a distinct physiological purpose.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    specs: ["Variable Resistance Curves", "Overload Optimized", "Heavy-Duty Steel Frames"],
    brands: ["Hammer Strength", "Arsenal Strength", "Prime"]
  }
];

const SECONDARY_EQUIPMENT = [
  {
    title: "Performance Flooring",
    tag: "Acoustic Guard",
    description: "40mm impact-absorbing flooring systems that protect both the athlete and the iron.",
    icon: <Layers className="w-6 h-6 text-[#f2f2f2]" />,
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop"
  },
  {
    title: "Recovery Lab",
    tag: "Bio-Response",
    description: "Hyperice systems and infrared saunas for rapid systemic restoration after high-intensity bouts.",
    icon: <Zap className="w-6 h-6 text-[#f2f2f2]" />,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop"
  },
  {
    title: "Logic Monitoring",
    tag: "Data Driven",
    description: "Elite-level bar speed sensors and physiological monitoring available for all Forge members.",
    icon: <Timer className="w-6 h-6 text-[#f2f2f2]" />,
    image: "https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=2069&auto=format&fit=crop"
  }
];

export default function EquipmentPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState("");

  const handleEnroll = (protocol: string) => {
    setSelectedProtocol(protocol);
    setIsOpen(true);
    setIsSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="pt-24 min-h-screen">
      {/* Arsenal Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 mb-6"
            >
              <Badge className="bg-orange-600 text-black text-[10px] tracking-[0.3em] font-black uppercase px-4 py-1 rounded-none">The Arsenal</Badge>
              <span className="text-neutral-500 font-mono text-[10px] tracking-widest">[ INVENTORY v2.4 ]</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12 text-[#f2f2f2]"
            >
              Elite Tools for <br />
              <span className="text-orange-600 italic">Extreme Output.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neutral-400 text-xl font-light leading-relaxed max-w-2xl"
            >
              We don't stock general-purpose machines. Every piece of equipment in the Forge has been curated for its ability to deliver superior results for the dedicated athlete.
            </motion.p>
          </div>
        </div>
        
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.02] pointer-events-none hidden lg:block">
          <span className="text-[20vw] font-black uppercase tracking-tighter leading-none whitespace-nowrap">ARSENAL</span>
        </div>
      </section>

      {/* Main Categories */}
      <section className="py-20 border-t border-neutral-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-32">
            {EQUIPMENT_CATEGORIES.map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex flex-col gap-6">
                    <div>
                      <span className="text-[10px] uppercase font-black tracking-widest text-orange-600 mb-2 block">{cat.sub}</span>
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-6 text-[#f2f2f2]">{cat.title}</h2>
                      <p className="text-neutral-400 text-lg font-light leading-relaxed mb-8 italic">
                        "{cat.description}"
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      {cat.specs.map((spec, i) => (
                        <div key={i} className="flex items-center gap-4 text-xs font-mono tracking-widest text-neutral-500 uppercase">
                          <Settings className="w-4 h-4 text-orange-600" />
                          {spec}
                        </div>
                      ))}
                    </div>

                    <div className="pt-8 border-t border-neutral-900 mt-4">
                      <div className="flex flex-wrap gap-4">
                        {cat.brands.map((brand) => (
                          <span key={brand} className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 bg-neutral-900 text-neutral-400 border border-neutral-800">
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                   <div className="relative group overflow-hidden border border-neutral-800">
                      <img 
                        src={cat.image} 
                        alt={cat.title}
                        className="w-full aspect-[16/9] object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                      <div className="absolute bottom-0 left-0 p-8">
                         <div className="flex items-center gap-4 text-white">
                            <span className="text-[8px] font-black tracking-widest uppercase">Verified System Inventory</span>
                            <ShieldCheck className="w-4 h-4 text-orange-600" />
                         </div>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="py-32 bg-neutral-950/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
             {SECONDARY_EQUIPMENT.map((item, idx) => (
               <Card key={idx} className="bg-[#080808] border-neutral-900 rounded-none overflow-hidden hover:bg-neutral-900 transition-all group relative min-h-[400px]">
                  {/* Background Image */}
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                    <img 
                      src={item.image} 
                      alt="" 
                      className="w-full h-full object-cover grayscale" 
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <CardContent className="p-12 relative z-10 h-full flex flex-col">
                     <div className="mb-10 w-14 h-14 bg-neutral-900/50 flex items-center justify-center border border-neutral-800 group-hover:border-orange-600 transition-all flex-shrink-0">
                        {item.icon}
                     </div>
                     <div className="flex-grow">
                        <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold mb-2 block">{item.tag}</span>
                        <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-orange-600 group-hover:text-white transition-colors">{item.title}</h3>
                        <p className="text-neutral-400 font-light text-sm leading-relaxed mb-8">
                          {item.description}
                        </p>
                     </div>
                     <Button 
                        variant="ghost" 
                        onClick={() => handleEnroll(item.title)}
                        className="relative p-0 text-[9px] uppercase tracking-widest font-black text-[#f2f2f2] hover:bg-transparent hover:text-orange-600 transition-all w-fit group/btn"
                      >
                        <span className="relative z-10 flex items-center">
                          Learn Protocol
                        </span>
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-orange-600 transition-all duration-300 group-hover/btn:w-full"></span>
                     </Button>
                  </CardContent>
               </Card>
             ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-40 bg-[#080808] relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12 text-[#f2f2f2]">Don't Settle For <br /><span className="text-orange-600">Mediocrity.</span></h2>
          <p className="text-neutral-400 max-w-xl mx-auto mb-16 text-lg font-light leading-relaxed">
            Experience the difference that elite equipment makes. Book a facility audit and see why we are the standard for serious performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Button 
                onClick={() => handleEnroll("Facility Tour")}
                className="bg-orange-600 text-black hover:bg-white rounded-none h-16 px-16 font-black uppercase tracking-[0.2em] transition-all"
              >
                Book Facility Tour
             </Button>
             <Button 
                onClick={() => handleEnroll("Membership Inquiry")}
                className="bg-[#f2f2f2] text-black hover:bg-orange-600 rounded-none h-16 px-16 font-black uppercase tracking-[0.2em] transition-all"
              >
                Membership Options
             </Button>
          </div>
        </div>
      </section>

      {/* Enrollment Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#080808] border-neutral-900 text-[#f2f2f2] max-w-md p-0 overflow-hidden rounded-none">
          <div className="relative p-12">
            {!isSubmitted ? (
              <>
                <DialogHeader className="mb-8">
                  <Badge className="bg-orange-600 text-black text-[8px] tracking-[0.3em] font-black uppercase w-fit mb-4 rounded-none">Identity Check</Badge>
                  <DialogTitle className="text-3xl font-black uppercase tracking-tighter leading-none mb-4">
                    Enlist For <span className="text-orange-600">{selectedProtocol}</span>
                  </DialogTitle>
                  <DialogDescription className="text-neutral-500 font-light text-sm">
                    Submit your credentials to the Forge recruitment cell. Our trainers will audit your profile and respond within 24 operational hours.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-neutral-600 font-black">Full Legal Name</label>
                    <Input 
                      required 
                      placeholder="JOHN DOE" 
                      className="bg-neutral-900 border-neutral-800 rounded-none h-14 text-xs font-mono tracking-widest border-2 focus-visible:ring-orange-600 focus-visible:border-orange-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-neutral-600 font-black">Authentication Email</label>
                    <Input 
                      required 
                      type="email" 
                      placeholder="YOUR@IDENTITY.COM" 
                      className="bg-neutral-900 border-neutral-800 rounded-none h-14 text-xs font-mono tracking-widest border-2 focus-visible:ring-orange-600 focus-visible:border-orange-600"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full h-14 bg-orange-600 text-black hover:bg-white rounded-none font-black uppercase text-[11px] tracking-[0.2em] transition-all mt-4">
                   Transmit Credentials
                  </Button>
                </form>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-12"
              >
                <div className="w-20 h-20 rounded-full border-2 border-orange-600 flex items-center justify-center mb-8 relative">
                   <CheckCircle2 className="w-10 h-10 text-orange-600" />
                   <div className="absolute inset-0 rounded-full border-2 border-orange-600 animate-ping opacity-20"></div>
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Transmission <br />Successful</h3>
                <p className="text-neutral-500 font-light text-sm max-w-xs leading-relaxed mb-12">
                  Your application for the <span className="text-orange-600 font-bold">{selectedProtocol}</span> has been received. Sit tight, recruit.
                </p>
                <Button 
                  onClick={() => setIsOpen(false)}
                  className="bg-neutral-900 border border-neutral-800 text-neutral-500 hover:text-white rounded-none px-12 h-12 uppercase text-[10px] tracking-widest font-black transition-all"
                >
                  Return To Terminal
                </Button>
              </motion.div>
            )}
          </div>
          
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-neutral-800 hover:text-orange-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
