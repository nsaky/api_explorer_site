import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Quote, MessageSquare, RefreshCw, Copy, Check } from 'lucide-react';
import debounce from 'lodash.debounce';
import GlassCard from './ui/GlassCard';
import CyberButton from './ui/CyberButton';
import Typewriter from './ui/Typewriter';
import { useToast } from './ui/Toast';

const JokeCard = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const fetchJoke = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke', { signal });
      if (!response.ok) throw new Error("COMM_SAT_ERROR");
      const data = await response.json();
      setJoke(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedFetch = useMemo(() => debounce(() => fetchJoke(), 500), [fetchJoke]);

  useEffect(() => {
    const controller = new AbortController();
    fetchJoke(controller.signal);
    return () => controller.abort();
  }, [fetchJoke]);

  const copyJoke = async () => {
    if (!joke) return;
    try {
      await navigator.clipboard.writeText(`${joke.setup} - ${joke.punchline}`);
      setCopied(true);
      showToast("PACKET_SNIFFED: DATA_CAPSULE_COPIED");
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      showToast("ERR: CIPHER_COPY_FAILED");
    }
  };

  return (
    <GlassCard accentColor="violet">
      <div className="flex justify-between items-start mb-6">
        <div className="flex flex-col">
          <span className="text-[10px] text-cyber-violet/60 font-mono tracking-widest uppercase">comm.intel.04</span>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Neural_Pulse</h3>
        </div>
        <button onClick={copyJoke} className="text-slate-500 hover:text-cyber-violet transition-colors">
          {copied ? <Check className="w-4 h-4 text-cyber-lime" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6 p-6 bg-black/40 rounded-xl border border-white/5 relative">
        <Quote className="absolute top-2 left-2 w-6 h-6 text-white/5" />
        
        <div className="space-y-4 min-h-[100px] flex flex-col justify-center">
          {loading ? (
            <div className="space-y-3">
              <div className="h-4 w-full glimmer-skeleton" />
              <div className="h-4 w-2/3 glimmer-skeleton" />
            </div>
          ) : (
            <>
              <p className="text-lg font-mono text-cyan-50/90 leading-relaxed italic">
                <Typewriter text={joke?.setup || ''} />
              </p>
              <div className="pt-4 border-t border-white/10 group">
                <p className="text-cyber-violet font-bold font-mono tracking-wide">
                  {joke && <Typewriter text={joke.punchline} delay={50} />}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <CyberButton 
          variant="violet" 
          className="flex-1" 
          onClick={debouncedFetch}
          disabled={loading}
          icon={RefreshCw}
        >
          {loading ? 'PULSING...' : 'NEXT_SIG'}
        </CyberButton>
      </div>
    </GlassCard>
  );
};

export default JokeCard;
