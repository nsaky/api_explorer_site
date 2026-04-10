import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { FileText, MessageSquare, RefreshCw, Hash, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import debounce from 'lodash.debounce';
import GlassCard from './ui/GlassCard';
import CyberButton from './ui/CyberButton';
import { capitalize } from '../utils/helpers';

const PostCard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPostContent = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    const randomId = Math.floor(Math.random() * 100) + 1;
    try {
      const [postRes, commentsRes] = await Promise.all([
        fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`, { signal }),
        fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}/comments`, { signal })
      ]);
      if (!postRes.ok || !commentsRes.ok) throw new Error("CORE_MOD_ERROR");
      const [post, comments] = await Promise.all([postRes.json(), commentsRes.json()]);
      setData({ post, comments: comments.slice(0, 3) });
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedFetch = useMemo(() => debounce(() => fetchPostContent(), 500), [fetchPostContent]);

  useEffect(() => {
    const controller = new AbortController();
    fetchPostContent(controller.signal);
    return () => controller.abort();
  }, [fetchPostContent]);

  return (
    <GlassCard accentColor="cyan" className="lg:col-span-2 min-h-[500px]">
      <div className="flex justify-between items-start mb-8">
        <div className="flex flex-col">
          <span className="text-[10px] text-cyber-cyan/60 font-mono tracking-widest uppercase">core.node.55</span>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Archive_Nexus</h3>
        </div>
        <div className="px-3 py-1 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded font-mono text-[10px] text-cyber-cyan flex items-center gap-2">
          <Hash className="w-3 h-3" />
          POST_ID: {loading ? '???' : `#${data?.post.id}`}
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-10">
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              <div className="h-10 w-3/4 glimmer-skeleton" />
              <div className="space-y-2">
                <div className="h-4 w-full glimmer-skeleton" />
                <div className="h-4 w-full glimmer-skeleton" />
                <div className="h-4 w-1/2 glimmer-skeleton" />
              </div>
            </div>
          ) : (
            <>
              <motion.h4 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-3xl font-black text-white uppercase leading-none tracking-tighter max-w-2xl bg-gradient-to-r from-cyber-cyan to-white bg-clip-text text-transparent"
              >
                {data?.post.title}
              </motion.h4>
              <p className="text-slate-400 font-mono text-sm leading-relaxed border-l-2 border-cyber-cyan/20 pl-6 italic">
                {data?.post.body}
              </p>
            </>
          )}
        </div>

        <div className="mt-auto">
          <div className="flex items-center gap-3 mb-6">
            <Cpu className="w-4 h-4 text-cyber-cyan/40" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">Sub_Processes</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <AnimatePresence mode="wait">
              {loading ? (
                [1, 2, 3].map(i => (
                  <div key={i} className="h-20 glimmer-skeleton border border-white/5 rounded-lg" />
                ))
              ) : (
                data?.comments.map((comment, index) => (
                  <motion.div 
                    key={comment.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-white/5 border border-white/5 rounded-lg hover:border-cyber-cyan/30 transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                      <span className="text-[10px] font-mono text-white/40 truncate uppercase">{comment.name.split(' ')[0]}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 italic font-mono">
                      "{comment.body}"
                    </p>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        <CyberButton 
          variant="cyan" 
          onClick={debouncedFetch}
          disabled={loading}
          icon={FileText}
        >
          {loading ? 'LINKING...' : 'RETS_ARCHIVE'}
        </CyberButton>
      </div>
    </GlassCard>
  );
};

export default PostCard;
