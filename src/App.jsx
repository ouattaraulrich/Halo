
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Sparkles,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Monitor,
  X
} from 'lucide-react';
import Navbar from './components/Navbar';
import IslandSimulator from './components/IslandSimulator';
import Features from './components/Features';

const WINDOWS_DOWNLOAD_URL =
  'https://github.com/ouattaraulrich/Halo-Project/releases/download/v1.0.0/Halo-Setup-1.0.0.exe';

export default function App() {
  const [downloadModal, setDownloadModal] = useState(false);
  const [selectedOS, setSelectedOS] = useState('windows');

  return (
    <div className="min-h-screen bg-[#050508] text-white relative overflow-hidden">
      {/* Lumières d'ambiance en arrière-plan */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-[#00E5FF]/[0.07] blur-[140px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -25, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/4 w-[550px] h-[550px] rounded-full bg-[#7C4DFF]/[0.08] blur-[140px]"
        />
      </div>

      <Navbar onDownloadClick={() => setDownloadModal(true)} />

      {/* HERO SECTION */}
      <main className="relative z-10 pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-medium text-cyan-300 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>Version 1.0 disponible pour Windows & Linux</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08]"
          >
            Donnez vie au sommet de{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] via-cyan-300 to-[#7C4DFF] bg-clip-text text-transparent">
              votre écran PC.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            <strong className="text-white font-semibold">Halo</strong> apporte la fluidité de la Dynamic Island sur votre ordinateur. Contrôlez votre musique, suivez vos notifications et gardez vos outils essentiels à portée de clic.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setDownloadModal(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] text-black shadow-[0_0_35px_rgba(0,229,255,0.4)] hover:shadow-[0_0_50px_rgba(0,229,255,0.65)] transition-all"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Télécharger Halo Gratuitement</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#simulator"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm glass-panel hover:bg-white/10 transition-colors"
            >
              <span>Essayer la démo interactive</span>
              <ArrowRight className="w-4 h-4 text-[#00E5FF]" />
            </motion.a>
          </motion.div>
        </div>

        {/* SIMULATEUR INTERACTIF */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <IslandSimulator />
        </motion.div>

        {/* FONCTIONNALITÉS */}
        <Features />

        {/* SECTION PERFORMANCES / STATS */}
        <section id="specs" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8 sm:p-12 glass-panel halo-glow relative overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#00E5FF] to-cyan-300 bg-clip-text text-transparent">
                  &lt; 20 Mo
                </div>
                <p className="text-sm text-zinc-400 mt-1">Consommation RAM moyenne</p>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                  120 FPS
                </div>
                <p className="text-sm text-zinc-400 mt-1">Accélération matérielle GPU</p>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#7C4DFF] to-indigo-300 bg-clip-text text-transparent">
                  0.1 ms
                </div>
                <p className="text-sm text-zinc-400 mt-1">Temps de réaction au survol</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CALL TO ACTION FINAL */}
        <section className="py-20 px-4 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Prêt à illuminer votre bureau ?
            </h2>
            <p className="text-zinc-400 mt-4 text-base">
              Installation en 10 secondes. Compatible Windows 10, Windows 11 et distributions Linux majeures.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setDownloadModal(true)}
              className="mt-8 inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-sm bg-white text-black hover:bg-cyan-50 shadow-[0_0_40px_rgba(255,255,255,0.25)] transition-all"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Obtenir Halo v1.0</span>
            </motion.button>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] py-8 px-6 text-center text-xs text-zinc-500 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF]" />
            <span className="font-semibold text-zinc-300">Halo</span>
            <span>— Dynamic Island pour PC</span>
          </div>
          <p>© {new Date().getFullYear()} Halo Project. Prêt pour Vercel.</p>
        </div>
      </footer>

      {/* MODALE DE TÉLÉCHARGEMENT */}
      <AnimatePresence>
        {downloadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDownloadModal(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl glass-panel border-white/15 p-6 sm:p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setDownloadModal(false)}
                className="absolute top-5 right-5 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#00E5FF] to-[#7C4DFF] flex items-center justify-center text-black font-bold">
                  H
                </div>
                <div>
                  <h3 className="text-lg font-bold">Télécharger Halo</h3>
                  <p className="text-xs text-zinc-400">Version 1.0.0 • 14.2 Mo</p>
                </div>
              </div>

              {/* Sélecteur OS */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/50 border border-white/10 mb-5">
                <button
                  onClick={() => setSelectedOS('windows')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition ${
                    selectedOS === 'windows'
                      ? 'bg-white/15 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5 text-[#00E5FF]" />
                  <span>Windows 10/11</span>
                </button>
                <button
                  onClick={() => setSelectedOS('linux')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition ${
                    selectedOS === 'linux'
                      ? 'bg-white/15 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-[#7C4DFF]" />
                  <span>Linux (.AppImage)</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3 mb-5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-zinc-300 leading-relaxed">
                  {selectedOS === 'windows' ? (
                    <>
                      Installateur signé <strong className="text-white">Halo-Setup-1.0.0.exe</strong> (x64 & ARM64). Aucune dépendance requise.
                    </>
                  ) : (
                    <>
                      Archive portable <strong className="text-white">Halo-1.0.0-x86_64.AppImage</strong> compatible Ubuntu, Fedora et Arch. (Téléchargement bientôt disponible.)
                    </>
                  )}
                </div>
              </div>

              <a
                href={selectedOS === 'windows' ? WINDOWS_DOWNLOAD_URL : undefined}
                download={selectedOS === 'windows' ? 'Halo-Setup-1.0.0.exe' : undefined}
                aria-disabled={selectedOS !== 'windows'}
                onClick={(e) => {
                  if (selectedOS !== 'windows') {
                    e.preventDefault();
                    return;
                  }
                  setDownloadModal(false);
                }}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] text-black hover:opacity-95 transition ${
                  selectedOS !== 'windows' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>
                  {selectedOS === 'windows'
                    ? 'Lancer le téléchargement (.exe)'
                    : 'Téléchargement Linux bientôt disponible'}
                </span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
