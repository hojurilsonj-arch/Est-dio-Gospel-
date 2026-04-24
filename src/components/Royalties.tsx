import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DollarSign, TrendingUp, Music, ArrowUpRight, ArrowDownRight, Wallet, Gift, Globe, CheckCircle, X, ArrowDown, ArrowUp, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

type TransactionType = 'deposit' | 'withdrawal' | 'bonus';

interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  title: string;
  status: 'completed' | 'pending';
}

export default function Royalties() {
  const [balance, setBalance] = useState(142.50);
  const [bonusClaimed, setBonusClaimed] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawMethod, setWithdrawMethod] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);
  
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', type: 'deposit', amount: 142.50, date: new Date().toISOString(), title: 'Royalties Spotify Mensal', status: 'completed' }
  ]);

  // Daily bonus
  const handleClaimBonus = () => {
    if (!bonusClaimed) {
      setBalance(b => b + 25.00); // Daily bonus of R$ 25.00 or generic currency
      setBonusClaimed(true);
      
      setTransactions(prev => [{
        id: Math.random().toString(36).substring(7),
        type: 'bonus',
        amount: 25.00,
        date: new Date().toISOString(),
        title: 'Bônus Diário Resgatado',
        status: 'completed'
      }, ...prev]);
    }
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawSuccess(true);
    
    // Pegar valor inserido do dom
    const el = document.getElementById('withdrawAmount') as HTMLInputElement;
    const withdrawAmount = el ? parseFloat(el.value) : balance;
    
    setTimeout(() => {
      setBalance(prev => prev - withdrawAmount);
      
      setTransactions(prev => [{
        id: Math.random().toString(36).substring(7),
        type: 'withdrawal',
        amount: withdrawAmount,
        date: new Date().toISOString(),
        title: `Saque - ${withdrawMethod.toUpperCase()}`,
        status: 'completed'
      }, ...prev]);
      
      setWithdrawSuccess(false);
      setShowWithdraw(false);
    }, 3000);
  };


  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8 px-4 md:px-0">
      
      {/* Spotlight Ad Banner in Royalties */}
      <div className="w-full bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/30 rounded-2xl p-4 flex items-center justify-between hover:bg-purple-900/50 cursor-pointer transition-colors shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-yellow-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest z-10">Destaque Patrocinado</div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
             <img src="https://images.unsplash.com/photo-1501386761508-aedfaf00438f?q=80&w=150&auto=format&fit=crop" alt="Artist Spotlight" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Novo Álbum Lançado: Caminhos da Fé</h4>
            <p className="text-xs text-purple-200/80">Ouça agora os maiores sucessos da cantora Aline Silva.</p>
          </div>
        </div>
        <button className="hidden sm:flex bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-bold items-center gap-2 border border-white/20">
          <Music className="w-3 h-3" /> Escutar
        </button>
      </div>

      {/* Withdraw Modal */}
      <AnimatePresence>
        {showWithdraw && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => !withdrawSuccess && setShowWithdraw(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#121215] border border-white/10 p-6 md:p-8 rounded-[40px] w-full max-w-md relative z-10 shadow-2xl"
            >
              {withdrawSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Saque Efetuado!</h3>
                  <p className="text-studio-muted">O valor de R$ {balance.toFixed(2).replace('.', ',')} está a caminho da sua conta selecionada.</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Globe className="w-5 h-5 text-yellow-500" /> Saque Global
                    </h3>
                    <button onClick={() => setShowWithdraw(false)} className="text-white/50 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-sm text-studio-muted mb-6">Selecione uma conta global para retirar. Funciona em todo o mundo para todos os tipos de crédito. Sem limites de saque.</p>

                  <form onSubmit={handleWithdraw} className="space-y-4">
                    <div>
                      <label className="text-[11px] font-bold text-studio-muted uppercase tracking-widest block mb-2 px-1">Método de Retirada</label>
                      <select 
                        required
                        value={withdrawMethod}
                        onChange={e => setWithdrawMethod(e.target.value)}
                        className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500 appearance-none"
                      >
                        <option value="" disabled>Escolha um método mundial...</option>
                        <option value="referencia">Pagamento por Referência e Entidade</option>
                        <option value="multicaixa">Multicaixa Express (Angola)</option>
                        <option value="unitelmoney">UnitelMoney (Angola)</option>
                        <option value="akipaga">Aki Paga</option>
                        <option value="pix">Pix (Brasil)</option>
                        <option value="paypal">PayPal (Mundial)</option>
                        <option value="iban">Transferência Bancária (IBAN Internacional)</option>
                        <option value="phone">Número de Telefone (Mobile Money)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-studio-muted uppercase tracking-widest block mb-2 px-1">Dados da Conta / Chave / Referência</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Insira seu e-mail, chave, IBAN ou Entidade..." 
                        className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500"
                      />
                    </div>
                    
                    <div>
                      <label className="text-[11px] font-bold text-studio-muted uppercase tracking-widest block mb-2 px-1">Valor do Saque (R$)</label>
                      <input 
                        type="number" 
                        required
                        min="0.01"
                        step="0.01"
                        defaultValue={balance.toFixed(2)}
                        max={balance}
                        id="withdrawAmount"
                        placeholder="0.00" 
                        className="w-full bg-[#0A0A0C] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-500 font-mono"
                      />
                    </div>

                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4 text-sm mb-4">
                      <span className="text-yellow-500 font-bold block mb-1">Saldo Disponível: R$ {balance.toFixed(2).replace('.', ',')}</span>
                      <span className="text-yellow-500/70 text-xs">Sem taxas adicionais. Sem limites mínimos. Paga na hora.</span>
                    </div>

                    <button 
                      type="submit"
                      disabled={balance <= 0}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      Solicitar Retirada
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div className="text-center md:text-left">
          <h2 className="text-4xl font-light tracking-tight text-white mb-2">
            Meus <span className="text-yellow-500 italic font-medium">Lucros</span>
          </h2>
          <p className="text-sm text-studio-muted">Acompanhe seus rendimentos pelas plataformas digitais pelo mundo todo.</p>
        </div>
        
        <button 
          onClick={() => balance > 0 && setShowWithdraw(true)}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-xl",
            balance > 0 ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white" : "bg-white/10 text-white/50 cursor-not-allowed"
          )}
        >
          <Wallet className="w-4 h-4" />
          Sacar Royalties
        </button>
      </div>

      {/* Daily Bonus Section */}
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-[32px] p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(59,130,246,0.1)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg stretch-0">
            <Gift className="w-8 h-8 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Bônus Diário em Dinheiro!</h3>
            <p className="text-sm text-blue-200/80">Entre todos os dias no aplicativo Estúdio IA Facilitadora e ganhe dinheiro extra para sacar.</p>
          </div>
        </div>
        
        <button 
          onClick={handleClaimBonus}
          disabled={bonusClaimed}
          className={cn(
            "relative z-10 px-8 py-4 rounded-xl font-bold transition-all w-full md:w-auto shrink-0",
            bonusClaimed 
              ? "bg-white/10 text-white/50 cursor-not-allowed border border-white/5" 
              : "bg-yellow-500 text-black hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.4)]"
          )}
        >
          {bonusClaimed ? "Bônus Já Resgatado Hoje" : "Resgatar R$ 25,00"}
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[#1A1A1F] border border-white/5 p-8 rounded-[40px] relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full" />
          <p className="text-[10px] text-studio-muted font-mono uppercase tracking-widest mb-4">Saldo Disponível (Livre Retirada)</p>
          <h3 className="text-4xl font-light text-white mb-2">R$ {balance.toFixed(2).replace('.', ',')}</h3>
          <div className="flex items-center gap-1 text-green-400 text-sm">
            <ArrowUpRight className="w-4 h-4" />
            <span>+12.5% este mês</span>
          </div>
        </div>

        <div className="bg-[#121215] border border-white/5 p-8 rounded-[32px]">
          <p className="text-[10px] text-studio-muted font-mono uppercase tracking-widest mb-4">Total de Streams (Mês)</p>
          <h3 className="text-4xl font-light text-white mb-2">48.2K</h3>
          <div className="flex items-center gap-1 text-green-400 text-sm">
            <ArrowUpRight className="w-4 h-4" />
            <span>+5.2K do que mês passado</span>
          </div>
        </div>

        <div className="bg-[#121215] border border-white/5 p-8 rounded-[32px]">
          <p className="text-[10px] text-studio-muted font-mono uppercase tracking-widest mb-4">Próximo Pagamento</p>
          <h3 className="text-4xl font-light text-white mb-2">R$ 380,10</h3>
          <p className="text-sm text-studio-muted mt-2">Previsto para 15 de Maio</p>
        </div>
      </div>

      <div className="bg-[#161619] border border-white/5 p-8 rounded-[40px]">
        <h3 className="text-lg font-bold text-white mb-6">Desempenho por Faixa Gerada</h3>
        
        <div className="space-y-4">
          {[
            { name: "Hino de Gratidão (Piano Solo Alto)", streams: "24.5K", revenue: "R$ 84,10", trend: 'up' },
            { name: "Beatbox Transformado (Remix)", streams: "14.2K", revenue: "R$ 42,80", trend: 'up' },
            { name: "Acapella Extraída com IA", streams: "9.5K", revenue: "R$ 15,60", trend: 'down' },
          ].map((track, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-500 shrink-0">
                  <Music className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">{track.name}</h4>
                  <p className="text-xs text-studio-muted">{track.streams} streams no Spotify / Apple Music</p>
                </div>
              </div>
              
              <div className="text-right shrink-0 ml-4">
                <div className="text-sm font-bold text-green-400">{track.revenue}</div>
                <div className={cn("text-[10px] uppercase font-mono tracking-widest flex items-center justify-end gap-1 mt-1", track.trend === 'up' ? "text-green-500/70" : "text-red-400/70")}>
                  {track.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {track.trend === 'up' ? 'ALTA' : 'QUEDA'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History Section */}
      <div className="bg-[#1A1A1F] border border-white/5 p-8 rounded-[40px] shadow-lg">
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-yellow-500" /> Histórico de Movimentos
        </h3>
        
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <div className="text-center py-8 text-studio-muted text-sm">
              Nenhuma movimentação registrada.
            </div>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    tx.type === 'withdrawal' ? "bg-red-500/20 text-red-500" :
                    tx.type === 'bonus' ? "bg-yellow-500/20 text-yellow-500" :
                    "bg-green-500/20 text-green-500"
                  )}>
                    {tx.type === 'withdrawal' ? <ArrowUp className="w-5 h-5" /> : <ArrowDown className="w-5 h-5" />}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">{tx.title}</h4>
                    <p className="text-xs text-studio-muted">{new Date(tx.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
                
                <div className="text-right shrink-0 ml-4">
                  <div className={cn(
                    "text-sm font-bold",
                    tx.type === 'withdrawal' ? "text-white" : "text-green-400"
                  )}>
                    {tx.type === 'withdrawal' ? '-' : '+'} R$ {tx.amount.toFixed(2).replace('.', ',')}
                  </div>
                  <div className={cn(
                    "text-[10px] uppercase font-mono tracking-widest mt-1",
                    tx.status === 'completed' ? "text-green-500/70" : "text-yellow-500/70"
                  )}>
                    {tx.status === 'completed' ? 'CONCLUÍDO' : 'PENDENTE'}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
