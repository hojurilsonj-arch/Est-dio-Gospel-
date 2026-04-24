import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, TrendingUp, Star, Radio, Cast, Tv, Users, Music, ExternalLink, Speaker } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppState } from '@/types';

interface DashboardProps {
  onNavigate: (tab: AppState) => void;
  currentUser: string;
}

const GLOBAL_ADS = [
  { name: "The Weeknd", type: "Novo Lançamento", image: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=300&auto=format&fit=crop" },
  { name: "Justin Bieber", type: "Tour Mundial", image: "https://images.unsplash.com/photo-1520638023430-8ce845ea0bf6?q=80&w=300&auto=format&fit=crop" },
  { name: "Ed Sheeran", type: "Álbum Acústico", image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9da?q=80&w=300&auto=format&fit=crop" },
  { name: "Taylor Swift", type: "Regravação", image: "https://images.unsplash.com/photo-1516280440503-a50f8e7490b4?q=80&w=300&auto=format&fit=crop" },
];

export default function Dashboard({ onNavigate, currentUser }: DashboardProps) {
  const [isCasting, setIsCasting] = useState(false);

  const toggleCast = () => {
    setIsCasting(true);
    setTimeout(() => {
      alert("Procurando dispositivos para espelhar (TV, Chromecast, Apple TV)...");
      setIsCasting(false);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-6 space-y-8 pb-32">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-[#0A0A0C] border border-white/10 rounded-[32px] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 space-y-4 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Olá, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{currentUser}</span>
          </h1>
          <p className="text-studio-muted mt-2 max-w-xl text-sm md:text-base">
            Bem-vindo ao maior estúdio de gravação do mundo. Descubra parcerias, grave seus hits com IA e distribua para todas as plataformas.
          </p>
          <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
            <button 
              onClick={() => onNavigate('daw')}
              className="bg-white text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <Music className="w-5 h-5" /> Começar a Gravar
            </button>
            <button 
              onClick={toggleCast}
              className="bg-white/10 text-white border border-white/20 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-white/20 transition-all"
            >
              <Cast className="w-5 h-5" /> Espelhar na TV
            </button>
          </div>
        </div>
      </div>

      {/* Ads: Global Artists */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" /> Em Destaque Mundial
          </h2>
          <span className="text-xs text-studio-muted uppercase tracking-widest bg-white/5 px-2 py-1 rounded">Anúncios / Patrocinados</span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GLOBAL_ADS.map((ad, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer rounded-2xl overflow-hidden relative border border-white/10 aspect-square"
            >
              <img src={ad.image} alt={ad.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4">
                <span className="text-[10px] uppercase tracking-widest text-yellow-500 font-bold mb-1">{ad.type}</span>
                <h3 className="text-white font-bold text-lg leading-tight">{ad.name}</h3>
                <div className="h-0 overflow-hidden group-hover:h-8 transition-all duration-300 mt-2">
                  <span className="text-xs bg-white/20 px-3 py-1.5 rounded-full backdrop-blur flex items-center gap-1 w-max">
                    <ExternalLink className="w-3 h-3" /> Ver Perfil
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-xl font-bold text-white pt-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-purple-500" /> Ações Rápidas
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { id: 'studio', label: 'Estúdio de IA', icon: Radio, color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
          { id: 'distribution', label: 'Lançar Música', icon: TrendingUp, color: 'bg-green-500/10 text-green-400 border-green-500/20' },
          { id: 'collabs', label: 'Procurar Feats', icon: Users, color: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
          { id: 'video', label: 'Gerar Videoclipe', icon: Tv, color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
        ].map((action) => (
          <button
            key={action.id}
            onClick={() => onNavigate(action.id as AppState)}
            className={cn(
              "p-6 rounded-2xl border transition-all text-left group hover:scale-[1.02]",
              action.color,
              "hover:bg-opacity-20"
            )}
          >
            <action.icon className="w-8 h-8 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-white whitespace-nowrap">{action.label}</h3>
          </button>
        ))}
      </div>

    </div>
  );
}
