const FOOTER_LINKS = [
  { title: "Contact", val: "ops@forge.fitness" },
  { title: "Base Alpha", val: "Los Angeles, CA" },
  { title: "Base Beta", val: "Austin, TX" },
  { title: "Intel", val: ["Training", "Program", "Equipment"] }
];

export function Footer() {
  return (
    <footer className="py-20 border-t border-neutral-900 bg-[#080808] relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-4">
            <div className="flex flex-col mb-8">
              <span className="text-2xl font-black tracking-tighter leading-none uppercase italic text-[#f2f2f2]">Forge<span className="text-orange-600">.</span>Fitness</span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-neutral-500 mt-1 font-bold italic underline">Built Not Born</span>
            </div>
            <p className="text-neutral-500 text-sm max-w-[240px] font-light leading-relaxed">
              Elite strength and human performance cell. 
            </p>
          </div>
          
          <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
             {FOOTER_LINKS.map((item, idx) => (
               <div key={idx} className="flex flex-col gap-3">
                 <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-600 font-black">{item.title}</span>
                 {Array.isArray(item.val) ? (
                   <div className="flex flex-col gap-2">
                     {item.val.map(v => <a key={v} href="#" className="text-xs font-bold hover:text-orange-600 transition-colors uppercase tracking-widest text-[10px] text-neutral-400">{v}</a>)}
                   </div>
                 ) : (
                   <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">{item.val}</span>
                 )}
               </div>
             ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-neutral-900 gap-6">
          <div className="text-[9px] font-mono text-neutral-700 tracking-widest uppercase font-bold">
            © 2026 FORGE FITNESS CELL. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8 text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-black">
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
             <a href="#" className="hover:text-white transition-colors">Behance</a>
             <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
