import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Camera, Copy, AlertCircle, RefreshCw, Check } from 'lucide-react';
import debounce from 'lodash.debounce';
import { extractBreedFromUrl } from '../utils/helpers';
import GlassCard from './ui/GlassCard';
import CyberButton from './ui/CyberButton';
import { useToast } from './ui/Toast';

const DogCard = () => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const fetchDog = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://dog.ceo/api/breeds/image/random', { signal });
      if (!response.ok) throw new Error("UPSTREAM_LINK_FAILURE");
      const data = await response.json();
      setImageUrl(data.message);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced fetch for spam protection
  const debouncedFetch = useMemo(() => debounce(() => fetchDog(), 500), [fetchDog]);

  useEffect(() => {
    const controller = new AbortController();
    fetchDog(controller.signal);
    return () => {
      controller.abort();
      debouncedFetch.cancel();
    };
  }, [fetchDog, debouncedFetch]);

  const handleCopy = async () => {
    if (!imageUrl) return;
    try {
      await navigator.clipboard.writeText(imageUrl);
      setCopied(true);
      showToast("DATA_STREAM: LINK_ENCRYPTED_TO_CLIPBOARD");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      showToast("ERROR: CLIPBOARD_ACCESS_DENIED");
    }
  };

  const breed = imageUrl ? extractBreedFromUrl(imageUrl) : '';

  return (
    <GlassCard accentColor="cyan">
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col">
          <span className="text-[10px] text-cyber-cyan/60 font-mono tracking-widest uppercase">system.obs_01</span>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Bio_Scanner</h3>
        </div>
        <div className={`w-2 h-2 rounded-full ${loading ? 'animate-pulse bg-cyber-lime' : 'bg-cyber-cyan shadow-[0_0_8px_#22d3ee]'}`} />
      </div>

      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-900/50 border border-white/5 group">
        {loading && <div className="scan-line" />}
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <RefreshCw className="w-12 h-12 text-cyber-cyan animate-spin opacity-20" />
          </div>
        ) : (
          <img 
            src={imageUrl} 
            alt="Biological Specimen"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute bottom-4 left-4 z-20">
          <div className="cyber-badge bg-black/60 border-cyber-cyan/50 text-cyber-cyan">
             {breed || 'SCANNING...'}
          </div>
        </div>
      </div>

      {error ? (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-xs font-mono">
          {">"} CRITICAL_ERROR: {error}
        </div>
      ) : (
        <div className="flex gap-4 mt-8">
          <CyberButton 
            variant="cyan" 
            className="flex-1" 
            onClick={debouncedFetch}
            disabled={loading}
            icon={RefreshCw}
          >
            {loading ? 'ANALYZING...' : 'RE_SCAN'}
          </CyberButton>
          <button 
            onClick={handleCopy}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10 text-slate-400 hover:text-white"
            title="Export Source"
          >
            {copied ? <Check className="w-4 h-4 text-cyber-lime" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      )}
    </GlassCard>
  );
};

export default DogCard;
