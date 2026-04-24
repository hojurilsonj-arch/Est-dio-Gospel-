import { useState, useEffect } from 'react';
import { Music, LayoutDashboard, Library as LibraryIcon, CreditCard, Radio, LogOut, UploadCloud, DollarSign, Image as ImageIcon, Wand2, Video, Palette, Scissors, Crown, Menu, Zap, Smartphone, MonitorSmartphone, Sun, Moon, Home, Cast } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Studio from './components/Studio';
import Library from './components/Library';
import Pricing from './components/Pricing';
import Auth from './components/Auth';
import Distribution from './components/Distribution';
import Royalties from './components/Royalties';
import CoverArt from './components/CoverArt';
import Daw from './components/Daw';
import Plugins from './components/Plugins';
import AITools from './components/AITools';
import VideoMaker from './components/VideoMaker';
import BrandKit from './components/BrandKit';
import AIFeedbackWidget from './components/AIFeedbackWidget';
import Tutorial from './components/Tutorial';
import AdBanner from './components/AdBanner';
import Onboarding from './components/Onboarding';
import ExtraTools from './components/ExtraTools';
import ProfileModal from './components/ProfileModal';
import Dashboard from './components/Dashboard';
import { AppState, Recording } from './types';
import { cn } from './lib/utils';

import VirtualInstruments from './components/VirtualInstruments';

export default function App() {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<AppState>('auth');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [isOnline, setIsOnline] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [hasSeenTutorial, setHasSeenTutorial] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('louvor_ai_recordings');
    if (saved) {
      try {
        setRecordings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse recordings", e);
      }
    }
    
    const savedUser = localStorage.getItem('louvor_ai_user');
    const tutorialDone = localStorage.getItem('vocalpro_tutorial_done');
    const savedTheme = localStorage.getItem('estudio_ai_theme');
    
    if (savedTheme === 'light') {
      setTheme('light');
    }

    if (tutorialDone === 'true') {
      setHasSeenTutorial(true);
    }
    
    if (savedUser) {
      setCurrentUser(savedUser);
      setCurrentTab('dashboard');
    }

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Save to local storage when changed
  useEffect(() => {
    localStorage.setItem('louvor_ai_recordings', JSON.stringify(recordings));
  }, [recordings]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('estudio_ai_theme', newTheme);
  };

  const handleSaveRecording = (rec: Recording) => {
    setRecordings(prev => [rec, ...prev]);
    setCurrentTab('library');
  };

  const handleDeleteRecording = (id: string) => {
    setRecordings(prev => prev.filter(r => r.id !== id));
  };

  const handleLogin = (name: string) => {
    setCurrentUser(name);
    localStorage.setItem('louvor_ai_user', name);
    setCurrentTab('onboarding');
  };

  const handleCompleteTutorial = () => {
    setShowTutorial(false);
    setHasSeenTutorial(true);
    localStorage.setItem('vocalpro_tutorial_done', 'true');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('louvor_ai_user');
    setCurrentTab('auth');
    setIsProfileOpen(false);
  };

  const handleSaveProfile = (name: string, photo: string) => {
    setCurrentUser(name);
    localStorage.setItem('louvor_ai_user', name);
    // You could also save the photo if preferred
    setIsProfileOpen(false);
  };

  const handleUpdateRecording = (updated: Recording) => {
    setRecordings(prev => prev.map(r => r.id === updated.id ? updated : r));
  };

  const navCategories = [
    {
      title: "PRODUÇÃO & ÁUDIO",
      items: [
        { id: 'dashboard', icon: Home, label: 'Página Inicial' },
        { id: 'onboarding', icon: Radio, label: 'Início & SETUP' },
        { id: 'daw', icon: LayoutDashboard, label: 'DAW (Offline)' },
        { id: 'instruments', icon: Music, label: 'Instrumentos VST' },
        { id: 'studio', icon: Radio, label: 'Conversor Vocal AI' },
        { id: 'tools', icon: Scissors, label: 'Master & Separação' },
        { id: 'plugins', icon: Music, label: 'Bancos Offline' },
      ]
    },
    {
      title: "VISUAL & MARCA",
      items: [
        { id: 'video', icon: Video, label: 'Videoclipes AI' },
        { id: 'logo', icon: Palette, label: 'Criador de Logos' },
        { id: 'coverart', icon: ImageIcon, label: 'Capas de Álbuns' },
      ]
    },
    {
      title: "CARREIRA GOSPEL",
      items: [
        { id: 'library', icon: LibraryIcon, label: 'Minha Biblioteca' },
        { id: 'distribution', icon: UploadCloud, label: 'Distribuição Pro' },
        { id: 'royalties', icon: DollarSign, label: 'Meus Lucros' },
        { id: 'collabs', icon: Music, label: 'Feats e Eventos' },
        { id: 'marketing', icon: Radio, label: 'Marketing' },
        { id: 'pricing', icon: Crown, label: 'Acesso VIP' },
      ]
    }
  ] as const;

  const getDynamicGlows = () => {
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;

    switch(currentTab) {
      case 'dashboard': return { c1: isNight ? 'bg-indigo-900/40' : 'bg-blue-500/20', c2: 'bg-purple-500/20' };
      case 'daw': return { c1: isNight ? 'bg-orange-800/20' : 'bg-green-500/10', c2: 'bg-emerald-600/10' };
      case 'instruments': return { c1: 'bg-indigo-500/10', c2: 'bg-purple-600/10' };
      case 'studio': return { c1: 'bg-yellow-500/10', c2: 'bg-orange-600/10' };
      case 'tools': return { c1: 'bg-purple-500/10', c2: 'bg-fuchsia-600/10' };
      case 'plugins': return { c1: 'bg-blue-500/10', c2: 'bg-cyan-600/10' };
      case 'video': return { c1: 'bg-rose-500/10', c2: 'bg-red-600/10' };
      case 'logo': return { c1: 'bg-violet-500/10', c2: 'bg-pink-600/10' };
      case 'coverart': return { c1: 'bg-amber-500/10', c2: 'bg-yellow-600/10' };
      case 'distribution': return { c1: 'bg-sky-500/10', c2: 'bg-blue-600/10' };
      case 'royalties': return { c1: 'bg-emerald-500/10', c2: 'bg-teal-600/10' };
      case 'library': return { c1: 'bg-indigo-500/10', c2: 'bg-blue-600/10' };
      case 'pricing': return { c1: 'bg-yellow-400/10', c2: 'bg-yellow-500/10' };
      default: return { c1: isNight ? 'bg-indigo-900/30' : 'bg-yellow-500/10', c2: 'bg-blue-600/10' };
    }
  };

  const glows = getDynamicGlows();

  if (!currentUser || currentTab === 'auth') {
    return (
      <div data-theme={theme} className="h-screen w-screen bg-studio-bg text-studio-text flex flex-col relative overflow-hidden app-container">
        <div className="glow-bg absolute w-[600px] h-[600px] top-[-100px] right-[-100px] pointer-events-none rounded-full" />
        <div className="glow-bg-2 absolute w-[400px] h-[400px] bottom-[-50px] left-[-50px] pointer-events-none rounded-full" />
        <div className="z-10 flex-1 relative">
          <Auth onLogin={handleLogin} />
        </div>
      </div>
    );
  }

  if (currentTab === 'onboarding') {
    return (
      <div data-theme={theme} className="h-screen w-screen bg-studio-bg text-studio-text app-container">
        <Onboarding onComplete={() => {
          if (!hasSeenTutorial) {
             setShowTutorial(true);
          }
          setCurrentTab('dashboard');
        }} />
      </div>
    );
  }

  return (
    <div data-theme={theme} className="h-screen w-screen bg-[#07070A] text-studio-text flex flex-col relative overflow-hidden app-container">
      {/* Immersive Stunning Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className={cn("absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full blur-[150px] mix-blend-screen animate-pulse transition-colors duration-1000", glows.c1)} style={{ animationDuration: '8s' }} />
        <div className={cn("absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] rounded-full blur-[130px] mix-blend-screen animate-pulse transition-colors duration-1000", glows.c2)} style={{ animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* Main Container 3-Column Grid */}
      <div className="flex-1 flex overflow-hidden z-10 w-full relative">

        
        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm z-30 lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside className={cn(
          "w-[280px] bg-[#161619] py-6 flex flex-col border-r border-studio-border absolute lg:relative h-full z-40 overflow-y-auto custom-scrollbar shadow-2xl transition-transform duration-300 lg:translate-x-0",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="px-6 mb-8 text-2xl font-bold tracking-tight flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.3)] text-black">
                  <Music className="w-5 h-5" />
              </div>
              Estúdio IA <br className="hidden lg:block"/><span className="text-yellow-500 font-light italic text-xl">Facilitadora</span>
            </div>
            <button className="lg:hidden text-studio-muted" onClick={() => setMobileMenuOpen(false)}>✕</button>
          </div>
          
          <nav className="flex flex-col gap-6 px-4">
            {navCategories.map((category) => (
              <div key={category.title}>
                <h4 className="text-[10px] font-mono uppercase tracking-[2px] text-studio-muted/60 mb-2 px-2">{category.title}</h4>
                <div className="flex flex-col gap-1">
                  {category.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentTab(item.id as AppState);
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        "flex items-center gap-3 text-sm transition-all text-left px-3 py-2.5 rounded-xl group relative overflow-hidden",
                        currentTab === item.id 
                          ? "text-white font-semibold bg-studio-accent/10 border border-studio-accent/20" 
                          : "text-studio-muted hover:text-white hover:bg-white/5 border border-transparent"
                      )}
                    >
                      {currentTab === item.id && (
                        <motion.div 
                          layoutId="sidebarActiveBg" 
                          className="absolute inset-0 bg-studio-accent/5" 
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={cn(currentTab === item.id ? "text-studio-accent" : "text-studio-muted group-hover:text-studio-accent/70")}
                      >
                        <item.icon className="w-4 h-4 shrink-0 relative z-10" />
                      </motion.div>
                      <span className="relative z-10 text-[13px]">{item.label}</span>
                      
                      {item.id === 'daw' && <div className="ml-auto w-2 h-2 rounded-full bg-green-500 animate-pulse relative z-10" title="Suporte Offline Otimizado" />}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-8 px-4 space-y-6">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <h3 className="text-[10px] uppercase tracking-[1.5px] text-studio-muted mb-3">Produções Recentes</h3>
              <div className="space-y-2">
                {recordings.slice(0, 2).map((rec) => (
                  <div key={rec.id} className="p-3 bg-studio-bg rounded-xl border border-white/5 flex items-center gap-3 hover:border-studio-accent/30 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-studio-accent/10 flex items-center justify-center flex-shrink-0">
                      <Music className="w-3 h-3 text-studio-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs truncate font-medium text-white">{rec.prompt}</div>
                      <div className="text-[10px] text-studio-muted mt-0.5">Vocal AI • {new Date(rec.timestamp).toLocaleDateString()}</div>
                    </div>
                  </div>
                ))}
                {recordings.length === 0 && (
                  <div className="text-xs text-studio-muted text-center py-2">Nenhuma produção ainda.</div>
                )}
              </div>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 relative overflow-hidden group cursor-pointer hover:bg-white/10 transition-colors">
              <div className="absolute top-0 right-0 bg-yellow-500 text-black text-[8px] font-bold px-2 py-0.5 rounded-bl-lg uppercase tracking-widest z-10">Música Destaque</div>
              <div className="w-full h-24 rounded-xl overflow-hidden mb-3 relative">
                <img src="https://images.unsplash.com/photo-1516280440503-a50f8e7490b4?q=80&w=300&auto=format&fit=crop" alt="Artist" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-2 left-2 text-white">
                  <p className="text-[10px] font-bold uppercase">Novo Álbum</p>
                  <p className="text-sm font-light">Banda Renascer</p>
                </div>
              </div>
              <button className="w-full py-2 bg-yellow-500/20 rounded-lg text-xs font-bold text-yellow-500 hover:bg-yellow-500 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Music className="w-3 h-3" /> Ouvir Agora
              </button>
            </div>
            
            <button onClick={handleLogout} className="flex items-center gap-3 text-sm text-studio-muted hover:text-red-400 transition-colors pt-4 border-t border-studio-border w-full group">
              <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Sair da Conta
            </button>
          </div>
        </aside>

        {/* Main Stage */}
        <main className="flex-1 overflow-auto bg-[#0A0A0C] flex flex-col relative z-20 overflow-x-hidden w-full">
          {/* Floating Distractions (Animations) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
             <motion.div 
               animate={{ y: [0, -30, 0], x: [0, 10, 0], opacity: [0.1, 0.4, 0.1] }} 
               transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
               className="absolute top-[20%] right-[10%] text-yellow-500/20"
             >
               <Music className="w-32 h-32" />
             </motion.div>
             <motion.div 
               animate={{ y: [0, 40, 0], x: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }} 
               transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 2 }}
               className="absolute bottom-[30%] left-[15%] text-blue-500/20"
             >
               <Zap className="w-24 h-24" />
             </motion.div>
          </div>
          
          <header className="h-16 border-b border-studio-border flex justify-between px-4 md:px-10 sticky top-0 z-40 bg-[#0A0A0C]/80 backdrop-blur-md items-center shrink-0">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-white">
                <Menu className="w-6 h-6" />
              </button>
              
              <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-studio-muted overflow-x-auto no-scrollbar whitespace-nowrap">
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 shrink-0">
                  <span className={cn("w-2 h-2 rounded-full", isOnline ? "bg-green-500 animate-pulse" : "bg-yellow-500")} /> 
                  <span className="hidden sm:inline">{isOnline ? "V-ENGINE ONLINE" : "MODO OFFLINE"}</span>
                </div>
                
                <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 shrink-0" title="Aplicativo Otimizado para não consumir bateria e evitar aquecimento">
                  <span className="w-2 h-2 rounded-full bg-blue-500" /> 
                  <span className="hidden md:inline">Eco Mode: Bateria e CPU Otimizados</span>
                  <span className="md:hidden">Eco Mode</span>
                </div>
                
                <div className="items-center gap-2 px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20 shrink-0 hidden lg:flex" title="Versão compatível com PC Windows atualizado, Mac, Android e iOS simultaneamente">
                  <MonitorSmartphone className="w-3 h-3" /> 
                  <span>Cross-Platform Ready</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => alert("Pesquisando Smart TVs na rede Wi-Fi...")}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-full text-xs font-medium text-studio-muted hover:text-white transition-colors"
                title="Espelhar para TV"
              >
                <Cast className="w-4 h-4" /> Espelhar
              </button>
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/5 text-studio-muted transition-colors mr-2">
                {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-blue-500" />}
              </button>
              <div className="text-right hidden sm:block cursor-pointer" onClick={() => setIsProfileOpen(true)}>
                <p className="text-xs font-medium text-white">{currentUser}</p>
                <p className="text-[10px] font-mono text-yellow-500 uppercase tracking-tighter">Conta Sincronizada</p>
              </div>
              <div 
                className="w-10 h-10 rounded-full bg-studio-border border-2 border-yellow-500/40 overflow-hidden hover:scale-105 transition-transform cursor-pointer shadow-[0_0_15px_rgba(234,179,8,0.3)] shrink-0"
                onClick={() => setIsProfileOpen(true)}
              >
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser}`} alt="User Avatar" />
              </div>
            </div>
          </header>

          <div className="p-8 flex-1 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex-1 h-full"
              >
                {currentTab === 'dashboard' && <Dashboard onNavigate={setCurrentTab} currentUser={currentUser} />}
                {currentTab === 'instruments' && <VirtualInstruments />}
                {currentTab === 'studio' && <Studio onSave={handleSaveRecording} />}
                {currentTab === 'tools' && <AITools />}
                {currentTab === 'daw' && <Daw recordings={recordings} />}
                {currentTab === 'plugins' && <Plugins isOnline={isOnline} />}
                {currentTab === 'library' && <Library recordings={recordings} onDelete={handleDeleteRecording} onUpload={handleSaveRecording} />}
                {currentTab === 'pricing' && <Pricing />}
                {currentTab === 'distribution' && <Distribution recordings={recordings} />}
                {currentTab === 'royalties' && <Royalties />}
                {currentTab === 'coverart' && <CoverArt recordings={recordings} onUpdateRecording={handleUpdateRecording} />}
                {currentTab === 'video' && <VideoMaker />}
                {currentTab === 'logo' && <BrandKit />}
                {currentTab === 'collabs' && <ExtraTools tool="collabs" />}
                {currentTab === 'marketing' && <ExtraTools tool="marketing" />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Monetization Bar & Lower Third Ad Banner (Simulated) */}
      <div className="flex flex-col z-50 bg-[#0A0A0C] w-full shrink-0">
        <AdBanner />
        
        {/* Barra de Upsell Premium */}
        <div className="monetization-bar h-[60px] monetization-gradient flex flex-col md:flex-row items-center justify-center gap-2 md:gap-12 font-semibold text-xs md:text-sm px-4 text-center">
          <span>Sincronização Ativa e Exportação Otimizada liberadas com VOCAL PRO PREMIUM</span>
          <div className="flex items-center gap-4">
            <span className="text-black hidden sm:inline">Apenas R$ 8,90/mês</span>
            <button 
              onClick={() => setCurrentTab('pricing')}
              className="bg-black text-white px-4 py-1.5 rounded-full text-[10px] sm:text-xs uppercase font-bold hover:scale-105 active:scale-95 transition-all shadow-lg border border-white/20 whitespace-nowrap shrink-0"
            >
              ASSINAR PREMIUM
            </button>
          </div>
        </div>
      </div>
      
      {showTutorial && <Tutorial onComplete={handleCompleteTutorial} />}

      {/* Widget Inteligente (Flutuante) */}
      <AIFeedbackWidget currentTab={currentTab} />

      <ProfileModal 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        currentUser={currentUser}
        onLogout={handleLogout}
        onSaveProfile={handleSaveProfile}
      />
    </div>
  );
}

