import { Recording } from '@/types';
import { Music, Play, Trash2, Calendar, FileMusic, Download, Activity, Upload, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef } from 'react';

interface LibraryProps {
  recordings: Recording[];
  onDelete: (id: string) => void;
  onUpload?: (recording: Recording) => void;
}

export default function Library({ recordings, onDelete, onUpload }: LibraryProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpload) {
      const newRecording: Recording = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        prompt: file.name.replace(/\.[^/.]+$/, ""), // remove extension
        generatedMusic: URL.createObjectURL(file), // create local url for playback
        status: 'completed'
      };
      onUpload(newRecording);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-light tracking-tight text-white mb-2">
            Biblioteca <span className="text-studio-accent italic font-medium">Musical</span>
          </h2>
          <p className="text-sm text-studio-muted">Suas produções processadas por IA, prontas para distribuição.</p>
        </div>
        <div className="flex gap-4 items-center">
          <input 
            type="file" 
            accept="audio/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileUpload}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="text-xs font-semibold bg-white text-black px-4 py-2.5 rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Upload className="w-4 h-4" />
            Importar do Celular
          </button>
          
          <div className="text-xs font-mono text-studio-accent uppercase tracking-widest bg-studio-accent/10 px-4 py-2 rounded-full border border-studio-accent/20 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            {recordings.length} Faixas
          </div>
        </div>
      </div>

      {recordings.length === 0 ? (
        <div className="h-[400px] border border-dashed border-white/10 rounded-[40px] flex flex-col items-center justify-center space-y-6 text-studio-muted bg-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-studio-bg opacity-50 pointer-events-none" />
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-full bg-studio-accent/10 flex items-center justify-center border border-studio-accent/20 relative z-10"
          >
            <FileMusic className="w-12 h-12 text-studio-accent opacity-50 group-hover:opacity-100 transition-opacity" />
          </motion.div>
          <div className="text-center relative z-10">
            <h3 className="text-xl font-medium text-white mb-2">Sua biblioteca está vazia</h3>
            <p className="max-w-md text-sm">Vá para o Estúdio, cante uma melodia e veja a mágica da Inteligência Artificial transformar sua voz em uma obra de arte.</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          {recordings.map((rec, i) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group p-6 rounded-[32px] bg-studio-card border border-studio-border hover:border-studio-accent/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)] transition-all relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-studio-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
               <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-studio-accent to-studio-accent-secondary p-[1px] overflow-hidden">
                    {rec.coverArtUrl ? (
                      <img src={rec.coverArtUrl} alt="Capa" className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      <div className="w-full h-full bg-studio-card rounded-2xl flex items-center justify-center group-hover:bg-studio-accent/10 transition-colors">
                        <Music className="w-8 h-8 text-white opacity-80" />
                      </div>
                    )}
                  </div>
                  <button className="absolute inset-0 m-auto w-10 h-10 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all shadow-xl">
                    <Play className="w-5 h-5 ml-1" />
                  </button>
                </div>
                
                <div className="flex-1 space-y-2">
                  <h4 className="text-lg text-white font-medium line-clamp-1">{rec.prompt}</h4>
                  <div className="flex items-center gap-4 text-[10px] font-mono text-studio-muted uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-studio-accent/70" />
                      {new Date(rec.timestamp).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 rounded-md border border-white/10">
                      HQ AI FLAC
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="h-10 bg-white/5 rounded-full px-4 flex items-center border border-white/5">
                    <audio src={rec.generatedMusic} controls controlsList="nodownload" className="h-8 w-40 md:w-56 invert brightness-100 opacity-60 hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      className="h-10 px-4 rounded-full flex items-center justify-center text-studio-muted hover:text-white hover:bg-white/10 transition-colors border border-white/5 bg-white/5 shadow-sm text-xs gap-2"
                      title="Exportar HQ (Tamanho Leve)"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">AAC HQ</span>
                    </button>
                    <button 
                      onClick={() => onDelete(rec.id)}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-studio-muted hover:text-red-400 hover:bg-red-400/10 transition-colors border border-transparent hover:border-red-400/20"
                      title="Deletar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
