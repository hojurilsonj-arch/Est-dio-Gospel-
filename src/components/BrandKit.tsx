import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Wand2, Download, Brush, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BrandKit() {
  const [name, setName] = useState('');
  const [style, setStyle] = useState('Minimalista e Moderno');
  const [isGenerating, setIsGenerating] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  const styles = ['Minimalista e Moderno', 'Worship Tradicional', 'Urbano / Black', 'Acústico Orgânico'];

  const handleGenerate = () => {
    if (!name) return;
    setIsGenerating(true);
    
    // Pollinations AI prompt for logo generation
    setTimeout(() => {
      const prompt = `Professional music artist logo design for "${name}", ${style.toLowerCase()} style, simple vector logo, flat design, solid dark background, extremely high quality, clean typography`;
      setLogoUrl(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true`);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="text-center mb-12 space-y-3 relative z-10">
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          Identidade Visual & <span className="text-studio-accent italic font-medium">Logotipos</span>
        </h2>
        <p className="text-studio-muted text-sm max-w-2xl mx-auto">
          Crie a sua marca como artista. Um logo profissional fortalece sua carreira nas plataformas digitais e nas redes sociais.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 relative z-10">
        {/* Form Controls */}
        <div className="bg-studio-card border border-studio-border rounded-[40px] p-8 space-y-8">
          <div>
            <label className="text-[11px] uppercase tracking-widest text-studio-muted mb-3 block px-1">Seu Nome Artístico ou Banda</label>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: Ministério Louvar"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder-studio-muted focus:outline-none focus:border-studio-accent focus:ring-1 focus:ring-studio-accent transition-all text-lg font-medium"
            />
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-widest text-studio-muted mb-3 block px-1">Estilo do Logo</label>
            <div className="grid grid-cols-2 gap-3">
              {styles.map(s => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={cn(
                    "p-4 rounded-2xl border text-sm font-medium transition-all text-left",
                    style === s 
                      ? "bg-studio-accent/20 border-studio-accent text-white" 
                      : "bg-white/5 border-white/5 text-studio-muted hover:bg-white/10 hover:text-white"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={!name || isGenerating}
            className="w-full bg-studio-accent text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] active:scale-95"
          >
            <Wand2 className="w-5 h-5" />
            {isGenerating ? 'Analisando Estilos...' : 'Gerar Meu Novo Logo'}
          </button>
        </div>

        {/* Preview Area */}
        <div className="bg-studio-card border border-studio-border rounded-[40px] p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.1)_0%,transparent_70%)] pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                <Loader2 className="w-12 h-12 text-studio-accent animate-spin mb-4" />
                <p className="text-sm font-mono text-studio-muted uppercase tracking-widest">Desenhando traços...</p>
              </motion.div>
            ) : logoUrl ? (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative z-10 text-center w-full">
                <div className="w-full max-w-sm aspect-square mx-auto rounded-[32px] overflow-hidden border border-white/10 shadow-2xl relative group/img">
                  <img src={logoUrl} alt="Logo Gerado" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
                      <Download className="w-5 h-5" /> Baixar Logo (PNG HQ)
                    </button>
                  </div>
                </div>
                <div className="mt-8 flex justify-center gap-4">
                  <button onClick={handleGenerate} className="text-studio-accent text-sm hover:underline flex items-center gap-2">
                    <Brush className="w-4 h-4" /> Gerar Variação
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-studio-muted z-10">
                <div className="w-32 h-32 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center mx-auto mb-6 bg-white/5">
                  <Palette className="w-10 h-10 opacity-50" />
                </div>
                <p className="text-sm max-w-[250px] mx-auto">Sua nova identidade visual, gerada instantânea e profissionalmente.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
