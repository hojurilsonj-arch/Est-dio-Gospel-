import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Sparkles, Download, CheckCircle, Loader2 } from 'lucide-react';
import { Recording } from '@/types';
import { cn } from '@/lib/utils';

interface CoverArtProps {
  recordings: Recording[];
  onUpdateRecording: (updated: Recording) => void;
}

export default function CoverArt({ recordings, onUpdateRecording }: CoverArtProps) {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(recordings.length > 0 ? recordings[0].id : null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const currentRecording = recordings.find(r => r.id === selectedTrack);

  const handleGenerate = () => {
    if (!prompt || !currentRecording) return;
    setIsGenerating(true);
    
    // Simulate AI generation delay, use pollinations.ai for instant image AI simulation
    setTimeout(() => {
      const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ' gospel album cover professional photography high quality')}?width=512&height=512&nologo=true`;
      
      onUpdateRecording({
        ...currentRecording,
        coverArtUrl: imageUrl
      });
      
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 flex flex-col h-full">
      <div className="text-center mb-8 space-y-3">
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          Gerador de <span className="text-studio-accent italic font-medium">Capas AI</span>
        </h2>
        <p className="text-sm text-studio-muted">
          Crie artes deslumbrantes para seus singles, EPs e álbuns usando nossa inteligência artificial.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8 flex-1">
        <div className="bg-studio-card rounded-[40px] border border-studio-border p-8 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-studio-accent/5 to-transparent opacity-50" />
          
          <AnimatePresence mode="wait">
            {!currentRecording ? (
              <motion.div key="empty" className="text-center text-studio-muted z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Nenhuma música selecionada</p>
              </motion.div>
            ) : isGenerating ? (
              <motion.div key="generating" className="text-center text-studio-accent flex flex-col items-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Loader2 className="w-16 h-16 animate-spin mb-4" />
                <p className="font-mono uppercase tracking-widest text-xs">Pintando sua obra de arte...</p>
              </motion.div>
            ) : currentRecording.coverArtUrl ? (
              <motion.div key="result" className="relative group/image z-10" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <img 
                  src={currentRecording.coverArtUrl} 
                  alt="Capa Gerada" 
                  className="w-80 h-80 object-cover rounded-2xl shadow-2xl border border-white/10"
                />
                <button className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md text-white p-3 rounded-xl hover:bg-white/30 transition-colors opacity-0 group-hover/image:opacity-100 shadow-xl">
                  <Download className="w-5 h-5" />
                </button>
              </motion.div>
            ) : (
              <motion.div key="placeholder" className="w-80 h-80 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-studio-muted bg-white/5 z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ImageIcon className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-sm">Pronto para gerar</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="bg-studio-card rounded-[32px] border border-studio-border p-6">
            <h3 className="text-sm font-medium text-white mb-4">1. Selecione a Faixa</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {recordings.length === 0 && <p className="text-xs text-studio-muted">Sua biblioteca está vazia.</p>}
              {recordings.map(rec => (
                <button
                  key={rec.id}
                  onClick={() => setSelectedTrack(rec.id)}
                  className={cn(
                    "w-full text-left p-3 rounded-xl border transition-all text-sm truncate",
                    selectedTrack === rec.id ? "bg-studio-accent/20 border-studio-accent text-white" : "bg-white/5 border-white/5 text-studio-muted hover:bg-white/10"
                  )}
                >
                  {rec.prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-studio-card rounded-[32px] border border-studio-border p-6 flex-1">
            <h3 className="text-sm font-medium text-white mb-4">2. Descreva a Capa</h3>
            <textarea 
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Ex: Uma pomba branca voando sobre nuvens douradas ao pôr do sol, estilo pintura a óleo..."
              className="w-full bg-studio-bg border border-studio-border rounded-xl p-4 text-sm text-studio-text placeholder:text-studio-muted focus:outline-none focus:ring-1 focus:ring-studio-accent h-32 resize-none mb-4"
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt || !currentRecording}
              className="w-full bg-studio-accent text-white h-12 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(124,58,237,0.2)]"
            >
              <Sparkles className="w-5 h-5" />
              {isGenerating ? 'Gerando Arte...' : 'Gerar Capa (Grátis)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
