import { useState } from 'react';
import { motion } from 'motion/react';
import { DownloadCloud, CloudOff, CheckCircle2, Package, Server, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Plugins({ isOnline = true }) {
  const [downloading, setDownloading] = useState<string | null>(null);

  const mockDownload = (id: string) => {
    setDownloading(id);
    setTimeout(() => setDownloading(null), 3000);
  };

  const packList = [
    {
      id: 'core-vocal',
      name: 'Vocal AI Engine (Core)',
      description: 'Motor principal de IA para transformação vocal. Necessário para usar o gravador offline.',
      size: '250 MB',
      type: 'AI Model',
      downloaded: true,
    },
    {
      id: 'grand-piano',
      name: 'Grand Piano Gospel HQ',
      description: 'Piano sampleado de alta definição para usar no Estúdio Multifaixa (DAW).',
      size: '1.2 GB',
      type: 'Virtual Instrument',
      downloaded: false,
    },
    {
      id: 'choir-pack',
      name: 'Coral Black/Soul Pack',
      description: 'Loops, inflexões e backing vocals estilo Coral Black para arranjos rápidos.',
      size: '450 MB',
      type: 'Soundpack',
      downloaded: false,
    },
    {
      id: 'drums-worship',
      name: 'Worship Drums KIT',
      description: 'Kit de bateria acústica com afinação worship para batidas orgânicas.',
      size: '180 MB',
      type: 'Virtual Instrument',
      downloaded: true,
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-8 flex flex-col h-full space-y-8">
      {/* Network Status Header */}
      <div className={cn("p-4 rounded-2xl border flex items-center justify-between", isOnline ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-orange-500/10 border-orange-500/20 text-orange-400")}>
        <div className="flex items-center gap-3">
          {isOnline ? <Server className="w-5 h-5" /> : <CloudOff className="w-5 h-5" />}
          <div>
            <h3 className="font-semibold text-sm">{isOnline ? 'Online (Estúdio Conectado)' : 'Modo Offline (Pacotes Locais)'}</h3>
            <p className="text-xs opacity-80 mt-0.5">
              {isOnline ? 'Todos os recursos na nuvem liberados. Aproveite para baixar pacotes para quando estiver sem internet.' : 'Você está desconectado. Apenas pacotes baixados no celular funcionarão no DAW.'}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          Gerenciador <span className="text-studio-accent italic font-medium">Offline</span>
        </h2>
        <p className="text-sm text-studio-muted">
          Baixe motores de IA, instrumentos reais e samples para o armazenamento interno do telefone e produza em qualquer lugar sem internet.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 flex-1 overflow-auto pb-8">
        {packList.map((pack) => {
          const isDownloaded = pack.downloaded || downloading === pack.id && false; // simplified logic
          
          return (
            <motion.div 
              key={pack.id}
              className="bg-studio-card border border-studio-border p-6 rounded-[32px] flex flex-col group hover:border-white/20 transition-colors relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-studio-accent">
                  {pack.type === 'AI Model' ? <Smartphone className="w-6 h-6" /> : <Package className="w-6 h-6" />}
                </div>
                
                {pack.downloaded ? (
                  <div className="text-[10px] font-mono text-green-400 border border-green-400/30 bg-green-400/10 px-2 py-1 rounded-md flex items-center gap-1 uppercase">
                    <CheckCircle2 className="w-3 h-3" /> Instalado localmente
                  </div>
                ) : (
                  <div className="text-[10px] font-mono text-studio-muted border border-white/10 px-2 py-1 rounded-md flex items-center gap-1 uppercase">
                    {pack.size}
                  </div>
                )}
              </div>

              <div className="relative z-10">
                <h3 className="text-lg font-medium text-white">{pack.name}</h3>
                <p className="text-xs font-mono text-studio-accent mt-1 mb-3">{pack.type}</p>
                <p className="text-sm text-studio-muted mb-6">{pack.description}</p>
              </div>

              <div className="mt-auto pt-4 border-t border-white/5 relative z-10">
                {pack.downloaded ? (
                  <button className="text-sm font-semibold text-studio-muted hover:text-white transition-colors w-full text-left">
                    Remover do Dispositivo
                  </button>
                ) : (
                  <button 
                    onClick={() => mockDownload(pack.id)}
                    disabled={downloading === pack.id}
                    className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl transition-colors font-medium border border-white/10"
                  >
                    {downloading === pack.id ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Baixando ({pack.size})...
                      </div>
                    ) : (
                      <>
                        <DownloadCloud className="w-5 h-5" />
                        Baixar Cópia Offline
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
