import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Users, ArrowRight, Music, Phone, PlayCircle, Rss, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuthProps {
  onLogin: (name: string) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [accountType, setAccountType] = useState<'solo' | 'band'>('solo');
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      onLogin(contact.split('@')[0] || 'Usuário');
    } else {
      onLogin(name || (accountType === 'band' ? 'Nova Banda' : 'Novo Artista'));
    }
  };

  const socialBtns = [
    { name: 'Google', bg: 'bg-white text-black hover:bg-gray-200', icon: 'G' },
    { name: 'Spotify', bg: 'bg-[#1DB954] text-white hover:bg-[#1ed760]', icon: 'S' },
    { name: 'Instagram', bg: 'bg-gradient-to-tr from-[#f09433] to-[#bc1888] text-white hover:opacity-90', icon: 'IG' },
    { name: 'YouTube', bg: 'bg-[#FF0000] text-white hover:bg-[#ff3333]', icon: 'YT' },
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-[#0A0A0C] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-yellow-500/10 mix-blend-screen blur-[150px] rounded-full animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-blue-600/10 mix-blend-screen blur-[130px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Side - Brand / Info */}
        <div className="hidden lg:flex flex-col justify-center space-y-8 pr-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.3)]">
              <Music className="w-6 h-6 text-black" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Estúdio IA <span className="text-yellow-500 font-light italic">Facilitadora</span></h1>
          </div>
          
          <h2 className="text-5xl font-light text-white leading-tight">
            Produza instrumentais reais com a <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">sua voz.</span>
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <PlayCircle className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <h3 className="text-white font-medium text-lg">Voice-to-Instrument IA</h3>
                <p className="text-studio-muted text-sm leading-relaxed">Cante o ritmo, e a IA transforma em Bateria, Piano, Sax ou Guitarra Solo. Respirações são preenchidas com arranjos complexos automaticamente.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <Share2 className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-medium text-lg">Distribuição Super Sincronizada</h3>
                <p className="text-studio-muted text-sm leading-relaxed">Conecte suas contas (Instagram, YouTube, Spotify) no cadastro. Quando lançar a música, ela posta diretamente nas suas redes, de uma só vez.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full bg-[#121215]/80 backdrop-blur-xl p-10 rounded-[40px] border border-white/10 relative overflow-hidden shadow-2xl"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-light tracking-tight text-white mb-2">
              {isLogin ? 'Bem-vindo de volta' : 'Comece sua jornada'}
            </h2>
            <p className="text-sm text-studio-muted">
              {isLogin ? 'Acesse seu estúdio e gerencie seus royalties' : 'Crie sua conta para sincronizar lançamentos'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {!isLogin && (
              <div className="bg-white/5 p-1 rounded-2xl flex border border-white/5 relative z-10">
                <button
                  type="button"
                  onClick={() => setAccountType('solo')}
                  className={cn("flex-1 py-2.5 text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-all", accountType === 'solo' ? "bg-[#25252A] text-white shadow-md border border-white/10" : "text-studio-muted hover:text-white")}
                >
                  <User className="w-4 h-4" /> Artista Solo
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType('band')}
                  className={cn("flex-1 py-2.5 text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-all", accountType === 'band' ? "bg-[#25252A] text-white shadow-md border border-white/10" : "text-studio-muted hover:text-white")}
                >
                  <Users className="w-4 h-4" /> Banda / Grupo
                </button>
              </div>
            )}

            {!isLogin && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <label className="text-[10px] uppercase tracking-widest text-studio-muted mb-2 block px-1">
                  {accountType === 'solo' ? 'Nome Artístico' : 'Nome da Banda / Grupo'}
                </label>
                <div className="relative">
                  {accountType === 'solo' ? <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-studio-muted" /> : <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-studio-muted" />}
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder-studio-muted focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all font-medium"
                    placeholder={accountType === 'solo' ? "Seu nome musical" : "Nome do ministério"}
                  />
                </div>
              </motion.div>
            )}

            <div>
              <div className="flex items-center justify-between mb-2 px-1">
                <label className="text-[10px] uppercase tracking-widest text-studio-muted">Contato</label>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setLoginMethod('email')} className={cn("text-xs font-medium px-2 py-0.5 rounded-md transition-colors", loginMethod === 'email' ? "bg-white/10 text-white" : "text-studio-muted hover:text-white")}>Email</button>
                  <button type="button" onClick={() => setLoginMethod('phone')} className={cn("text-xs font-medium px-2 py-0.5 rounded-md transition-colors", loginMethod === 'phone' ? "bg-white/10 text-white" : "text-studio-muted hover:text-white")}>Celular</button>
                </div>
              </div>
              <div className="relative">
                {loginMethod === 'email' ? <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-studio-muted" /> : <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-studio-muted" />}
                <input 
                  type={loginMethod === 'email' ? 'email' : 'tel'} 
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder-studio-muted focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all font-medium"
                  placeholder={loginMethod === 'email' ? "seu@email.com" : "+55 11 99999-9999"}
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-studio-muted mb-2 block px-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-studio-muted" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder-studio-muted focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {!isLogin && (
              <div className="flex items-start gap-3 mt-4 bg-white/5 p-4 rounded-xl border border-white/5">
                <input 
                  type="checkbox" 
                  id="tos" 
                  required
                  className="mt-1 w-4 h-4 rounded border-white/20 bg-[#0A0A0C] text-yellow-500 focus:ring-yellow-500 focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer" 
                />
                <label htmlFor="tos" className="text-xs text-studio-muted leading-relaxed cursor-pointer">
                  Eu concordo com os <a href="#" className="text-yellow-500 hover:underline">Termos e Condições de Uso</a>, a{' '}
                  <a href="#" className="text-yellow-500 hover:underline">Política de Privacidade</a> e autorizo o envio de novidades do VocalPro.
                </label>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black rounded-2xl py-4 font-bold mt-2 hover:opacity-90 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-[0_0_30px_rgba(234,179,8,0.2)]"
            >
              {isLogin ? 'Entrar no Estúdio' : 'Criar Conta Grátis'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#121215] text-studio-muted text-xs uppercase tracking-widest">Sincronizar Lançamentos com</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-6">
            {socialBtns.map(btn => (
              <button 
                key={btn.name} 
                onClick={handleSubmit}
                className={cn("h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-transform active:scale-95 border border-white/5", btn.bg)}
                title={`Continuar com ${btn.name}`}
              >
                {btn.icon}
              </button>
            ))}
          </div>

          <div className="mt-8 text-center pt-6">
            <p className="text-sm text-studio-muted">
              {isLogin ? 'Novo por aqui?' : 'Já tem uma conta?'}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-white ml-2 hover:underline font-medium hover:text-yellow-500 transition-colors"
              >
                {isLogin ? 'Crie uma conta' : 'Faça login'}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

