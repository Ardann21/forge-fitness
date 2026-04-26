import { motion } from 'motion/react';
import { Menu, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const NAV_ITEMS = [
  { name: 'Training', path: '/training' },
  { name: 'Equipment', path: '/equipment' },
  { name: 'Membership', path: '/membership' },
  { name: 'Location', path: '/location' }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`flex items-center justify-between md:justify-start gap-8 md:gap-14 px-8 md:px-12 py-3.5 rounded-full border-2 transition-all duration-500 w-full max-w-5xl ${
            isScrolled 
              ? 'bg-[#080808]/90 backdrop-blur-xl border-orange-600/20 shadow-[0_0_30px_rgba(234,88,12,0.05)]' 
              : 'bg-[#080808]/20 backdrop-blur-md border-neutral-900'
          }`}
        >
          <Link to="/" className="flex flex-col cursor-pointer group">
            <span className="text-xl font-black tracking-tighter leading-none uppercase italic text-[#f2f2f2]">Forge<span className="text-orange-600">.</span>Fitness</span>
            <span className="text-[7px] uppercase tracking-[0.4em] text-neutral-500 mt-1 font-black hidden md:block">Strength & Conditioning 24</span>
          </Link>

          <div className="hidden md:flex items-center gap-10 text-[9px] uppercase tracking-[0.3em] font-black">
            {NAV_ITEMS.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`transition-colors relative group ${location.pathname === item.path ? 'text-orange-600' : 'text-neutral-400 hover:text-white'}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block ml-auto">
            <Button 
              variant="ghost" 
              onClick={() => {
                setIsModalOpen(true);
                setIsSubmitted(false);
              }}
              className="h-8 rounded-full border border-neutral-800 text-[9px] uppercase tracking-[0.2em] font-black text-neutral-300 hover:text-white hover:bg-orange-600 hover:text-black hover:border-orange-600 transition-all px-6"
            >
              Join The Tribe
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger render={<Button variant="ghost" size="icon" className="text-white h-8 w-8" />}>
                <Menu className="w-5 h-5 text-[#f2f2f2]" />
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#080808] border-neutral-900 text-[#f2f2f2] w-full sm:w-[300px]">
                <div className="flex flex-col gap-10 mt-16 px-4">
                  <div className="flex flex-col">
                    <span className="text-3xl font-black uppercase tracking-tighter italic">Forge<span className="text-orange-600">.</span>Fitness</span>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 mt-2 font-black">Elite Training Cell</span>
                  </div>
                  <div className="flex flex-col gap-6">
                    {NAV_ITEMS.map((item) => (
                      <Link 
                        key={item.name} 
                        to={item.path} 
                        className={`text-2xl font-black tracking-tight transition-colors uppercase ${location.pathname === item.path ? 'text-orange-600' : 'hover:text-orange-600'}`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                  <Button 
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsModalOpen(true);
                      setIsSubmitted(false);
                    }}
                    className="h-14 bg-orange-600 text-black font-black uppercase tracking-widest text-xs rounded-none mt-8"
                  >
                    Join The Tribe
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </motion.div>
      </nav>

      {/* Global Enrollment Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-[#080808] border-neutral-900 text-[#f2f2f2] max-w-md p-0 overflow-hidden rounded-none">
          <div className="relative p-12">
            {!isSubmitted ? (
              <>
                <DialogHeader className="mb-8">
                  <Badge className="bg-orange-600 text-black text-[8px] tracking-[0.3em] font-black uppercase w-fit mb-4 rounded-none">Recruitment Cell</Badge>
                  <DialogTitle className="text-3xl font-black uppercase tracking-tighter leading-none mb-4">
                    Enlist For <span className="text-orange-600">Assessment</span>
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
                  Your credentials have been logged. A recruitment officer will be in touch shortly.
                </p>
                <Button 
                  onClick={() => setIsModalOpen(false)}
                  className="bg-neutral-900 border border-neutral-800 text-neutral-500 hover:text-white rounded-none px-12 h-12 uppercase text-[10px] tracking-widest font-black transition-all"
                >
                  Return To Terminal
                </Button>
              </motion.div>
            )}
          </div>
          

        </DialogContent>
      </Dialog>
    </>
  );
}
