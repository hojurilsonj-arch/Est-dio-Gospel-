import { motion } from 'motion/react';
import { Mic2, Music, Waves, Sparkles, CheckCircle2, Wand2, Type, Image as ImageIcon, Sliders } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Presets() {
  const tools = [
    {
      id: 'vocal-morph',
      name: 'Vocal Morphing (Presets)',
      description: 'Converta sua voz em instrumentos virtuais ou corais gospel completos. Múltiplos estilos disponíveis.',
      icon: Waves,
      tags: ['Piano', 'Coral', 'Sintetizador'],
      color: 'from-purple-500/20 to-purple-600/5',
      accent: 'text-purple-400',
      active: true,
    },
    {
      id: 'ai-mastering',
      name: 'Masterização IA',
      description: 'Equilize e limite suas faixas automaticamente para os padrões de volume da Apple Music e Spotify.',
      icon: Sliders,
      tags: ['LUFS', 'EQ Dinâmico', 'Limiter'],
      color: 'from-blue-500/20 to-blue-600/5',
      accent: 'text-blue-400',
      active: true,
    },
    {
      id: 'lyrics-gen',
      name: 'Compositor IA',
      description: 'Gere letras inspiradas em temas bíblicos, salmos ou palavras de encorajamento para suas melodias.',
      icon: Type,
      tags: ['Salmos', 'Adoração', 'Rimas'],
      color: 'from-green-500/20 to-green-600/5',
      accent: 'text-green-400',
      active: false,
    },
    {
      id: 'cover-art',
      name: 'Gerador de Capas',
      description: 'Crie artes incríveis e profissionais para seus singles e álbuns diretamente pelo aplicativo.',
      icon: ImageIcon,
      tags: ['DALL-E', 'Design', 'Singles'],
      color: 'from-rose-500/20 to-rose-600/5',
      accent: 'text-rose-400',
      active: false,
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h2 className="text-4xl font-light tracking-tight text-white mb-2">
          Ferramentas <span className="text-studio-accent italic font-medium">de IA</span>
        </h2>
        <p className="text-sm text-studio-muted">
          Nosso arsenal revolucionário para artistas gospel independentes. Tudo o que você precisa para criar, lapidar e embalar a sua arte.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "p-8 rounded-[32px] border transition-all cursor-pointer group relative overflow-hidden",
              "bg-studio-card border-studio-border hover:border-white/20"
            )}
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50 pointer-events-none", tool.color)} />
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 bg-white/5",
                  tool.accent
                )}>
                  <tool.icon className="w-7 h-7" />
                </div>
                {tool.active ? (
                  <div className="flex items-center gap-2 text-studio-accent text-xs font-semibold uppercase tracking-widest bg-studio-accent/10 px-3 py-1 rounded-full border border-studio-accent/20">
                    <Sparkles className="w-4 h-4" />
                    Ativo
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-studio-muted text-xs font-semibold uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
                    Em Breve
                  </div>
                )}
              </div>

              <h3 className="text-2xl font-medium text-white mb-3">{tool.name}</h3>
              <p className="text-sm text-studio-muted leading-relaxed mb-6">
                {tool.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {tool.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-studio-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 bg-studio-card border border-studio-border rounded-[32px] p-8 flex items-center justify-between relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-studio-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
          <h4 className="text-lg font-medium text-white mb-1">Precisa de um modelo específico?</h4>
          <p className="text-sm text-studio-muted">Treine a IA com suas próprias faixas de referência e extraia sua própria identidade sônica (Exclusivo Pro).</p>
        </div>
        <button className="relative z-10 bg-studio-accent text-white px-6 py-3 rounded-2xl text-sm font-semibold hover:opacity-90 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:scale-105 active:scale-95">
          <Wand2 className="w-5 h-5" />
          Clonar Minha Voz
        </button>
      </div>
    </div>
  );
}
