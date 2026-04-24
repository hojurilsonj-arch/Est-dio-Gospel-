import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Square, Pause, Plus, Settings2, Volume2, Mic, Piano, Drum, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Daw({ recordings }: { recordings: any[] }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [tracks, setTracks] = useState([
    { id: 1, name: 'Vocal Principal', type: 'vocal', icon: Mic, color: 'bg-red-500', volume: 80, active: true },
    { id: 2, name: 'Piano Analógico', type: 'instrument', icon: Piano, color: 'bg-blue-500', volume: 90, active: true },
    { id: 3, name: 'Bateria Acústica', type: 'drums', icon: Drum, color: 'bg-green-500', volume: 75, active: true },
  ]);

  const handleAddTrack = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setTracks([
        ...tracks,
        {
          id: Date.now(),
          name: file.name.replace(/\.[^/.]+$/, ""),
          type: 'imported',
          icon: Activity,
          color: 'bg-orange-500',
          volume: 80,
          active: true,
        }
      ]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-studio-bg text-studio-text overflow-hidden relative">
      {/* Offline Status indicator */}
      <div className="absolute top-16 right-4 z-50 bg-green-500/10 border border-green-500/20 text-green-400 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest flex items-center gap-2 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        MOTOR OFFLINE OTIMIZADO ACTIVE (0ms Latência)
      </div>

      {/* Top Toolbar */}
      <div className="h-14 border-b border-studio-border bg-studio-card flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex bg-white/5 rounded-lg border border-white/10 p-1">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn("w-10 h-8 flex items-center justify-center rounded-md transition-all", isPlaying ? "bg-studio-accent text-white" : "hover:bg-white/10")}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button className="w-10 h-8 flex items-center justify-center rounded-md hover:bg-white/10">
              <Square className="w-4 h-4 fill-current" />
            </button>
          </div>
          
          <div className="bg-black/50 border border-white/5 rounded-md px-4 py-1.5 font-mono text-sm text-studio-accent flex items-center gap-6">
            <span>00:01:24.05</span>
            <span className="text-studio-muted">|</span>
            <span>120 BPM</span>
            <span className="text-studio-muted">|</span>
            <span>4/4</span>
          </div>
        </div>

        <button className="text-xs font-semibold bg-white text-black px-4 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
          Exportar Mixagem
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Track Headers */}
        <div className="w-64 border-r border-studio-border bg-studio-card shrink-0 overflow-y-auto">
          {tracks.map(track => (
            <div key={track.id} className="h-24 border-b border-white/5 p-3 flex flex-col justify-between group relative">
              {/* Highlight bar */}
              <div className={cn("absolute left-0 top-0 bottom-0 w-1", track.active ? track.color : "bg-white/10")} />
              
              <div className="flex items-center justify-between pl-2">
                <div className="flex items-center gap-2">
                  <track.icon className="w-4 h-4 text-studio-muted" />
                  <span className="text-xs font-medium truncate w-32">{track.name}</span>
                </div>
                <div className="flex gap-1">
                  <button className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-studio-muted hover:text-white hover:bg-white/10">M</button>
                  <button className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-studio-muted hover:text-white hover:bg-white/10">S</button>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-2">
                <Volume2 className="w-3 h-3 text-studio-muted" />
                <div className="h-1.5 flex-[0.8] bg-black/50 rounded-full overflow-hidden">
                   <div className={cn("h-full", track.color)} style={{ width: `${track.volume}%` }} />
                </div>
                <Settings2 className="w-3 h-3 text-studio-muted ml-auto cursor-pointer" />
              </div>
            </div>
          ))}
          
          <div className="relative w-full h-16">
            <input 
              type="file" 
              accept="audio/*" 
              onChange={handleAddTrack} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              title="Importar áudio do dispositivo"
            />
            <button className="w-full h-full flex items-center justify-center gap-2 text-sm text-studio-muted hover:text-white hover:bg-white/5 transition-colors">
              <Plus className="w-4 h-4" />
              Adicionar Trilha
            </button>
          </div>
        </div>

        {/* Timeline Area (Visual Representation only) */}
        <div className="flex-1 overflow-x-auto overflow-y-auto bg-studio-bg relative">
           {/* Grid background */}
           <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '100px 100%' }} />
           
           {/* Playhead */}
           <div className={cn("absolute top-0 bottom-0 w-px bg-studio-accent z-20 pointer-events-none", isPlaying ? "left-[30%]" : "left-[10px]")}>
             <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-studio-accent absolute -left-[5px] top-0" />
           </div>

           <div className="relative z-10 w-[2000px]">
              {tracks.map((track, i) => (
                <div key={track.id} className="h-24 border-b border-white/5 flex items-center p-2 relative">
                   {track.active && (
                     <motion.div 
                       className={cn("h-16 rounded-md opacity-80 border border-white/20 flex relative overflow-hidden", track.color)}
                       style={{ width: i === 0 ? '400px' : i === 1 ? '600px' : i === 2 ? '800px' : '200px', left: i === 3 ? '400px' : '50px' }}
                     >
                       {/* Simulate waveform */}
                       <div className="absolute inset-0 flex items-center gap-[2px] px-2 mix-blend-overlay opacity-50">
                         {Array.from({ length: 40 }).map((_, j) => (
                           <div key={j} className="flex-1 bg-white rounded-full" style={{ height: `${Math.random() * 80 + 20}%` }} />
                         ))}
                       </div>
                       <span className="text-[10px] font-bold text-white/80 p-2 relative z-10 drop-shadow-md">{track.name}</span>
                     </motion.div>
                   )}
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Bottom Piano Roll / Instrument Control placeholder */}
      <div className="h-48 border-t border-studio-border bg-studio-card flex items-center justify-center">
        <div className="text-center">
          <Piano className="w-8 h-8 text-studio-muted mx-auto mb-2 opacity-50" />
          <p className="text-sm text-studio-muted">Conecte um teclado MIDI ou ative o teclado virtual para gravar novos instrumentos em tempo real.</p>
        </div>
      </div>
    </div>
  );
}
