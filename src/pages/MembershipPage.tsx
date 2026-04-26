import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  Dumbbell, 
  Zap, 
  Shield, 
  Trophy, 
  Clock, 
  Users, 
  Target,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const MEMBERSHIP_TIERS = [
  {
    name: "Initiate",
    price: "49",
    description: "For those starting their journey into the Forge.",
    features: [
      "24/7 Access to Main Floor",
      "Digital Workout Tracking",
      "Locker Room & Shower Access",
      "Basic Equipment Orientation"
    ],
    highlight: false,
    icon: <Target className="w-8 h-8 text-neutral-400" />
  },
  {
    name: "Operator",
    price: "99",
    description: "Our most popular tier for dedicated performance athletes.",
    features: [
      "All Initiate Tier Benefits",
      "Access to Elite Lifting Zone",
      "2 Coaching Consultations/Month",
      "Hydration Station Access",
      "10% Recovery Lab Discount"
    ],
    highlight: true,
    icon: <Zap className="w-8 h-8 text-orange-600" />
  },
  {
    name: "Vanguard",
    price: "189",
    description: "Unrestricted access to every tool and resource in the cell.",
    features: [
      "All Operator Tier Benefits",
      "Unlimited Recovery Lab Access",
      "Biometric Performance Audits",
      "Priority Specialized Equipment",
      "Private Locker & Laundry Service"
    ],
    highlight: false,
    icon: <Shield className="w-8 h-8 text-neutral-400" />
  }
];

const BENEFITS = [
  {
    title: "24/7 Deployment",
    description: "The Iron never sleeps. Secure biometric access 365 days a year.",
    icon: <Clock className="w-5 h-5 text-orange-600" />
  },
  {
    title: "The Arsenal",
    description: "Calibrated plates, precision barbells, and custom-built machines.",
    icon: <Dumbbell className="w-5 h-5 text-orange-600" />
  },
  {
    title: "Elite Culture",
    description: "Surround yourself with individuals obsessed with progress.",
    icon: <Users className="w-5 h-5 text-orange-600" />
  },
  {
    title: "System Integrity",
    description: "Climate-controlled, impeccably maintained, zero distraction.",
    icon: <Trophy className="w-5 h-5 text-orange-600" />
  }
];

export default function MembershipPage() {
  const [enrolling, setEnrolling] = useState<string | null>(null);
  const [enrolled, setEnrolled] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [contactInfo, setContactInfo] = useState({ name: '', email: '', phone: '' });

  const handleEnroll = (tierName: string) => {
    if (enrolling || enrolled) return;
    setEnrolling(tierName);
    
    // Simulate network request
    setTimeout(() => {
      setEnrolling(null);
      setEnrolled(tierName);
      
      // Reset after showing success
      setTimeout(() => {
        setEnrolled(null);
      }, 3000);
    }, 1500);
  };

  const openEnrollDialog = (tierName: string) => {
    setSelectedPlan(tierName);
    setIsDialogOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDialogOpen(false);
    if(selectedPlan) {
      handleEnroll(selectedPlan);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-[#080808]">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden border-b border-neutral-900">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 mb-6"
            >
              <Badge className="bg-orange-600 text-black text-[10px] tracking-[0.3em] font-black uppercase px-4 py-1 rounded-none">Enrollment Open</Badge>
              <span className="text-neutral-500 font-mono text-[10px] tracking-widest">[ SECTOR-7 ADMISSIONS ]</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12 text-[#f2f2f2]"
            >
              Choose Your <br />
              <span className="text-orange-600 italic">Level of Output.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neutral-400 text-xl font-light leading-relaxed max-w-2xl"
            >
              Membership at Forge is more than access to equipment. It's a commitment to the standard. Select the tier that matches your tactical requirements.
            </motion.p>
          </div>
        </div>
        
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.02] pointer-events-none hidden lg:block">
          <span className="text-[20vw] font-black uppercase tracking-tighter leading-none whitespace-nowrap">TIER-PROTOCOL</span>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-neutral-950/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MEMBERSHIP_TIERS.map((tier, idx) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className={`h-full bg-[#080808] border-neutral-900 rounded-none relative group transition-all duration-500 ${tier.highlight ? 'border-orange-600/50 shadow-[0_0_40px_rgba(234,88,12,0.1)]' : 'hover:border-neutral-700'}`}>
                  {tier.highlight && (
                    <div className="absolute top-0 left-0 w-full bg-orange-600 text-black text-[10px] font-black uppercase tracking-widest text-center py-1">
                      Tactical Choice
                    </div>
                  )}
                  
                  <CardHeader className="p-8 pb-0">
                    <div className="mb-6 w-16 h-16 bg-neutral-900 flex items-center justify-center border border-neutral-800 group-hover:border-orange-600 transition-colors">
                      {tier.icon}
                    </div>
                    <CardTitle className="text-3xl font-black uppercase tracking-tighter text-[#f2f2f2]">
                      {tier.name}
                    </CardTitle>
                    <CardDescription className="text-neutral-500 font-light mt-2 uppercase tracking-widest text-[10px]">
                      {tier.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="p-8">
                    <div className="flex items-baseline gap-1 mb-10">
                      <span className="text-4xl font-black text-orange-600 tracking-tighter">${tier.price}</span>
                      <span className="text-neutral-600 text-[10px] uppercase font-bold tracking-widest">/ MONTHLY</span>
                    </div>
                    
                    <div className="space-y-4 mb-12">
                      {tier.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                          <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      onClick={() => openEnrollDialog(tier.name)}
                      disabled={enrolling !== null}
                      className={`w-full h-14 rounded-none font-black uppercase tracking-[0.2em] transition-all text-xs relative overflow-hidden ${
                        tier.highlight 
                          ? 'bg-orange-600 text-black hover:bg-white disabled:opacity-70 disabled:hover:bg-orange-600' 
                          : 'bg-neutral-900 text-[#f2f2f2] border border-neutral-800 hover:border-orange-600 group-hover:text-orange-600 disabled:opacity-50'
                      }`}
                    >
                      <span className={`transition-opacity duration-300 flex items-center justify-center ${enrolling === tier.name ? 'opacity-0' : 'opacity-100'}`}>
                        {enrolled === tier.name ? 'Protocol Active' : 'Try Free'}
                      </span>
                      {enrolling === tier.name && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                        </div>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 border-y border-neutral-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {BENEFITS.map((benefit, idx) => (
              <motion.div 
                key={benefit.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col gap-4"
              >
                <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#f2f2f2]">
                  {benefit.title}
                </h3>
                <p className="text-neutral-500 text-sm font-light leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison CTA */}
      <section className="py-32 bg-[#080808] relative">
        <div className="container mx-auto px-6 text-center">
          <Badge className="bg-neutral-900 text-neutral-500 mb-8 rounded-none border border-neutral-800">Operational Policy</Badge>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-[#f2f2f2]">
            No Long-Term <span className="text-orange-600 italic">Entrapment.</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mb-16 text-lg font-light leading-relaxed italic">
            "Progress is earned, not coerced. We operate on month-to-month contracts because we believe the value of the Forge speaks for itself."
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Button 
                onClick={() => openEnrollDialog('Trial')}
                disabled={enrolling !== null}
                className="bg-orange-600 text-black hover:bg-white rounded-none h-16 px-16 font-black uppercase tracking-[0.2em] transition-all shadow-[0_0_30px_rgba(234,88,12,0.2)] disabled:opacity-70 relative overflow-hidden"
             >
                <span className={`transition-opacity duration-300 flex items-center justify-center ${enrolling === 'Trial' ? 'opacity-0' : 'opacity-100'}`}>
                  {enrolled === 'Trial' ? 'Pass Activated' : 'Try Free'}
                </span>
                {enrolling === 'Trial' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  </div>
                )}
             </Button>
          </div>
        </div>
      </section>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-[#080808] border-2 border-orange-600 text-white rounded-none p-10 sm:max-w-md">
          <DialogHeader className="mb-8 space-y-2 border-b border-neutral-800 pb-6">
            <DialogTitle className="text-4xl font-black uppercase tracking-tighter text-[#f2f2f2]">
              Enrollment <span className="text-orange-600 block italic">Protocol.</span>
            </DialogTitle>
            <DialogDescription className="text-neutral-500 text-[10px] uppercase tracking-[0.2em]">
              Initialize secure connection for {selectedPlan} plan.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="space-y-3">
              <Input 
                placeholder="SUBJECT NAME" 
                className="bg-neutral-900 border-neutral-700 text-white rounded-none h-12 placeholder:text-neutral-600 text-sm font-mono" 
                required
                value={contactInfo.name}
                onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
              />
              <Input 
                placeholder="ORIGIN ADDRESS" 
                type="email"
                className="bg-neutral-900 border-neutral-700 text-white rounded-none h-12 placeholder:text-neutral-600 text-sm font-mono" 
                required
                value={contactInfo.email}
                onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
              />
              <Input 
                placeholder="CONTACT FREQ" 
                type="tel"
                className="bg-neutral-900 border-neutral-700 text-white rounded-none h-12 placeholder:text-neutral-600 text-sm font-mono"
                required
                value={contactInfo.phone}
                onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
              />
            </div>
            <Button type="submit" className="w-full bg-orange-600 text-black hover:bg-white rounded-none font-black uppercase tracking-[0.2em] h-14 text-sm mt-8">
              Initialize Enrollment
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
