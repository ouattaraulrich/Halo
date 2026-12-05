
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Github } from 'lucide-react';

const DOWNLOAD_URL =
  'https://github.com/ouattaraulrich/Halo-Project/releases/download/v1.0.0/Halo-Setup-1.0.0.exe';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-6 px-5 py-2.5 rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-2xl shadow-black/70 border-white/15'
            : 'bg-white/[0.03] backdrop-blur-md border border-white/[0.06]'
        }`}
      >
        {/* Logo Halo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative flex items-center justify-center w-9 h-5 rounded-full bg-black border border-cyan-400/50 shadow-[0_0_15px_rgba(0,229,255,0.4)] group-hover:w-11 transition-all duration-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-ping absolute" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] relative" />
          </div>
          <span className="font-bold tracking-tight text-lg bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
            Halo
          </span>
        </a>

        {/* Liens */}
        <div className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
          <a href="#simulator" className="hover:text-white transition-colors">
            Simulateur
          </a>
          <a href="#features" className="hover:text-white transition-colors">
            Fonctionnalités
          </a>
          <a href="#specs" className="hover:text-white transition-colors">
            Performances
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/ouattaraulrich/Halo-Project"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* Téléchargement Windows */}
          <motion.a
            href={DOWNLOAD_URL}
            download="Halo-Setup-1.0.0.exe"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] text-black shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_28px_rgba(0,229,255,0.6)] transition-shadow"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Télécharger</span>
          </motion.a>
        </div>
      </nav>
    </motion.header>
  );
}
