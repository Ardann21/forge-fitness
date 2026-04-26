import { useState } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  ChevronRight,
  Sparkles,
  ArrowRight,
  Shield,
  Layers,
  Network,
  Bot,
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

const DISCIPLINES = [
  {
    id: "01",
    title: "Iron Cell",
    sub: "Powerlifting & Strength",
    description: "Focus on the big three: Squat, Bench, and Deadlift. Scientific periodization for maximal force production.",
    features: ["Bi-weekly technique review", "Custom RPE programming", "Meet preparation blocks"],
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Vanguard",
    sub: "Tactical Conditioning",
    description: "High-intensity metabolic conditioning designed for first responders, athletes, and high-performers.",
    features: ["Hybrid energy system work", "Functional movement mastery", "Endurance resilience"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Kinetic",
    sub: "Mobility & Restoration",
    description: "Unlocking hidden potential through advanced soft-tissue work, joint mobilization, and active recovery.",
    features: ["Fascial release protocols", "Corrective exercise library", "Flow-state integration"],
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1000&auto=format&fit=crop"
  }
];

const PROGRAMS = [
  {
    title: "Novice Ignition",
    duration: "12 Weeks",
    intensity: "Medium",
    price: "$299",
    tag: "Entry"
  },
  {
    title: "Hypertrophy Lab",
    duration: "16 Weeks",
    intensity: "High",
    price: "$449",
    tag: "Advanced"
  },
  {
    title: "Championship Peak",
    duration: "8 Weeks",
    intensity: "Maximum",
    price: "$599",
    tag: "Elite"
  }
];

export default function TrainingPage() {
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
    // Simulate API delay
    setTimeout(() => {
      // In a real app, you'd send this data to a backend
    }, 1000);
  };

  return (
    <div className="pt-24 min-h-screen">
      {/* Training Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-20"
          >
            <Badge className="bg-orange-600/10 text-orange-600 border-none px-4 py-1 rounded-none uppercase text-[9px] tracking-[0.3em] font-black mb-6">
              Core Methodologies
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8">
              Training <span className="text-orange-600 italic">Protocols</span>
            </h1>
            <p className="text-neutral-500 max-w-2xl text-lg font-light leading-relaxed">
              Our training system is built on decades of elite performance data. We don't guess; we calculate. Welcome to the laboratory of human potential.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {DISCIPLINES.map((discipline, idx) => (
              <motion.div
                key={discipline.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="aspect-[4/5] overflow-hidden mb-8 relative border border-neutral-900 group-hover:border-orange-600/50 transition-all duration-500">
                    <img 
                    src={discipline.image} 
                    alt={discipline.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0 opacity-80 group-hover:opacity-100"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent"></div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-4xl font-black text-neutral-800 leading-none mb-2 block group-hover:text-orange-600 transition-colors uppercase">{discipline.id}</span>
                      <h3 className="text-2xl font-black uppercase tracking-tight text-white">{discipline.title}</h3>
                   </div>
                </div>
                <p className="text-[10px] uppercase font-black tracking-widest text-orange-600 mb-3">{discipline.sub}</p>
                <p className="text-neutral-400 text-sm font-light leading-relaxed mb-6">
                  {discipline.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {discipline.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-neutral-300 font-medium">
                      <Zap className="w-3 h-3 text-orange-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="outline" 
                  onClick={() => handleEnroll(discipline.title)}
                  className="w-full rounded-none border-neutral-800 text-[10px] uppercase tracking-[0.2em] font-black group-hover:bg-orange-600 group-hover:text-neutral-900 group-hover:border-orange-600 transition-all text-neutral-300"
                >
                  Join Protocol <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Blocks */}
      <section className="py-32 border-t border-neutral-900 bg-white/[0.01]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-600 font-black mb-4 block underline decoration-orange-600 decoration-2 underline-offset-8">Standardized Intelligence</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">Operational <br /><span className="text-orange-600">Blueprints</span></h2>
            </div>
            <p className="text-neutral-400 max-w-sm text-sm leading-relaxed font-light">
              Ready-to-deploy training programs for self-directed athletes looking for elite-level structure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
             {PROGRAMS.map((program, idx) => (
               <Card 
                  key={idx} 
                  className="bg-[#080808] border-neutral-900 rounded-none hover:bg-neutral-900/40 transition-colors group cursor-pointer"
                  onClick={() => handleEnroll(program.title)}
                >
                  <CardContent className="p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4">
                      <span className="text-[8px] font-black uppercase tracking-widest text-neutral-600 group-hover:text-orange-600/40 transition-colors">{program.tag}</span>
                    </div>
                    <div className="mb-10">
                       <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-orange-600 transition-colors text-white">{program.title}</h3>
                       <div className="flex items-center gap-6">
                         <div className="flex flex-col">
                           <span className="text-[9px] uppercase tracking-widest text-neutral-500 mb-1">Duration</span>
                           <span className="text-xs font-bold text-neutral-200">{program.duration}</span>
                         </div>
                         <div className="flex flex-col">
                           <span className="text-[9px] uppercase tracking-widest text-neutral-500 mb-1">Intensity</span>
                           <span className="text-xs font-bold text-orange-600">{program.intensity}</span>
                         </div>
                       </div>
                    </div>
                    <div className="flex items-end justify-between">
                       <div className="flex flex-col">
                         <span className="text-[9px] uppercase tracking-widest text-neutral-500 mb-1">One-Time Enlist</span>
                         <span className="text-3xl font-black tracking-tighter text-white">{program.price}</span>
                       </div>
                       <Button size="icon" className="bg-neutral-900 border border-neutral-800 rounded-none group-hover:bg-orange-600 group-hover:text-black group-hover:border-orange-600 transition-all">
                         <ArrowRight className="w-5 h-5" />
                       </Button>
                    </div>
                  </CardContent>
               </Card>
             ))}
          </div>
        </div>
      </section>

      {/* Featured Insight / Tech */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#080808] z-0"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto border border-neutral-900 bg-neutral-900/10 p-12 md:p-24 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
              <Bot className="w-64 h-64 text-orange-600 -mr-32 -mt-32" />
            </div>
            <div className="relative z-10">
              <Badge className="bg-zinc-800 text-white rounded-none px-3 font-black uppercase text-[9px] tracking-widest mb-8">System Update</Badge>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-12">Biometric <br /><span className="text-neutral-800">Integration</span></h2>
              <p className="text-neutral-400 text-lg font-light leading-relaxed mb-12 max-w-2xl">
                Every training session is tracked using our proprietary ForgeOS. We monitor central nervous system fatigue, HRV, and movement velocity to ensure you are training at your specific limit, never beyond it.
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { label: "Velocity Tracking", val: "Tendo Cells" },
                  { label: "Fatigue Analysis", val: "CNS Optic" },
                  { label: "Performance", val: "Delta Phase" },
                  { label: "Recovery", val: "Bio-Sync" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col border-l border-orange-600/20 pl-4">
                    <span className="text-[9px] uppercase tracking-widest text-neutral-600 mb-1">{item.label}</span>
                    <span className="text-sm font-black uppercase tracking-tight">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs / Recruitment */}
      <section className="py-24 border-t border-neutral-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-24 items-start">
             <div>
               <h2 className="text-4xl font-black uppercase tracking-tight mb-8">Training Intelligence</h2>
               <div className="space-y-8">
                 {[
                   { q: "Is this for beginners?", a: "Yes. Our 'Ignition' protocol is designed specifically for those entering elite strength training, focusing on foundation first." },
                   { q: "Do I need a personal coach?", a: "Not necessarily. Our 'Operational Blueprints' provide everything you need for self-directed success, though 1:1 coaching accelerates results." },
                   { q: "What is 24/7 access?", a: "Exactly that. Biometric entry for all members at any time, day or night. Your schedule, your progress." }
                 ].map((item, i) => (
                   <div key={i} className="group border-b border-neutral-900 pb-8 hover:border-orange-600/30 transition-colors">
                     <h3 className="text-lg font-black uppercase mb-3 flex items-center gap-3">
                       <span className="text-orange-600 text-xs font-mono">[{i+1}]</span>
                       {item.q}
                     </h3>
                     <p className="text-neutral-400 font-light text-sm leading-relaxed">{item.a}</p>
                   </div>
                 ))}
               </div>
             </div>
             <div className="bg-zinc-950 p-12 md:p-20 text-white border border-zinc-800">
               <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">Ready to <br />Execute?</h2>
               <p className="font-bold text-sm mb-12 uppercase tracking-wide opacity-80 leading-relaxed">
                 Schedule a 15-minute diagnostic call with a Forge Lead Trainer to identify your optimal starting protocol.
               </p>
               <Button 
                onClick={() => handleEnroll("Diagnostic Call")}
                className="bg-zinc-800 text-white hover:bg-zinc-700 hover:text-white rounded-none w-full h-16 font-black uppercase tracking-[0.2em] transition-all"
               >
                 Book Diagnostic Call
               </Button>
               <p className="text-[10px] uppercase font-black tracking-widest mt-8 text-center opacity-60 italic">Zero Commitment. Direct Intelligence.</p>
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
                  <Badge className="bg-zinc-800 text-white text-[8px] tracking-[0.3em] font-black uppercase w-fit mb-4 rounded-none">Identity Check</Badge>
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
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-neutral-600 font-black">Primary Objective</label>
                    <select className="w-full bg-neutral-900 border-neutral-800 border-2 rounded-none h-14 px-4 text-xs font-mono tracking-widest text-white appearance-none focus:outline-none focus:border-orange-600 uppercase">
                      <option>Max Strength</option>
                      <option>Hypertrophy</option>
                      <option>Conditioning</option>
                      <option>Mobility</option>
                    </select>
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
                  Your application for the <span className="text-orange-600 font-bold">{selectedProtocol}</span> protocol has been received. Sit tight, recruit.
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
