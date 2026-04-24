import { Globe, Users, ShoppingBag, Music, Layout, Phone, Mail } from 'lucide-react';
import { AppState } from '@/types';

interface ExtraToolsProps {
  tool: 'collabs' | 'marketing';
}

export default function ExtraTools({ tool }: ExtraToolsProps) {
  if (tool === 'collabs') {
    return (
      <div className="max-w-5xl mx-auto py-8">
        <h2 className="text-2xl font-bold text-white mb-2">Feats & Networking <span className="text-sm font-medium bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded-full ml-2">Novo</span></h2>
        <p className="text-studio-muted text-sm mb-8">Conecte-se com outros artistas, produtores e engenheiros de áudio da plataforma.</p>
        
        <div className="bg-[#1A1A1F] border border-white/5 rounded-3xl p-16 flex flex-col items-center justify-center text-center">
           <Users className="w-16 h-16 text-yellow-500 mb-6" />
           <h3 className="text-xl font-bold text-white mb-3">Sua Rede de Contatos Está Vazia</h3>
           <p className="text-studio-muted text-sm max-w-md mx-auto mb-8">
             Termine de gravar a sua primeira música, acompanhe seus seguidores e comece a descobrir artistas da sua cidade que fazem estilos compatíveis com o seu.
           </p>
           <button className="bg-white text-black px-6 py-3 rounded-full font-bold">
             Descobrir Artistas
           </button>
        </div>
      </div>
    );
  }

  // default / marketing / shows etc.
  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold text-white mb-2">Gestão e Ferramentas Pro</h2>
      <p className="text-studio-muted text-sm mb-8">Gerencie sua carreira musical, desde mercadorias até o marketing da sua imagem pública.</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[#1A1A1F] border border-white/5 rounded-2xl p-6 group cursor-pointer hover:bg-white/5 transition-colors">
          <ShoppingBag className="w-8 h-8 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold text-white mb-2">Mercadorias (Merch)</h3>
          <p className="text-sm text-studio-muted">Crie designs de camisetas e bonés automaticamente usando IA. Nós fabricamos e enviamos para os seus fãs.</p>
        </div>

        <div className="bg-[#1A1A1F] border border-white/5 rounded-2xl p-6 group cursor-pointer hover:bg-white/5 transition-colors">
          <Globe className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold text-white mb-2">Social Media Manager</h3>
          <p className="text-sm text-studio-muted">Deixe a inteligência artificial agendar suas publicações no TikTok, Insta e Facebook em horários de pico.</p>
        </div>
      </div>
    </div>
  );
}
