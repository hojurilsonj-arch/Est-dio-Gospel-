import { useState, useEffect } from 'react';
import { Music, Play, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ADS = [
  {
    id: 1,
    name: "Jürílson Chipa",
    description: "Novo fenômeno musical. Ouça agora os maiores sucessos e lançamentos exclusivos.",
    image: "https://images.unsplash.com/photo-1516280440503-a50f8e7490b4?q=80&w=300&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 2,
    name: "DUETO RÚBEN",
    description: "Prepare-se para ser tocado. O grupo duo que está transformando a música gospel.",
    image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9da?q=80&w=300&auto=format&fit=crop",
    link: "#"
  }
];

export default function AdBanner() {
  const [currentAd, setCurrentAd] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAd((prev) => (prev + 1) % ADS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#1A1A1F] border-y border-white/10 p-3 relative overflow-hidden">
      <div className="absolute top-0 right-0 bg-yellow-500 text-black text-[9px] font-bold px-2 py-0.5 rounded-bl-lg uppercase tracking-widest z-10 shadow-md">
        Patrocínio
      </div>
      
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentAd}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 flex-1"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 shadow-[0_0_15px_rgba(234,179,8,0.2)] border border-white/10 relative group cursor-pointer">
              <img src={ADS[currentAd].image} alt={ADS[currentAd].name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm sm:text-base font-bold text-white truncate group-hover:text-yellow-500 transition-colors cursor-pointer inline-flex items-center gap-1">
                {ADS[currentAd].name} <ExternalLink className="w-3 h-3 text-studio-muted" />
              </h4>
              <p className="text-xs text-studio-muted line-clamp-1 sm:line-clamp-2">{ADS[currentAd].description}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="shrink-0 ml-4 hidden sm:block">
          <button className="bg-yellow-500 text-black px-4 py-2 rounded-xl text-xs font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(234,179,8,0.3)]">
             <Music className="w-4 h-4" /> Escutar Agora
          </button>
        </div>
      </div>
    </div>
  );
}
