import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { User, Mail, Globe, Phone, Calendar, RefreshCw, Terminal } from 'lucide-react';
import debounce from 'lodash.debounce';
import GlassCard from './ui/GlassCard';
import CyberButton from './ui/CyberButton';
import { motion } from 'framer-motion';

const UserCard = () => {
  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://randomuser.me/api/', { signal });
      if (!response.ok) throw new Error("ID_RECON_FAILURE");
      const data = await response.json();
      const user = data.results[0];
      setPerson({
        fullName: `${user.name.title} ${user.name.first} ${user.name.last}`,
        email: user.email,
        country: user.location.country,
        age: user.dob.age,
        phone: user.phone,
        avatar: user.picture.large
      });
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedFetch = useMemo(() => debounce(() => fetchUser(), 500), [fetchUser]);

  useEffect(() => {
    const controller = new AbortController();
    fetchUser(controller.signal);
    return () => controller.abort();
  }, [fetchUser]);

  const InfoRow = ({ label, value, icon: Icon }) => (
    <div className="flex items-center gap-3 text-slate-400 font-mono text-xs group py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors">
      <Icon className="w-3.5 h-3.5 text-cyber-lime" />
      <span className="uppercase tracking-tighter w-20 opacity-50">{`> ${label}:`}</span>
      <span className="text-white truncate flex-1 tracking-tight">{value}</span>
    </div>
  );

  return (
    <GlassCard accentColor="lime">
      <div className="flex justify-between items-center mb-8">
        <div className="flex flex-col">
          <span className="text-[10px] text-cyber-lime/60 font-mono tracking-widest uppercase">ident.recon.09</span>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Identity_Forge</h3>
        </div>
        <Terminal className="w-4 h-4 text-cyber-lime/40" />
      </div>

      <div className="flex flex-col items-center gap-8 flex-1">
        <div className="relative">
          {/* Rotating Neon Ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-3 border-2 border-dashed border-cyber-lime/30 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-5 border border-cyber-lime/10 rounded-full"
          />
          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-cyber-lime shadow-[0_0_15px_rgba(190,242,100,0.3)] bg-slate-900 z-10 relative">
            {loading ? (
              <div className="w-full h-full glimmer-skeleton" />
            ) : (
              <img src={person?.avatar} alt="RECON DATA" className="w-full h-full object-cover" />
            )}
          </div>
        </div>

        <div className="w-full h-[180px] flex flex-col pt-2">
          {loading ? (
            <div className="space-y-4">
               <div className="h-6 w-3/4 glimmer-skeleton mx-auto mb-6" />
               {[1, 2, 3, 4].map(i => <div key={i} className="h-4 w-full glimmer-skeleton" />)}
            </div>
          ) : (
            <>
              <h4 className="text-xl font-black text-white uppercase tracking-tight mb-6 bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent italic">
                {person?.fullName}
              </h4>
              <div className="space-y-0.5">
                <InfoRow label="MAIL" value={person?.email} icon={Mail} />
                <InfoRow label="COORD" value={person?.country} icon={Globe} />
                <InfoRow label="EPOCH" value={`${person?.age}Y`} icon={Calendar} />
                <InfoRow label="SIGNAL" value={person?.phone} icon={Phone} />
              </div>
            </>
          )}
        </div>
      </div>

      <CyberButton 
        variant="lime" 
        className="w-full mt-8" 
        onClick={debouncedFetch}
        disabled={loading}
        icon={User}
      >
        {loading ? 'RE_HASHING...' : 'NEW_ID'}
      </CyberButton>
    </GlassCard>
  );
};

export default UserCard;
