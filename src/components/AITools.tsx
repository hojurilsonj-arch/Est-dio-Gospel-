import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sliders, Type, Upload, Play, Loader2, Wand2, Cpu, MicOff, Settings2, Sparkles, FileAudio } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AITools() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tools = [
    {
      id: 'stem-splitter',
      name: 'Separador de Voz e Instrumental',
      description: 'GRÁTIS & OFFLINE. Isole acapellas e batidas de qualquer música direto no seu dispositivo. Sem internet, 0 lag.',
      icon: Scissors,
      color: 'from-green-500/20 to-emerald-500/5',
      accent: 'text-green-400',
      badge: '100% Grátis Offline'
    },
    {
      id: 'ai-mastering',
      name: 'Masterização Inteligente PRO',
      description: 'Dê peso, clareza e volume de rádio FM à sua mixagem com apenas um clique. Padrão Spotify.',
      icon: Sliders,
      color: 'from-orange-500/20 to-red-500/5',
      accent: 'text-orange-400',
      badge: ''
    },
    {
      id: 'lyric-writer',
      name: 'Compositor IA Avançado',
      description: 'Gere letras, rimas, ideias de refrão ou melhore sua composição atual com IA de criatividade.',
      icon: Type,
      color: 'from-purple-500/20 to-pink-500/5',
      accent: 'text-pink-400',
      badge: ''
    },
    {
      id: 'noise-reducer',
      name: 'Limpeza de Áudio (Denoise)',
      description: 'Remove ventos, chiados e ecos de uma gravação de celular, deixando a voz com qualidade de estúdio isolado.',
      icon: MicOff,
      color: 'from-blue-500/20 to-cyan-500/5',
      accent: 'text-cyan-400',
      badge: ''
    },
    {
      id: 'arrangement-generator',
      name: 'Gerador de Acordes / Harmonia',
      description: 'Coloque uma melodia de voz e a IA descobre os acordes perfeitos de piano ou violão para acompanhar.',
      icon: Settings2,
      color: 'from-yellow-500/20 to-amber-500/5',
      accent: 'text-yellow-400',
      badge: ''
    },
    {
      id: 'samples-extract',
      name: 'Extrator de Samples MIDI',
      description: 'Converte qualquer música de áudio em notas MIDI editáveis para você abrir na sua DAW.',
      icon: FileAudio,
      color: 'from-rose-500/20 to-red-500/5',
      accent: 'text-rose-400',
      badge: 'Novo'
    }
  ];

  const handleUploadClick = (toolId: string) => {
    setActiveTool(toolId);
    if (toolId !== 'lyric-writer' && toolId !== 'arrangement-generator') {
      fileInputRef.current?.click();
    } else {
      // Simulate opening editor
      alert(`Abrindo a área do ${tools.find(t => t.id === toolId)?.name}...`);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsProcessing(true);
      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false);
        setActiveTool(null);
        alert('Processamento Mágico concluído! Os arquivos resultados foram salvos na sua Biblioteca prontas para brilhar ✨.');
      }, 3500);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 md:px-0">
      <div className="text-center mb-12 space-y-3 relative z-10">
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          Facilitadores <span className="text-yellow-500 italic font-medium">Inteligentes</span>
        </h2>
        <p className="text-studio-muted text-sm max-w-2xl mx-auto">
          Ferramentas que antes custavam milhares de reais, agora prontas para rodar no seu bolso. Extração de voz com 100% de privacidade (offline).
        </p>
      </div>

      <input type="file" ref={fileInputRef} className="hidden" accept="audio/*" onChange={handleFileChange} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {tools.map((tool) => (
          <motion.div
            key={tool.id}
            whileHover={{ y: -5 }}
            className="bg-[#121215] border border-white/5 rounded-[32px] p-6 lg:p-8 relative overflow-hidden group hover:border-white/20 transition-all cursor-pointer shadow-lg"
            onClick={() => handleUploadClick(tool.id)}
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-30 pointer-events-none transition-opacity group-hover:opacity-60", tool.color)} />
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-start justify-between">
                <div className={cn("w-14 h-14 rounded-2xl bg-[#1A1A1F] border border-white/10 flex items-center justify-center shadow-inner", tool.accent)}>
                  <tool.icon className="w-7 h-7" />
                </div>
                {tool.badge && (
                  <span className={cn("text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded-md", 
                    tool.id === 'stem-splitter' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                  )}>
                    {tool.badge}
                  </span>
                )}
              </div>
              
              <div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-2">{tool.name}</h3>
                <p className="text-xs lg:text-sm text-studio-muted leading-relaxed min-h-[60px]">
                  {tool.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                {isProcessing && activeTool === tool.id ? (
                  <div className="flex items-center justify-center gap-2 text-sm font-bold text-white py-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processando Áudio...
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-sm font-bold text-white/70 group-hover:text-white transition-colors">
                    <span>
                      {tool.id === 'lyric-writer' || tool.id === 'arrangement-generator' ? 'Abrir Editor' : 'Importar & Extrair'}
                    </span>
                    <Wand2 className="w-4 h-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-yellow-500" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-500/30 rounded-[32px] p-8 flex flex-col md:flex-row items-center gap-8 relative z-10 backdrop-blur-xl shadow-[0_0_50px_rgba(59,130,246,0.15)] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
        <div className="w-24 h-24 shrink-0 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden p-1 shadow-[0_0_30px_rgba(59,130,246,0.4)]">
          <div className="w-full h-full bg-[#0A0A0C] rounded-full flex items-center justify-center">
            <Cpu className="w-10 h-10 text-white" />
          </div>
        </div>
        <div className="text-center md:text-left z-10">
          <h3 className="text-2xl font-bold text-white mb-2">Processamento Neural (NPU)</h3>
          <p className="text-sm text-blue-200 max-w-2xl mb-4 leading-relaxed">
            Seu telefone ou PC possui NPU embarcada? O Estúdio IA Facilitadora utiliza aceleração de hardware nativa para renderizar os áudios 400% mais rápido sem depender da nuvem. Total privacidade.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4">
             <button 
               onClick={() => fileInputRef.current?.click()}
               className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg"
             >
               <Upload className="w-4 h-4" />
               Testar a Velocidade
             </button>
             <span className="text-[10px] text-blue-300 font-mono flex items-center gap-1"><Sparkles className="w-3 h-3"/> ECO MODE ATIVADO</span>
          </div>
        </div>
      </div>
    </div>
  );
}
