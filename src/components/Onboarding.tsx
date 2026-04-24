import { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Mic, Star, Activity, Plus, TrendingUp, Settings2, Play, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppState } from '@/types';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [genre, setGenre] = useState('');
  const [goal, setGoal] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const GENRES = [
    { id: 'gospel', name: 'Gospel/Cristã', icon: Star },
    { id: 'kizomba', name: 'Kizomba', icon: Activity },
    { id: 'rap', name: 'Rap/Trap/Drill', icon: Flame },
    { id: 'pop', name: 'Pop/R&B', icon: Music },
    { id: 'afrobeat', name: 'Afrobeat', icon: Activity },
    { id: 'sertanejo', name: 'Sertanejo', icon: Star },
    { id: 'funk', name: 'Funk/Reggaeton', icon: Flame },
    { id: 'rock', name: 'Rock/Indie', icon: Music },
  ];

  const GOALS = [
    { title: 'Quero Viver de Música', desc: 'Ganhar dinheiro e construir uma carreira profissional', icon: TrendingUp },
    { title: 'Quero Ficar Famoso(a)', desc: 'Expandir minha fã base e alcançar milhares de streams', icon: Star },
    { title: 'Hobby & Paixão', desc: 'Gravar sem compromisso para amigos e família', icon: Mic },
  ];

  const finishOnboarding = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onComplete();
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] flex flex-col items-center justify-center p-6 text-white overflow-hidden relative">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-studio-accent rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-yellow-500 rounded-full blur-[120px] opacity-10" />
      </div>

      <div className="w-full max-w-xl z-10">
        {isProcessing ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center text-center space-y-6">
            <div className="w-24 h-24 relative">
              <div className="absolute inset-0 rounded-full border-4 border-studio-accent/20 border-t-studio-accent animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Settings2 className="w-8 h-8 text-white animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-bold">Configurando seu estúdio...</h2>
            <div className="text-studio-muted text-sm space-y-2">
              <p className="animate-pulse">Personalizando ferramentas baseadas em "{goal}"...</p>
              <p className="animate-pulse delay-75">Otimizando predefinições vocais para "{genre}"...</p>
              <p className="animate-pulse delay-150">Ajustando a inteligência artificial para voz natural...</p>
            </div>
          </motion.div>
        ) : step === 1 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3 relative shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <Music className="w-8 h-8 text-yellow-500" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">O que você toca?</h1>
              <p className="text-studio-muted">Isso nos ajuda a configurar os equalizadores ideais para o seu ritmo.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {GENRES.map(g => (
                <button
                  key={g.id}
                  onClick={() => setGenre(g.name)}
                  className={cn(
                    "p-6 rounded-2xl border transition-all text-center space-y-3",
                    genre === g.name 
                      ? "bg-studio-accent border-studio-accent text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] scale-105" 
                      : "bg-[#1A1A1F] border-white/5 text-studio-muted hover:border-white/20 hover:text-white"
                  )}
                >
                  <g.icon className={cn("w-8 h-8 mx-auto", genre === g.name ? "text-white" : "text-studio-accent")} />
                  <div className="font-bold">{g.name}</div>
                </button>
              ))}
            </div>
            
            <button
              disabled={!genre}
              onClick={() => setStep(2)}
              className="w-full bg-white text-black py-4 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/90 transition-all"
            >
              Continuar
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-bold tracking-tight">Qual seu maior objetivo?</h1>
              <p className="text-studio-muted">Nós destravaremos as ferramentas certas pra você chegar lá.</p>
            </div>
            
            <div className="space-y-4">
              {GOALS.map(g => (
                <button
                  key={g.title}
                  onClick={() => setGoal(g.title)}
                  className={cn(
                    "w-full p-5 rounded-2xl border transition-all flex items-center gap-4 text-left",
                    goal === g.title 
                      ? "bg-yellow-500/10 border-yellow-500 text-white shadow-[0_0_20px_rgba(234,179,8,0.1)]" 
                      : "bg-[#1A1A1F] border-white/5 text-studio-muted hover:border-white/20 hover:text-white"
                  )}
                >
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center shrink-0", goal === g.title ? "bg-yellow-500/20" : "bg-white/5")}>
                    <g.icon className={cn("w-5 h-5", goal === g.title ? "text-yellow-500" : "text-white/50")} />
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">{g.title}</div>
                    <div className="text-xs opacity-80">{g.desc}</div>
                  </div>
                </button>
              ))}
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-4 rounded-xl font-bold text-white bg-white/5 hover:bg-white/10 transition-all"
              >
                Voltar
              </button>
              <button
                disabled={!goal}
                onClick={finishOnboarding}
                className="flex-1 bg-white text-black py-4 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/90 transition-all"
              >
                Entrar no Estúdio
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
