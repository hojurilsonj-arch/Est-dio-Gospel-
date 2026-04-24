import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Lightbulb, X, Sparkles, Zap, Smartphone, MonitorSmartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppState } from '@/types';

interface AIFeedbackWidgetProps {
  currentTab: AppState;
}

export default function AIFeedbackWidget({ currentTab }: AIFeedbackWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  // Auto-show notification after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const getTipsForTab = () => {
    switch (currentTab) {
      case 'daw':
        return "Dica de Mestre: Certifique-se de estar com o Modo Offline ativado se for viajar! Importe seu beatbox e ative o 'Preenchimento Automático' na aba AI para ver a mágica de ritmos virarem violões.";
      case 'distribution':
        return "Sua última faixa tem 89% de match com as tendências! Ao distribuir, nós enviamos o áudio comprimido otimizado sem perder qualidade de estúdio, economizando dados e bateria na subida da música.";
      case 'video':
        return "Para gerar o videoclipe perfeito da sua banda, selecione uma foto de alta resolução (onde dê pra ver os rostos claramente). A música será sincronizada com os movimentos das bocas!";
      case 'logo':
        return "Os logos minimalistas têm maior taxa de conversão nas plataformas, pois ficam visíveis mesmo muito pequenos (tipo telas de celular)!";
      default:
        return "Estúdio IA Facilitadora está rodando em Eco Mode 🍃. Usamos processamento local inteligente (WASM) para não aquecer ou drenar a bateria do seu telefone/PC. Compatibilidade ativa para Android, iOS, tablets e Windows atualizado!";
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-[320px] bg-[#1A1A1F] border border-yellow-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 blur-2xl rounded-full pointer-events-none" />
            
            <div className="flex justify-between items-start mb-3 relative z-10">
              <div className="flex items-center gap-2 text-yellow-500">
                <Bot className="w-5 h-5" />
                <h4 className="font-bold text-sm">IA Facilitadora</h4>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-studio-muted hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-studio-text leading-relaxed relative z-10 mb-4">
              {getTipsForTab()}
            </p>

            <div className="flex gap-2 text-[10px] uppercase font-mono tracking-widest text-[#4ade80] opacity-80 pt-3 border-t border-white/10 mb-3">
               <div className="flex items-center gap-1"><Zap className="w-3 h-3" /> Bateria Otimizada</div>
               <div className="flex items-center gap-1"><MonitorSmartphone className="w-3 h-3" /> Multi-Device</div>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-1 relative z-10">
              <h5 className="text-[11px] font-bold text-white uppercase tracking-widest mb-2 flex items-center gap-1">
                Fale Connosco <Sparkles className="w-3 h-3 text-yellow-500" />
              </h5>
              <p className="text-xs text-studio-muted flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> +244 942812062
              </p>
              <p className="text-xs text-studio-muted flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> hojurilsonj@gmail.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowNotification(false);
        }}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-xl relative",
          isOpen ? "bg-white/10 text-white" : "bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:scale-105 active:scale-95"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Lightbulb className="w-6 h-6" />}
        
        {!isOpen && showNotification && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-[#121215] animate-bounce" />
        )}
      </button>
    </div>
  );
}
