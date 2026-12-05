import React from 'react';
import { motion } from 'framer-motion';
import {
  Disc3,
  Zap,
  Layers,
  Sliders,
  FolderUp,
  ShieldCheck
} from 'lucide-react';

const FEATURES = [
  {
    icon: Disc3,
    title: 'Contrôle Média Universel',
    description:
      'Pilotez Spotify, Apple Music, YouTube et vos lecteurs locaux avec visualiseur d’ondes audio synchronisé en temps réel.',
    accent: 'from-[#00E5FF] to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Animations 120 FPS',
    description:
      'Propulsé par un moteur physique à ressorts calibrés : chaque expansion et contraction est fluide, organique et sans latence.',
    accent: 'from-[#7C4DFF] to-indigo-500',
  },
  {
    icon: FolderUp,
    title: 'Zone de Dépôt Intelligente',
    description:
      'Glissez un fichier vers le haut de votre écran pour le garder épinglé dans Halo ou le partager instantanément entre fenêtres.',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Layers,
    title: 'Multi-Écrans Natif',
    description:
      'Choisissez sur quel moniteur afficher Halo, ou laissez-le suivre dynamiquement votre fenêtre active.',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    icon: Sliders,
    title: 'Personnalisation Totale',
    description:
      'Ajustez la largeur, le rayon des bordures, l’intensité du halo lumineux et les raccourcis clavier globaux.',
    accent: 'from-pink-500 to-rose-500',
  },
  {
    icon: ShieldCheck,
    title: 'Ultra-Léger & Privé',
    description:
      'Moins de 20 Mo de mémoire vive, zéro télémétrie, exécution 100 % locale sans impact sur vos jeux ou vos rendus.',
    accent: 'from-[#00E5FF] to-[#7C4DFF]',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-[#00E5FF]">
          Conçu pour la productivité
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
          Tout votre système, à portée de regard.
        </h2>
        <p className="text-zinc-400 mt-4 text-sm sm:text-base">
          Halo transforme la zone morte en haut de votre écran en un centre de commande vivant et discret.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl p-6 glass-panel hover:border-white/20 transition-colors overflow-hidden"
            >
              {/* Halo au survol */}
              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#00E5FF]/10 to-[#7C4DFF]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feat.accent} p-[1px] mb-5`}
              >
                <div className="w-full h-full rounded-[11px] bg-[#0B0C14] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00E5FF] transition-colors">
                {feat.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
