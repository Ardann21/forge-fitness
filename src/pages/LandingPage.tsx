import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Shield, 
  ArrowRight, 
  Bot,
  Layers,
  Network,
  CheckCircle2,
  X
} from 'lucide-react';
import { memo, useState } from 'react';
import React from 'react';
import heroBg from '../assets/hero-bg.webp';
import dumbellVideo from '../assets/dumbellvideo.mp4';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { BentoGrid, type BentoItem } from '@/components/ui/bento-grid';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const TRAINING_STATS = [
  { label: "Personal Training", value: "1:1 Coaching" },
  { label: "Powerlifting", value: "Iron Cell" },
  { label: "Conditioning", value: "Tactical" },
  { label: "Recovery", value: "Body Work" }
];

const FORGE_STEPS = [
  { step: "01", title: "Assessment", desc: "Detailed biomechanical audit and goal setting to map your trajectory.", icon: Network },
  { step: "02", title: "Ignition", desc: "Base phase focusing on mobility, compound mechanics, and work capacity.", icon: Cpu },
  { step: "03", title: "Overload", desc: "High-intensity blocks designed to push the envelope of your physical limits.", icon: Bot },
  { step: "04", title: "Ascension", desc: "Maintenance of peak performance and transition to advanced specialized programming.", icon: Zap }
];

const membershipItems: BentoItem[] = [
  {
    title: "Base Access",
    meta: "$49/MO",
    description: "Full access to international locations and community events.",
    icon: <Layers className="w-5 h-5" />,
    status: "Standard",
    tags: ["24/7", "Global"],
    colSpan: 1,
  },
  {
    title: "Elite Squad",
    meta: "$149/MO",
    description: "Unlimited group training, personalized nutrition guide, and priority equipment access.",
    icon: <Network className="w-5 h-5" />,
    status: "Popular",
    tags: ["Coaching", "Science"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "Iron Temple",
    meta: "$499/MO",
    description: "Private bay access, dedicated biometric tracking, and monthly 1:1 strategy sessions.",
    icon: <Cpu className="w-5 h-5" />,
    status: "Founder",
    tags: ["Private", "Tech"],
    colSpan: 2,
  },
  {
    title: "Recovery Cell",
    meta: "Included",
    description: "Cryotherapy and infrared saunas for optimal metabolic health.",
    icon: <Shield className="w-5 h-5" />,
    tags: ["Biohacking"],
    colSpan: 1,
  },
];

const TrainingStat = memo(({ stat, index }: { stat: typeof TRAINING_STATS[0], index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="border-l border-neutral-900 pl-6"
  >
     <p className="text-[9px] uppercase tracking-widest text-orange-600 mb-1 font-black">{stat.label}</p>
     <p className="text-3xl font-black tracking-tight">{stat.value}</p>
  </motion.div>
));

const ForgeMethodStep = memo(({ item, index }: { item: typeof FORGE_STEPS[0], index: number }) => (
  <motion.div 
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay: index * 0.15, ease: [0.215, 0.61, 0.355, 1] }}
    className="flex gap-6 md:gap-12 group border-l border-neutral-900 pl-6 md:pl-12"
  >
    <div className="text-5xl md:text-8xl font-black text-neutral-900 group-hover:text-orange-600/20 transition-colors duration-700 leading-none select-none">
      {item.step}
    </div>
    <div className="pt-2">
      <div className="flex items-center gap-4 mb-4 md:mb-6">
         <item.icon className="w-5 h-5 text-orange-600" />
         <h3 className="text-xl md:text-3xl font-black uppercase tracking-tight">{item.title}</h3>
      </div>
      <p className="text-neutral-400 max-w-lg leading-relaxed font-light group-hover:text-neutral-300 transition-colors text-sm md:text-base">{item.desc}</p>
    </div>
  </motion.div>
));

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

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
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 md:pt-48 overflow-hidden z-10">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0 bg-[#080808]"
        >
          <img 
            src={heroBg} 
            alt="Forge Fitness Gym Training"
            className="w-full h-full object-cover opacity-60"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent"></div>
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-12 gap-0">
            <div className="col-span-12 lg:col-span-8 border-l border-orange-600/50 pl-8 lg:pl-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-8 flex items-center gap-4"
              >
                <span className="w-12 h-[1px] bg-orange-600"></span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-orange-600 font-black italic">No Excuses. Only Progress.</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
                className="text-[48px] sm:text-[60px] md:text-[110px] lg:text-[150px] font-black leading-[0.85] md:leading-[0.82] tracking-tighter uppercase mb-8 md:mb-12"
              >
                Forge<br />
                <span className="text-orange-600">Your</span><br />
                Legacy
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-16 flex flex-col md:flex-row items-start gap-16"
              >
                <div className="max-w-[320px]">
                  <p className="text-neutral-300 text-sm leading-relaxed font-light mb-8">
                    Elite strength and conditioning for those who demand more from themselves. Industry-leading equipment, world-class coaching, and a culture of absolute commitment.
                  </p>
                  <div className="flex gap-4">
                     <Button 
                        onClick={() => handleEnroll("General Training")}
                        className="bg-orange-600 text-black hover:bg-white rounded-none px-10 h-14 font-black uppercase tracking-widest text-[11px] transition-all"
                      >
                        Start Training
                     </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Modalities */}
      <section id="training" className="py-32 border-t border-neutral-900 z-10 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="flex-1 w-full">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[2px] bg-orange-600"></span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-bold">Elite Specialization</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">Master Your <br /><span className="text-neutral-700">Craft.</span></h2>
              <p className="text-neutral-400 text-lg mb-12 leading-relaxed font-light max-w-lg">
                We specialize in high-performance results. Our methodology combines scientific programming with the raw grit of veteran strength training.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                {TRAINING_STATS.map((stat, idx) => (
                  <TrainingStat key={idx} stat={stat} index={idx} />
                ))}
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="flex-1 w-full flex flex-col justify-center relative min-h-[300px] sm:min-h-[400px] md:min-h-[600px] group"
            >
              <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden bg-neutral-900/20">
                <video 
                  src={dumbellVideo}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 opacity-60 scale-x-[0.95] scale-y-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="membership" className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight uppercase">Commit to the <span className="text-orange-600">Grind.</span></h2>
            <p className="text-neutral-400 text-lg font-light">
              Transparent memberships for serious athletes. No hidden fees, just results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 mb-16">
            <BentoGrid 
              items={membershipItems} 
              onItemClick={(item) => handleEnroll(item.title)}
            />
          </div>

          <div className="text-center">
            <Link to="/membership">
              <Button 
                variant="outline" 
                className="border-neutral-800 text-neutral-400 hover:text-white hover:border-orange-600 transition-all rounded-none h-14 px-12 uppercase text-[10px] tracking-[0.3em] font-black"
              >
                Explore Full Tiers <ArrowRight className="w-4 h-4 ml-4 text-orange-600" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* The Forge Process */}
      <section className="py-24 md:py-32 border-t border-neutral-900 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
            <div className="lg:sticky lg:top-32 max-w-sm">
               <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-[1px] bg-orange-600"></span>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-500 italic">Evolution Road</span>
               </div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter uppercase leading-none">The Forge<br/>Method<span className="text-orange-600">.</span></h2>
              <p className="text-neutral-400 font-light leading-relaxed">Break through plateaus with a system designed for consistent, incremental progress.</p>
            </div>
            <div className="flex-1 space-y-16 md:space-y-32">
              {FORGE_STEPS.map((item, idx) => (
                <ForgeMethodStep key={idx} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative border-t border-neutral-900 z-10">
        <div className="container mx-auto px-6">
           <div className="grid md:grid-cols-12 gap-0 border border-neutral-800">
              <div className="md:col-span-8 p-12 md:p-20 border-r border-neutral-800 bg-neutral-900/10">
                 <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none tracking-tighter uppercase">Join The<br/>Legacy<span className="text-orange-600 italic">.</span></h2>
                 <p className="text-neutral-400 font-light text-lg mb-12 max-w-md">
                    The first step is the hardest. We'll handle the rest. Secure your founder's rate today.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 max-w-md">
                    <div className="flex-1 bg-neutral-900 border border-neutral-800 flex items-center px-6">
                      <Input 
                        type="email" 
                        placeholder="YOUR@IDENTITY" 
                        className="border-none bg-transparent text-white placeholder:text-neutral-700 h-14 pl-0 text-xs font-mono font-bold tracking-widest focus-visible:ring-0"
                      />
                    </div>
                    <Button 
                      onClick={() => handleEnroll("Waitlist")}
                      className="h-14 px-10 rounded-none bg-orange-600 text-[#080808] hover:bg-white transition-all font-black uppercase text-[11px] tracking-[0.2em]"
                    >
                      Enlist Today
                    </Button>
                 </div>
              </div>
              <div className="md:col-span-4 p-12 bg-neutral-900/30 flex flex-col justify-center items-center text-center">
                 <div className="w-16 h-16 rounded-full border border-orange-600 flex items-center justify-center mb-6">
                    <div className="w-2 h-2 bg-orange-600 rounded-full animate-ping"></div>
                 </div>
                 <p className="text-[10px] font-mono text-orange-600 mb-2 uppercase tracking-widest font-black">Status: Recruitment Open</p>
                 <p className="text-neutral-400 text-xs tracking-widest uppercase font-bold">Limited Slots Remaining</p>
              </div>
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
    </>
  );
}
