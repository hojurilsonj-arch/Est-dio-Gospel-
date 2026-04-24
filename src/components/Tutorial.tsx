import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Wand2, Smartphone, Zap, ArrowRight, PlayCircle, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TutorialProps {
  onComplete: () => void;
}

export default function Tutorial({ onComplete }: TutorialProps) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Bem-vindo ao Estúdio IA Facilitadora ⭐",
      description: "O estúdio musical de bolso mais avançado e otimizado do mundo. Onde sua voz se torna qualquer instrumento.",
      icon: Music,
      color: "text-yellow-500",
      bgBase: "from-yellow-500/20 to-orange-600/20"
    },
    {
      title: "Beatbox vira Bateria! 🥁",
      description: "Grave ritmos com a boca e nossa IA converte magicamente em guitarras, pianos e baterias reais.",
      icon: PlayCircle,
      color: "text-blue-500",
      bgBase: "from-blue-500/20 to-cyan-600/20"
    },
    {
      title: "Ferramentas Offline Inéditas 🔋",
      description: "Separe vocais de qualquer música DE GRAÇA, offline, sem gastar sua bateria ou dados móveis.",
      icon: Layers,
      color: "text-green-500",
      bgBase: "from-green-500/20 to-emerald-600/20"
    },
    {
      title: "Cross-Platform Universal 📱💻",
      description: "Sincroniza do seu celular para o Windows, iPad ou TV. Lance suas músicas no Spotify com apenas 1 clique.",
      icon: Smartphone,
      color: "text-purple-500",
      bgBase: "from-purple-500/20 to-pink-600/20"
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none"></div>
      
      <div className="w-full max-w-2xl relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-[#121215] border border-white/10 rounded-[40px] p-10 md:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50 pointer-events-none blur-3xl", steps[step].bgBase)} />
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 shadow-inner">
                {(() => {
                  const Icon = steps[step].icon;
                  return <Icon className={cn("w-12 h-12", steps[step].color)} />;
                })()}
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                {steps[step].title}
              </h2>
              
              <p className="text-lg text-studio-muted leading-relaxed mb-12 max-w-md mx-auto">
                {steps[step].description}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6 w-full justify-center">
                <div className="flex gap-2 mb-4 sm:mb-0 sm:absolute sm:left-10">
                  {steps.map((_, i) => (
                    <div 
                      key={i} 
                      className={cn("h-2 rounded-full transition-all duration-500", i === step ? "w-8 bg-yellow-500" : "w-2 bg-white/20")}
                    />
                  ))}
                </div>

                <div className="ml-auto w-full sm:w-auto">
                  <button 
                    onClick={() => {
                      if (step < steps.length - 1) {
                        setStep(s => s + 1);
                      } else {
                        onComplete();
                      }
                    }}
                    className={cn(
                      "w-full sm:w-auto px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-xl",
                      step === steps.length - 1 
                        ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:opacity-90" 
                        : "bg-white text-black hover:bg-gray-200"
                    )}
                  >
                    {step === steps.length - 1 ? "Começar a Produzir!" : "Próximo"}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
