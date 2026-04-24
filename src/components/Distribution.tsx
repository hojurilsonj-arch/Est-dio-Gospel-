import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Globe, Apple, PlayCircle, CheckCircle, UploadCloud, AlertCircle, Clock } from 'lucide-react';
import { Recording } from '@/types';
import { cn } from '@/lib/utils';

interface DistributionProps {
  recordings: Recording[];
}

export default function Distribution({ recordings }: DistributionProps) {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [isDistributing, setIsDistributing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [publishType, setPublishType] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  const handleDistribute = () => {
    setIsDistributing(true);
    setTimeout(() => {
      setIsDistributing(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 2000);
  };

  const platforms = [
    { name: 'Spotify', icon: Globe, color: 'text-green-500' },
    { name: 'Apple Music', icon: Globe, color: 'text-rose-500' },
    { name: 'YouTube Music', icon: Globe, color: 'text-red-500' },
    { name: 'Deezer', icon: Globe, color: 'text-purple-500' },
    { name: 'Tidal', icon: Globe, color: 'text-zinc-900 dark:text-white' },
    { name: 'TikTok', icon: Globe, color: 'text-cyan-500' },
  ];

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExternalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a temporary recording for this external file just for distribution
      const externalTrack = {
        id: `ext_${Date.now()}`,
        prompt: file.name.replace(/\.[^/.]+$/, ""),
        path: URL.createObjectURL(file), // mock path
        duration: 0,
        timestamp: Date.now(),
        status: 'completed' as const,
        generatedMusic: URL.createObjectURL(file)
      };
      // We auto-select it for distribution
      setSelectedTrack(externalTrack.id);
      // We could add it to the list visually, but for now we just show a success message
      alert(`Faixa "${file.name}" importada e pronta para distribuição!`);
      // Simulating adding it to the list temporarily to allow selection
      recordings.unshift(externalTrack); 
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="text-center mb-12 space-y-3">
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          Distribuição <span className="text-yellow-500 italic font-medium">Global Turbo</span>
        </h2>
        <p className="text-studio-muted text-sm max-w-2xl mx-auto">
          Publique suas músicas originais nas maiores plataformas de streaming do mundo em apenas 1 hora. 
          O serviço é <strong className="text-yellow-500">100% Gratuito</strong> — você retém 100% dos seus lucros.
        </p>
        <div className="pt-4">
          <input type="file" ref={fileInputRef} className="hidden" accept="audio/*" onChange={handleExternalUpload} />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full text-sm font-medium transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/10"
          >
            <UploadCloud className="w-4 h-4" />
            Importar do Celular para Publicar
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6 bg-studio-card p-8 rounded-[40px] border border-studio-border">
          <h3 className="text-lg font-medium text-white flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-studio-accent" />
            Selecione a Faixa
          </h3>

          {recordings.length === 0 ? (
            <div className="p-10 border border-dashed border-white/10 rounded-3xl text-center text-studio-muted text-sm bg-white/5">
              Não há gravações na sua biblioteca. Grave no estúdio primeiro.
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {recordings.map((rec) => (
                <button
                  key={rec.id}
                  onClick={() => setSelectedTrack(rec.id)}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left",
                    selectedTrack === rec.id 
                      ? "bg-studio-accent/10 border-studio-accent" 
                      : "bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10"
                  )}
                >
                  <div className={cn("w-4 h-4 rounded-full border-2 flex items-center justify-center", selectedTrack === rec.id ? "border-studio-accent" : "border-studio-muted")}>
                    {selectedTrack === rec.id && <div className="w-2 h-2 bg-studio-accent rounded-full" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{rec.prompt}</p>
                    <p className="text-[10px] text-studio-muted font-mono mt-1">ID: {rec.id}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6 bg-studio-card p-8 rounded-[40px] border border-studio-border relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-studio-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <h3 className="text-lg font-medium text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-studio-accent" />
            Lojas de Destino
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {platforms.map(p => (
              <div key={p.name} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl">
                <p.icon className={cn("w-5 h-5", p.color)} />
                <span className="text-sm text-white/80">{p.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-medium text-white block">Opções de Lançamento</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPublishType('immediate')}
                  className={cn(
                    "p-3 rounded-xl border text-sm flex items-center justify-center gap-2 transition-all",
                    publishType === 'immediate'
                      ? "bg-studio-accent/20 border-studio-accent text-studio-accent font-bold"
                      : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                  )}
                >
                  <Clock className="w-4 h-4" />
                  Imediatamente (1 hora)
                </button>
                <button
                  onClick={() => setPublishType('scheduled')}
                  className={cn(
                    "p-3 rounded-xl border text-sm flex items-center justify-center gap-2 transition-all",
                    publishType === 'scheduled'
                      ? "bg-studio-accent/20 border-studio-accent text-studio-accent font-bold"
                      : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                  )}
                >
                  <AlertCircle className="w-4 h-4" />
                  Agendar Lançamento
                </button>
              </div>

              {publishType === 'scheduled' && (
                <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2">
                  <div className="space-y-1">
                    <label className="text-xs text-studio-muted">Data</label>
                    <input 
                      type="date" 
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-studio-muted">Hora</label>
                    <input 
                      type="time" 
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4 flex gap-3 text-orange-200 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-orange-500 mt-0.5" />
              <div className="space-y-1">
                <p><b>Geração de Receita Ativada (Grátis):</b> Você ganhará em dólares por cada audição (play) nas plataformas digitais.</p>
                <p className="text-orange-200/70 text-xs">
                  {publishType === 'immediate' ? 'A publicação leva no mínimo 1 hora.' : 'A publicação ocorrerá na data e hora selecionadas.'} O registro ISRC é criado automaticamente. <b>Taxa da plataforma: 0% (Totalmente grátis).</b>
                </p>
              </div>
            </div>

            <button
              disabled={!selectedTrack || isDistributing || success || (publishType === 'scheduled' && (!scheduleDate || !scheduleTime))}
              onClick={handleDistribute}
              className={cn(
                "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all",
                (!selectedTrack || (publishType === 'scheduled' && (!scheduleDate || !scheduleTime))) ? "bg-white/5 text-white/20 cursor-not-allowed" 
                : success ? "bg-green-500 text-white" 
                : "bg-white text-black hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(255,255,255,0.2)]"
              )}
            >
              {isDistributing ? (
                <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : success ? (
                <>
                  <Clock className="w-5 h-5" />
                  {publishType === 'immediate' ? 'No ar em até 1 hora!' : 'Lançamento Agendado!'}
                </>
              ) : (
                <>
                  <UploadCloud className="w-5 h-5" />
                  {publishType === 'immediate' ? 'Publicar Imediatamente' : 'Agendar Lançamento'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
