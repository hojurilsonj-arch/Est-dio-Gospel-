import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Edit3, Camera, Settings, HelpCircle, Save, LogOut, Smartphone, Activity, Link as LinkIcon, Instagram, Youtube, Facebook, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: string;
  onLogout: () => void;
  onSaveProfile: (name: string, photo: string) => void;
}

export default function ProfileModal({ isOpen, onClose, currentUser, onLogout, onSaveProfile }: ProfileModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'help'>('profile');
  const [name, setName] = useState(currentUser);
  const [dataSaver, setDataSaver] = useState(false);
  
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0C]/90 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-[#1A1A1F] border border-white/10 rounded-3xl shadow-2xl z-[101] overflow-hidden flex flex-col max-h-[85vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#121215]">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-yellow-500" /> Minha Conta
              </h2>
              <button 
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-studio-muted transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              <div className="w-48 border-r border-white/10 p-4 space-y-2 bg-[#121215]/50 shrink-0">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={cn("w-full px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-all text-left", activeTab === 'profile' ? "bg-white/10 text-white" : "text-studio-muted hover:text-white hover:bg-white/5")}
                >
                  <User className="w-4 h-4" /> Perfil
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={cn("w-full px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-all text-left", activeTab === 'settings' ? "bg-white/10 text-white" : "text-studio-muted hover:text-white hover:bg-white/5")}
                >
                  <Settings className="w-4 h-4" /> Configurações
                </button>
                <button
                  onClick={() => setActiveTab('help')}
                  className={cn("w-full px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-all text-left", activeTab === 'help' ? "bg-white/10 text-white" : "text-studio-muted hover:text-white hover:bg-white/5")}
                >
                  <HelpCircle className="w-4 h-4" /> Ajuda e Suporte
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <div className="flex justify-center">
                      <div className="relative group cursor-pointer">
                        <div className="w-24 h-24 rounded-full border-4 border-yellow-500/20 overflow-hidden bg-black/50">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser}`} alt="User Avatar" className="w-full h-full" />
                        </div>
                        <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Camera className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-center gap-6 pb-2 text-center">
                       <div>
                         <p className="text-xl font-bold text-white">0</p>
                         <p className="text-[10px] uppercase text-studio-muted tracking-widest">Seguidores</p>
                       </div>
                       <div>
                         <p className="text-xl font-bold text-white">0</p>
                         <p className="text-[10px] uppercase text-studio-muted tracking-widest">Seguindo</p>
                       </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-studio-muted mb-1 block uppercase tracking-wider font-bold">Nome de Artista</label>
                        <input 
                          type="text" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-studio-muted mb-1 block uppercase tracking-wider font-bold">Biografia</label>
                        <textarea 
                          placeholder="Adicione uma biografia curta..."
                          className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500 resize-none h-24"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5">
                      <button onClick={() => onSaveProfile(name, '')} className="w-full py-3 bg-yellow-500 text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                        <Save className="w-4 h-4" /> Salvar Alterações
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-white mb-2">Preferências do App</h3>
                    
                    <div className="bg-[#0A0A0C] border border-white/5 rounded-2xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                          <Activity className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">Economia de Dados</p>
                          <p className="text-xs text-studio-muted">Reduz o tamanho dos arquivos enviados e baixar versões otimizadas.</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setDataSaver(!dataSaver)}
                        className={cn("w-12 h-6 rounded-full transition-colors relative", dataSaver ? "bg-blue-500" : "bg-white/10")}
                      >
                        <div className={cn("w-4 h-4 rounded-full bg-white absolute top-1 transition-all", dataSaver ? "left-7" : "left-1")} />
                      </button>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/10">
                      <button onClick={onLogout} className="px-4 py-3 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center gap-2 text-sm font-bold hover:bg-red-500/20 transition-colors w-full">
                        <LogOut className="w-4 h-4" /> Terminar Sessão
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'help' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-white">Fale Connosco</h3>
                    <p className="text-sm text-studio-muted mb-4">Acompanhe nossas redes sociais oficiais ou entre em contato diretamente se precisar de suporte.</p>
                    
                    <div className="grid grid-cols-1 gap-3">
                      <a href="#" className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1877F2]/20 text-[#1877F2]">
                          <Facebook className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white">Hö Jürílson Chipa</p>
                          <p className="text-xs text-studio-muted">Página Oficial</p>
                        </div>
                      </a>
                      
                      <a href="#" className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1877F2]/20 text-[#1877F2]">
                          <Facebook className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white">DUETO RÚBEN</p>
                          <p className="text-xs text-studio-muted">Grupo Oficial</p>
                        </div>
                      </a>

                      <a href="#" className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#E4405F]/20 text-[#E4405F]">
                          <Instagram className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white">@duetoruben.oficial</p>
                        </div>
                      </a>

                      <a href="#" className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FF0000]/20 text-[#FF0000]">
                          <Youtube className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white">Dueto Rúben - Canal Oficial</p>
                        </div>
                      </a>

                      <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                        <div className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-[#0A0A0C]">
                          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500/20 text-green-500">
                            <Phone className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-white">WhatsApp</p>
                            <p className="text-xs font-mono text-studio-muted">+244 942812062</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-[#0A0A0C]">
                          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-500/20 text-red-500">
                            <Mail className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-white">E-mail</p>
                            <p className="text-xs font-mono text-studio-muted">hojurilsonj@gmail.com</p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
