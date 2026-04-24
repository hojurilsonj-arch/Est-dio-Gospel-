import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Image as ImageIcon, Video, Wand2, Upload, Play, Loader2, Download, HelpCircle, FileVideo, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function VideoMaker() {
  const [mode, setMode] = useState<'camera' | 'ai'>('ai');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [aiPrompt, setAiPrompt] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleGenerate = () => {
    if (selectedFile) {
      setIsProcessing(true);
      // Simulate AI generation from photo to video with corrections
      setTimeout(() => {
        setIsProcessing(false);
        // Using a cool abstract video URL as a placeholder for the generated music video/correction
        setResult("https://cdn.pixabay.com/video/2020/05/25/40149-425102559_large.mp4");
      }, 4000);
    }
  };

  const resetAll = () => {
    setResult(null);
    setSelectedFile(null);
    setAiPrompt("");
  };

  return (
    <div className="max-w-6xl mx-auto py-8 flex flex-col h-full">
      <div className="text-center mb-8 space-y-3 relative z-10">
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          IA <span className="text-studio-accent italic font-medium">Visual Studio</span>
        </h2>
        <p className="text-studio-muted text-sm max-w-2xl mx-auto">
          Importe sua foto ou vídeo clipe. Nossa IA fará correções automáticas de cor, iluminação e modificará a estética exatamente como você pedir!
        </p>
      </div>

      <div className="flex justify-between items-center mb-8 relative z-10 w-full max-w-3xl mx-auto">
        <div className="flex gap-4">
          <button 
            onClick={() => { setMode('ai'); resetAll(); }}
            className={cn("px-6 py-3 rounded-full flex items-center gap-2 font-medium transition-all shadow-md", mode === 'ai' ? "bg-studio-accent text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]" : "bg-white/5 text-studio-muted hover:bg-white/10")}
          >
            <Sparkles className="w-4 h-4" />
            IA: Corrigir / Melhorar
          </button>
          <button 
            onClick={() => { setMode('camera'); resetAll(); }}
            className={cn("px-6 py-3 rounded-full flex items-center gap-2 font-medium transition-all shadow-md", mode === 'camera' ? "bg-studio-accent text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]" : "bg-white/5 text-studio-muted hover:bg-white/10")}
          >
            <Camera className="w-4 h-4" />
            Gravar
          </button>
        </div>
        
        <button 
          onClick={() => setShowHelp(!showHelp)}
          className={cn("w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white/5 hover:bg-white/10 text-studio-muted hover:text-white")}
          title="Ajuda / Como Funciona?"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 w-full max-w-4xl mx-auto bg-studio-card border border-studio-border rounded-[40px] p-8 relative overflow-hidden flex flex-col items-center justify-center">
        <input type="file" accept="image/*,video/*" ref={fileInputRef} className="hidden" onChange={handleFileSelect} />
        
        <AnimatePresence mode="wait">
          {showHelp ? (
             <motion.div key="help" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#0A0A0C]/95 backdrop-blur-xl z-50 p-10 flex flex-col items-center justify-center text-center">
               <HelpCircle className="w-16 h-16 text-studio-accent mb-6" />
               <h3 className="text-2xl font-bold text-white mb-6">Como Funciona a Edição por IA?</h3>
               <div className="space-y-4 max-w-lg text-studio-muted text-sm text-left mb-8">
                 <p><strong>1. Importe:</strong> Envie uma foto do seu show, capa de álbum ou até mesmo um trecho de videoclipe (MP4/JPG/PNG).</p>
                 <p><strong>2. Descreva:</strong> Diga à IA o que você quer modificar. Exemplos:</p>
                 <ul className="list-disc pl-6 space-y-1 text-white/70">
                   <li>"Deixe a foto com aparência de filme antigo (vintage)"</li>
                   <li>"Corrija a iluminação do meu rosto e remova o fundo"</li>
                   <li>"Transforme esta foto em uma animação com luzes neon passando"</li>
                 </ul>
                 <p><strong>3. Magia:</strong> Nossa IA processa o visual em nuvem e devolve um resultado de altíssima qualidade em poucos segundos.</p>
               </div>
               <button onClick={() => setShowHelp(false)} className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-white/90">
                 Entendido, vamos lá!
               </button>
             </motion.div>
          ) : isProcessing ? (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center z-10">
              <div className="w-24 h-24 relative mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-studio-accent/20 border-t-studio-accent animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-orange-500/20 border-b-orange-500 animate-spin flex items-center justify-center animation-delay-150">
                  <Wand2 className="w-8 h-8 text-white animate-pulse" />
                </div>
              </div>
              <h3 className="text-xl font-medium text-white mb-2">Processando com IA...</h3>
              <p className="text-sm text-studio-muted text-center max-w-sm font-mono">Analisando pixels, corrigindo iluminação e aplicando suas instruções: "{aiPrompt.substring(0, 30)}{aiPrompt.length > 30 ? '...' : ''}"</p>
            </motion.div>
          ) : result && mode === 'ai' ? (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full h-full flex flex-col pt-4 z-10 items-center justify-center">
              <div className="relative w-full max-w-3xl aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
                <video src={result} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                <div className="absolute bottom-6 right-6 flex gap-3">
                  <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all font-medium border border-white/10">
                    <Download className="w-4 h-4" /> Exportar HD
                  </button>
                </div>
              </div>
              <button onClick={resetAll} className="mt-6 text-studio-muted hover:text-white text-sm underline transition-colors">Voltar e criar outro</button>
            </motion.div>
          ) : mode === 'ai' && !selectedFile ? (
            <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center z-10 max-w-md">
              <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[32px] flex items-center justify-center mx-auto mb-6 transform rotate-3 hover:scale-105 transition-transform cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <FileVideo className="w-10 h-10 text-studio-accent" />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Corrija Imagens e Clipes</h3>
              <p className="text-sm text-studio-muted leading-relaxed mb-8">
                Envie uma foto ou clipe curto (max 15s). A Inteligência Artificial fará o tratamento de cor e modificações criativas ao seu gosto.
              </p>
              <button onClick={() => fileInputRef.current?.click()} className="bg-studio-accent text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 mx-auto hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(124,58,237,0.3)]">
                <Upload className="w-5 h-5" /> Importar Arquivo
              </button>
            </motion.div>
          ) : mode === 'ai' && selectedFile ? (
             <motion.div key="prompt" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full max-w-xl z-10 flex flex-col items-center">
               <div className="w-full p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between mb-8">
                 <div className="flex items-center gap-3">
                   <ImageIcon className="w-8 h-8 text-yellow-500" />
                   <div className="text-left">
                     <p className="text-sm font-bold text-white truncate max-w-[200px]">{selectedFile.name}</p>
                     <p className="text-[10px] text-studio-muted uppercase">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Pronto para IA</p>
                   </div>
                 </div>
                 <button onClick={() => setSelectedFile(null)} className="text-xs text-red-400 hover:text-red-300 underline">Trocar</button>
               </div>
               
               <div className="w-full space-y-3 mb-8 text-left">
                 <label className="text-sm font-medium text-white flex items-center gap-2">
                   <Sparkles className="w-4 h-4 text-studio-accent" /> Customização e Correções (Opcional)
                 </label>
                 <textarea
                   value={aiPrompt}
                   onChange={(e) => setAiPrompt(e.target.value)}
                   placeholder="Ex: Melhora a iluminação, tira as manchas do rosto, e adiciona uma vibe de show em Miami..."
                   className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-studio-accent h-32 resize-none placeholder:text-white/20"
                 />
                 <p className="text-xs text-studio-muted flex gap-2">Deixe em branco para auto-correção básica (HDR).</p>
               </div>
               
               <button onClick={handleGenerate} className="w-full bg-studio-accent text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(124,58,237,0.3)]">
                <Wand2 className="w-5 h-5" /> Aplicar Magia e Gerar
              </button>
             </motion.div>
          ) : (
            <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full flex flex-col z-10 items-center justify-center">
               <div className="relative w-full max-w-3xl aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black flex items-center justify-center flex-col gap-4">
                  <Video className="w-16 h-16 text-white/20" />
                  <p className="text-white/50 text-sm">Câmera pronta para capturar.</p>
                  <button className="w-16 h-16 rounded-full border-4 border-red-500/50 bg-red-500 flex items-center justify-center hover:bg-red-400 transition-colors shadow-[0_0_30px_rgba(239,68,68,0.4)] absolute bottom-8">
                     <span className="w-6 h-6 rounded-sm bg-white" />
                  </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
    </div>
  );
}
