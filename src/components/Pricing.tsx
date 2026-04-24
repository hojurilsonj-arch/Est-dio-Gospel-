import { Check, Zap, Crown, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export default function Pricing() {
  const plans = [
    {
      name: 'Free (Com Anúncios)',
      price: 'R$ 0',
      description: 'Crie, importe e distribua ganhando royalties.',
      features: ['Anúncios no aplicativo', 'Upload do celular', 'Distribuição de 1 faixa/mês', 'Geração de imagem básica'],
      icon: Zap,
      cta: 'Plano Atual',
      popular: false
    },
    {
      name: 'Premium',
      price: 'R$ 4,90',
      description: 'Sem anúncios, IA turbo e capas HQ.',
      features: ['Zero anúncios', 'Geração Turbo (Sem Fila)', 'Distribuição Ilimitada', 'Gerador de Capas Profissional', 'Upload ilimitado'],
      icon: Crown,
      cta: 'Assinar Premium',
      popular: true
    },
    {
      name: 'Produtor',
      price: 'R$ 14,90',
      description: 'Lucro máximo e ferramentas de IA.',
      features: ['Tudo do Premium', 'Retenção de 100% dos Royalties', 'Clonagem de Voz Avançada', 'Masterização para Spotify', 'Suporte VIP'],
      icon: ShieldCheck,
      cta: 'Assinar Produtor',
      popular: false
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 space-y-16">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h2 className="text-5xl font-light tracking-tight text-studio-text">Eleve seu <span className="text-studio-accent italic">Som Sagrado</span></h2>
        <p className="text-studio-muted text-lg">Desbloqueie o poder ilimitado da IA para seus ensaios e gravações gospel.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 pb-20">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "relative p-10 rounded-[40px] bg-studio-card border transition-all flex flex-col group",
              plan.popular ? "border-studio-accent shadow-[0_0_80px_rgba(124,58,237,0.15)] ring-1 ring-studio-accent/20" : "border-studio-border"
            )}
          >
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-studio-accent text-white px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[2px] shadow-lg">
                Recomendado
              </div>
            )}

            <div className="space-y-8 flex-1">
              <div className="flex items-center justify-between">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                  plan.popular ? "bg-studio-accent text-white shadow-[0_0_30px_rgba(124,58,237,0.4)]" : "bg-white/5 text-studio-muted border border-white/5"
                )}>
                  <plan.icon className="w-7 h-7" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-light">{plan.price}</div>
                  <div className="text-[10px] font-mono text-studio-muted uppercase tracking-widest">por mês</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-medium tracking-tight">{plan.name}</h3>
                <p className="text-sm text-studio-muted leading-relaxed">{plan.description}</p>
              </div>

              <div className="h-[1px] w-full bg-gradient-to-right from-transparent via-studio-border to-transparent" />

              <ul className="space-y-5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-4 text-sm text-studio-text/80">
                    <Check className={cn("w-5 h-5 shrink-0 pt-0.5", plan.popular ? "text-studio-accent" : "text-studio-muted")} />
                    <span className="leading-tight">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className={cn(
              "w-full h-14 rounded-2xl mt-12 font-bold uppercase tracking-widest text-[12px] transition-all active:scale-95 shadow-xl",
              plan.popular ? "bg-studio-accent text-white hover:opacity-90" : "bg-white/10 text-white hover:bg-white/15"
            )}>
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
