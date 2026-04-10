import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Cpu, Shield, Wifi, Zap } from 'lucide-react';
import DogCard from './components/DogCard';
import JokeCard from './components/JokeCard';
import UserCard from './components/UserCard';
import PostCard from './components/PostCard';
import { ToastProvider } from './components/ui/Toast';

function App() {
  const [systemUptime, setSystemUptime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <ToastProvider>
      <div className="min-h-screen w-full selection:bg-cyber-cyan/30 selection:text-cyber-cyan p-4 md:p-8 lg:p-12 overflow-x-hidden">
        
        {/* Background Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyber-cyan/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyber-violet/20 blur-[120px] rounded-full" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          {/* Top Status Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 border-b border-white/5 pb-10">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                <Cpu className="w-8 h-8 text-cyber-cyan animate-pulse" />
                <div className="absolute inset-0 bg-cyber-cyan/20 blur-xl scale-0 group-hover:scale-100 transition-transform duration-500" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none flex items-center gap-3">
                  CMD_CENTER <span className="text-cyber-cyan text-sm font-mono mt-1 opacity-50 font-normal">v4.0.2</span>
                </h1>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-lime animate-ping" />
                    <span className="text-[10px] font-mono text-cyber-lime uppercase">live.nexus</span>
                  </div>
                  <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest leading-none">Global_Interface_Playground</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full md:w-auto">
              {[
                { label: 'Uptime', value: formatUptime(systemUptime), icon: Zap },
                { label: 'Network', value: 'OPTIMAL', icon: Wifi },
                { label: 'Security', value: 'ENCRYPTED', icon: Shield },
                { label: 'Nodes', value: 'ACTIVE_04', icon: LayoutGrid },
              ].map((stat, i) => (
                <div key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-white/30 uppercase flex items-center gap-1.5">
                    <stat.icon className="w-2.5 h-2.5" />
                    {stat.label}
                  </span>
                  <span className="text-xs font-bold font-mono text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Command Grid */}
          <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <DogCard />
            <JokeCard />
            <UserCard />
            <PostCard />
          </main>

          {/* Footer Terminal Info */}
          <footer className="mt-20 flex flex-col items-center gap-4 py-10 border-t border-white/5">
            <div className="flex items-center gap-6 text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">
              <span>Auth_Protocol_v2</span>
              <div className="w-1 h-1 bg-white/10 rounded-full" />
              <span>Kernel_Stable</span>
              <div className="w-1 h-1 bg-white/10 rounded-full" />
              <span>DeepMind_Core</span>
            </div>
            <p className="text-[9px] font-mono text-white/10 uppercase tracking-widest text-center">
              © 2026 ANTIGRAVITY_SYSTEMS. ALL SIGNALS SECURED.
            </p>
          </footer>
        </div>
      </div>
    </ToastProvider>
  );
}

export default App;
