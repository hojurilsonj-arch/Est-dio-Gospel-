import { useState } from 'react';
import { motion } from 'motion/react';
import { Piano, Guitar, Settings2, Play, Square, Save, Music } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function VirtualInstruments() {
  const [activeInstrument, setActiveInstrument] = useState<'piano' | 'guitar' | 'synth' | 'drums'>('piano');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [reverb, setReverb] = useState(30);

  const instruments = [
    { id: 'piano', name: 'Grand Piano', icon: Piano },
    { id: 'guitar', name: 'Acoustic Guitar', icon: Guitar },
    { id: 'synth', name: 'Analog Synth', icon: Settings2 },
    { id: 'drums', name: 'Drum Kit', icon: Music },
  ] as const;

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Piano className="w-8 h-8 text-indigo-500" /> Instrumentos Virtuais
          </h2>
          <p className="text-studio-muted mt-2">Crie melodias com instrumentos gerados por IA em tempo real.</p>
        </div>
        
        <div className="flex bg-[#1A1A1F] border border-white/5 rounded-xl p-1">
          {instruments.map(inst => (
            <button
              key={inst.id}
              onClick={() => setActiveInstrument(inst.id)}
              className={cn(
                "px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all",
                activeInstrument === inst.id
                  ? "bg-indigo-500 text-white shadow-lg"
                  : "text-studio-muted hover:text-white"
              )}
            >
              <inst.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{inst.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_300px] gap-6">
        {/* Playable Area */}
        <div className="bg-[#1A1A1F] border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10 text-center space-y-6 w-full">
            <div className="w-32 h-32 mx-auto rounded-full bg-indigo-500/10 border-4 border-indigo-500/30 flex items-center justify-center relative shadow-[0_0_50px_rgba(99,102,241,0.2)]">
              {isPlaying && (
                <>
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500/50 animate-ping" />
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-400/30 animate-pulse" style={{ animationDuration: '2s' }} />
                </>
              )}
              {activeInstrument === 'piano' && <Piano className="w-12 h-12 text-indigo-500" />}
              {activeInstrument === 'guitar' && <Guitar className="w-12 h-12 text-indigo-500" />}
              {activeInstrument === 'synth' && <Settings2 className="w-12 h-12 text-indigo-500" />}
              {activeInstrument === 'drums' && <Music className="w-12 h-12 text-indigo-500" />}
            </div>

            <div className="grid grid-cols-7 gap-2 max-w-2xl mx-auto mt-12 w-full px-4">
              {Array.from({ length: 14 }).map((_, i) => (
                <motion.button
                  whileTap={{ scale: 0.95, y: 5 }}
                  key={i}
                  onPointerDown={() => setIsPlaying(true)}
                  onPointerUp={() => setIsPlaying(false)}
                  onPointerLeave={() => setIsPlaying(false)}
                  className={cn(
                    "h-32 rounded-lg border-b-4 bg-white/5 border-white/10 hover:bg-white/10 transition-colors flex items-end justify-center pb-4",
                    i % 2 === 1 && "bg-white/10 border-white/20 h-24 -mt-4 relative z-10"
                  )}
                >
                  <span className="text-[10px] text-white/30 font-mono">
                    {['C', 'D', 'E', 'F', 'G', 'A', 'B'][i % 7]}{Math.floor(i/7) + 3}
                  </span>
                </motion.button>
              ))}
            </div>

          </div>
        </div>

        {/* Controls Overlay */}
        <div className="space-y-4">
          <div className="bg-[#1A1A1F] border border-white/5 rounded-3xl p-6 space-y-6">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-indigo-500" /> Parâmetros de Mixagem
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-studio-muted">Volume Geral</span>
                  <span className="text-white">{volume}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={volume}
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-white/10 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-indigo-500 [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-studio-muted">Reverb (Acústica)</span>
                  <span className="text-white">{reverb}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={reverb}
                  onChange={(e) => setReverb(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-white/10 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-indigo-500 [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <button className="w-full bg-white text-black py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
                <Save className="w-4 h-4" /> Exportar Loop (WAV)
              </button>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-3xl p-6">
            <h3 className="font-bold text-white mb-2 text-sm">Geração Mágica AI</h3>
            <p className="text-xs text-studio-muted mb-4">Deixe a IA criar uma melodia baseada no seu estilo atual.</p>
            <button className="w-full bg-indigo-500 text-white py-2 rounded-lg font-bold text-xs hover:bg-indigo-600 transition-colors">
              Auto-Compor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
