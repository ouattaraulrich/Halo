import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  BatteryCharging,
  Timer,
  Bell,
  Moon,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  CheckCircle2,
  Cpu,
  Wifi
} from 'lucide-react';

const MODES = [
  { id: 'idle', label: 'Repos', icon: Moon, color: '#00E5FF' },
  { id: 'music', label: 'Musique', icon: Music, color: '#00E5FF' },
  { id: 'battery', label: 'Batterie', icon: BatteryCharging, color: '#10B981' },
  { id: 'timer', label: 'Minuteur', icon: Timer, color: '#F59E0B' },
  { id: 'notif', label: 'Alerte', icon: Bell, color: '#7C4DFF' },
];

export default function IslandSimulator() {
  const [activeMode, setActiveMode] = useState('music');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(899); // 14:59
  const [volume, setVolume] = useState(72);

  useEffect(() => {
    if (activeMode !== 'timer') return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 900));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeMode]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Dimensions dynamiques avec ressorts Framer Motion
  const getPillDimensions = () => {
    if (isExpanded) {
      return { width: 390, height: 158, borderRadius: 34 };
    }
    switch (activeMode) {
      case 'idle':
        return { width: 136, height: 36, borderRadius: 999 };
      case 'music':
        return { width: 250, height: 42, borderRadius: 999 };
      case 'battery':
        return { width: 235, height: 42, borderRadius: 999 };
      case 'timer':
        return { width: 215, height: 42, borderRadius: 999 };
      case 'notif':
        return { width: 285, height: 46, borderRadius: 999 };
      default:
        return { width: 140, height: 36, borderRadius: 999 };
    }
  };

  const dims = getPillDimensions();

  return (
    <div id="simulator" className="w-full max-w-4xl mx-auto">
      {/* Barre de sélecteurs interactifs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {MODES.map((mode) => {
          const Icon = mode.icon;
          const active = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => {
                setActiveMode(mode.id);
                setIsExpanded(false);
              }}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                active
                  ? 'text-white'
                  : 'text-zinc-400 hover:text-white bg-white/[0.03] border border-white/[0.06]'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="activePillTab"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-white/10 border border-cyan-400/40 shadow-[0_0_20px_rgba(0,229,255,0.2)]"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10" style={{ color: active ? mode.color : undefined }} />
              <span className="relative z-10">{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Écran PC simulé */}
      <div className="relative rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent shadow-[0_25px_90px_-15px_rgba(0,0,0,0.9)]">
        <div className="relative h-[420px] sm:h-[460px] w-full rounded-[22px] overflow-hidden bg-[#07080E] flex flex-col justify-between border border-white/5">
          {/* Fond d'écran animé */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.35, 0.55, 0.35],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-gradient-to-r from-[#00E5FF]/25 via-[#7C4DFF]/25 to-[#00E5FF]/25 blur-3xl"
            />
            <div className="absolute inset-0 bg-grid-pattern opacity-60" />
          </div>

          {/* Zone supérieure : LA DYNAMIC ISLAND HALO */}
          <div className="relative z-20 pt-4 flex flex-col items-center">
            <motion.div
              layout
              onClick={() => setIsExpanded(!isExpanded)}
              animate={{
                width: dims.width,
                height: dims.height,
                borderRadius: dims.borderRadius,
              }}
              whileHover={{ scale: isExpanded ? 1 : 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{
                type: 'spring',
                stiffness: 420,
                damping: 30,
                mass: 0.85,
              }}
              className="cursor-pointer bg-black border border-white/15 shadow-[0_10px_40px_rgba(0,0,0,0.95),0_0_25px_rgba(0,229,255,0.22)] overflow-hidden flex items-center justify-center px-4 select-none relative"
            >
              {/* Lueur interne subtile */}
              <div className="absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/60 to-transparent" />

              <AnimatePresence mode="wait">
                {/* MODE REPOS */}
                {activeMode === 'idle' && !isExpanded && (
                  <motion.div
                    key="idle-compact"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center justify-between w-full px-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                      <span className="text-[11px] font-medium text-zinc-400">Halo actif</span>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-zinc-900 border border-zinc-700/80" />
                  </motion.div>
                )}

                {/* MODE MUSIQUE COMPACT */}
                {activeMode === 'music' && !isExpanded && (
                  <motion.div
                    key="music-compact"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center justify-between w-full gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#7C4DFF] flex items-center justify-center shrink-0 animate-spin" style={{ animationDuration: isPlaying ? '6s' : '0s' }}>
                        <div className="w-2 h-2 rounded-full bg-black" />
                      </div>
                      <span className="text-xs font-medium text-white truncate">Midnight City — M83</span>
                    </div>
                    {/* Égaliseur animé */}
                    <div className="flex items-end gap-[2.5px] h-3.5 shrink-0">
                      {[0.4, 1, 0.6, 0.9].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={
                            isPlaying
                              ? { height: ['4px', `${h * 14}px`, '5px'] }
                              : { height: '4px' }
                          }
                          transition={{
                            duration: 0.55 + i * 0.12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="w-[2.5px] rounded-full bg-[#00E5FF]"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* MODE BATTERIE COMPACT */}
                {activeMode === 'battery' && !isExpanded && (
                  <motion.div
                    key="battery-compact"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center justify-between w-full"
                  >
                    <div className="flex items-center gap-2">
                      <BatteryCharging className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span className="text-xs font-medium text-zinc-200">Charge rapide</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-400">88%</span>
                  </motion.div>
                )}

                {/* MODE MINUTEUR COMPACT */}
                {activeMode === 'timer' && !isExpanded && (
                  <motion.div
                    key="timer-compact"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center justify-between w-full"
                  >
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-zinc-300">Focus</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {formatTime(secondsLeft)}
                    </span>
                  </motion.div>
                )}

                {/* MODE NOTIFICATION COMPACT */}
                {activeMode === 'notif' && !isExpanded && (
                  <motion.div
                    key="notif-compact"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center justify-between w-full gap-2"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="p-1 rounded-full bg-[#7C4DFF]/20 text-[#7C4DFF]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-medium text-white truncate">
                        Build Vercel déployé avec succès
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-400 shrink-0">maintenant</span>
                  </motion.div>
                )}

                {/* VUE ÉTENDUE AU CLIC */}
                {isExpanded && (
                  <motion.div
                    key="expanded-card"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full py-3.5 px-1 flex flex-col justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#7C4DFF] flex items-center justify-center shadow-lg">
                          <Music className="w-5 h-5 text-black" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Midnight City</p>
                          <p className="text-xs text-zinc-400">M83 • Hurry Up, We're Dreaming</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setIsExpanded(false)}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-zinc-300 hover:bg-white/20 transition"
                      >
                        Réduire
                      </button>
                    </div>

                    {/* Barre de progression */}
                    <div className="space-y-1">
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: '35%' }}
                          animate={{ width: isPlaying ? '68%' : '52%' }}
                          transition={{ duration: 4 }}
                          className="h-full bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] rounded-full"
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                        <span>02:14</span>
                        <span>04:03</span>
                      </div>
                    </div>

                    {/* Contrôles média + Volume */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button className="text-zinc-400 hover:text-white transition">
                          <SkipBack className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
                        >
                          {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black ml-0.5" />}
                        </button>
                        <button className="text-zinc-400 hover:text-white transition">
                          <SkipForward className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-zinc-400">
                        <Volume2 className="w-3.5 h-3.5 text-[#00E5FF]" />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={volume}
                          onChange={(e) => setVolume(e.target.value)}
                          className="w-20 accent-[#00E5FF] h-1 bg-white/15 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-3 text-[11px] text-zinc-500"
            >
              Cliquez directement sur la pilule <span className="text-cyan-400 font-medium">Halo</span> pour l'agrandir
            </motion.p>
          </div>

          {/* Contenu central décoratif du bureau simulé */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 my-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-zinc-400 mb-3">
              <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>Empreinte RAM : ~18 Mo • 120 FPS natif</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white/90">
              Votre bureau, augmenté sans distraction.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-md mt-1">
              Testez les différents états ci-dessus pour observer la physique des ressorts et le morphing en temps réel.
            </p>
          </div>

          {/* Barre des tâches Windows/PC simulée en bas */}
          <div className="relative z-10 h-11 bg-black/70 backdrop-blur-xl border-t border-white/[0.07] px-4 flex items-center justify-between text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="font-medium text-zinc-300">Halo Engine v1.0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-[#00E5FF]/20 to-[#7C4DFF]/20 border border-white/10 flex items-center justify-center">
                <div className="w-2.5 h-1.5 rounded-full bg-[#00E5FF]" />
              </div>
              <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10" />
              <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10" />
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <Wifi className="w-3.5 h-3.5 text-zinc-400" />
              <span className="font-mono">12:34</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
