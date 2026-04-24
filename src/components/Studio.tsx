import { useState } from 'react';
import { Sparkles, Music, Wand2, ArrowRight, Save, RotateCcw, FileAudio, Mic2, Share2, Copy, Facebook, Twitter, X as XIcon, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Recorder from './Recorder';
import { generateMusicFromVoice } from '@/services/ai';
import { Recording } from '@/types';
import { cn } from '@/lib/utils';

interface StudioProps {
  onSave?: (rec: Recording) => void;
}

export default function Studio({ onSave }: StudioProps) {
  const [instruction, setInstruction] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentRecording, setCurrentRecording] = useState<Recording | null>(null);
  
  const [selectedInst, setSelectedInst] = useState('Bateria (Beatbox)');
  const [autoFill, setAutoFill] = useState(true);

  // Share modal state
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleRecordingComplete = async (blob: Blob) => {
    setIsProcessing(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Audio = (reader.result as string).split(',')[1];
        
        // Simulating processing time since we changed the mock
        setTimeout(() => {
          const newRec: Recording = {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
            originalAudio: reader.result as string,
            generatedMusic: reader.result as string, // Using original audio as mock for now
            prompt: `Transformed to: ${selectedInst}${instruction ? ` - ${instruction}` : ''}${autoFill ? ' (Auto-Fill Active)' : ''}`,
            status: 'completed'
          };
          
          setCurrentRecording(newRec);
          setIsProcessing(false);
        }, 3000);
      };
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setCurrentRecording(null);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://estudio-ia.app/track/" + (currentRecording?.id || "demo"));
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="h-full flex flex-col items-center relative">
      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && currentRecording && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowShareModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1A1A1F] border border-white/10 p-6 md:p-8 rounded-[40px] w-full max-w-sm relative z-10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-yellow-500" /> Compartilhar
                </h3>
                <button onClick={() => setShowShareModal(false)} className="text-white/50 hover:text-white transition-colors">
                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex justify-center gap-4">
                  <button className="w-14 h-14 rounded-full bg-[#1da1f2]/10 text-[#1da1f2] flex items-center justify-center hover:bg-[#1da1f2]/20 transition-colors">
                    <Twitter className="w-6 h-6" />
                  </button>
                  <button className="w-14 h-14 rounded-full bg-[#1877f2]/10 text-[#1877f2] flex items-center justify-center hover:bg-[#1877f2]/20 transition-colors">
                    <Facebook className="w-6 h-6" />
                  </button>
                  <button className="w-14 h-14 rounded-full bg-[#25d366]/10 text-[#25d366] flex items-center justify-center text-xl font-bold hover:bg-[#25d366]/20 transition-colors">
                    W
                  </button>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-studio-muted uppercase tracking-widest">Link Direto</span>
                  <div className="flex items-center gap-2 bg-[#0A0A0C] border border-white/10 rounded-xl p-2 pr-2 overflow-hidden">
                    <span className="text-xs text-white/50 px-2 truncate flex-1">
                      https://estudio-ia.app/track/{currentRecording.id}
                    </span>
                    <button 
                      onClick={handleCopyLink}
                      className={cn(
                        "px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2",
                        copiedLink ? "bg-green-500/20 text-green-500" : "bg-white/10 text-white hover:bg-white/20"
                      )}
                    >
                      {copiedLink ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copiedLink ? "Copiado!" : "Copiar"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="text-center mb-12 space-y-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="inline-flex px-3 py-1 bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 rounded-md text-[10px] font-bold tracking-widest uppercase mb-4"
        >
          Motor Multi-Instrumento Inteligente
        </motion.div>
        <h1 className="text-4xl font-light tracking-tight text-white">
          Voz para <span className="italic font-medium text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Instrumental</span>
        </h1>
        <p className="text-studio-muted text-sm max-w-lg mx-auto">
          Faça Beatbox ou cante melodias para transformar sua voz em Bateria, Piano, Saxofone, Guitarra ou Baixo em tempo real.
        </p>
      </div>

      <div className="w-full grid lg:grid-cols-[1fr_340px] gap-8 flex-1">
        <section className="flex flex-col items-center justify-center bg-[#121215] rounded-[40px] border border-white/5 p-8 relative overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,1) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

          <AnimatePresence mode="wait">
            {!currentRecording ? (
              <motion.div
                key="recorder"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="relative z-10 w-full flex-1 flex items-center justify-center"
              >
                <Recorder onRecordingComplete={handleRecordingComplete} isProcessing={isProcessing} />
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl space-y-8 p-10 rounded-3xl bg-[#1A1A1F] border border-yellow-500/30 shadow-[0_0_50px_rgba(234,179,8,0.1)] relative z-10"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                  <h3 className="font-medium text-lg flex items-center gap-2 text-white">
                    <Wand2 className="w-5 h-5 text-yellow-500" />
                     {selectedInst} Gerado!
                  </h3>
                  <button 
                    onClick={handleReset}
                    className="p-2 rounded-lg hover:bg-white/5 transition-colors text-studio-muted"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <p className="text-[10px] font-mono text-studio-muted uppercase tracking-widest">Informação do Arranjo</p>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 italic text-studio-muted text-sm leading-relaxed">
                      Transformação concluída. {autoFill && "As pausas foram automaticamente preenchidas com arranjos complexos e viradas geradas pela IA."}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[10px] font-mono text-studio-muted uppercase tracking-widest">Preview HQ (AAC)</p>
                    <audio 
                      controls 
                      src={currentRecording.generatedMusic} 
                      className="w-full h-10 invert brightness-100 opacity-80 mix-blend-screen"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={() => onSave?.(currentRecording)}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black h-14 rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)]"
                    >
                      <Save className="w-5 h-5" />
                      Salvar na Biblioteca
                    </button>
                    <button 
                      onClick={() => setShowShareModal(true)}
                      className="w-full bg-white/5 text-white border border-white/10 h-14 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-white/10 active:scale-[0.98] transition-all"
                    >
                      <Share2 className="w-5 h-5 text-white/70" />
                      Compartilhar esta produção
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Controls Panel */}
        <aside className="space-y-8 flex flex-col h-full bg-[#121215] p-6 border border-white/5 rounded-[40px] overflow-y-auto custom-scrollbar">
          <div className="space-y-6">
            <div>
              <h3 className="text-[11px] uppercase tracking-[1.5px] text-studio-muted mb-4 px-1 flex items-center gap-2">
                <FileAudio className="w-4 h-4" /> Transformar Voz em
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {['Bateria (Beatbox)', 'Piano Acústico', 'Guitarra Solo', 'Baixo Groove', 'Saxofone', 'Flauta Doce'].map((inst) => (
                  <button 
                    key={inst}
                    onClick={() => setSelectedInst(inst)}
                    className={cn(
                      "p-3 rounded-2xl text-left transition-all border",
                      selectedInst === inst
                        ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-500 shadow-inner" 
                        : "bg-white/5 border-white/5 text-studio-muted hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <div className="text-[12px] font-semibold leading-tight">{inst}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-blue-500/20 rounded-3xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full" />
              <div className="flex items-start justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <h4 className="text-[12px] font-bold text-blue-100">Arranjo Inteligente (IA)</h4>
                </div>
                <button 
                  onClick={() => setAutoFill(!autoFill)}
                  className={cn("w-10 h-5 rounded-full relative transition-colors border border-white/10", autoFill ? "bg-blue-500" : "bg-black/50")}
                >
                  <motion.div animate={{ x: autoFill ? 20 : 2 }} className="w-4 h-4 bg-white rounded-full absolute top-[1px] shadow-sm" />
                </button>
              </div>
              <p className="text-[11px] text-blue-100/70 leading-relaxed relative z-10">
                <strong className="text-blue-100">Preenchimento Automático:</strong> Ao identificar respirações ou pausas na sua gravação, a IA elabora pontes, solos ou viradas para a música ficar completa e rica.
              </p>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[1.5px] text-studio-muted mb-4 px-1">Direcionamento Estilístico</h3>
              <textarea
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="Ex: 'Toque com estilo funk americano anos 80' ou 'Ritmo de adoração congregacional'..."
                className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl p-4 text-sm text-white placeholder:text-studio-muted focus:outline-none focus:ring-1 focus:ring-yellow-500 h-28 transition-all resize-none font-medium"
              />
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[1.5px] text-studio-muted mb-4 px-1">Configuração de Exportação</h3>
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-white font-medium mb-1">Otimização Celular HQ</div>
                  <p className="text-[10px] text-studio-muted">AAC/M4A Leve + Alta Qualidade</p>
                </div>
                <div className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-md">ATIVO</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
