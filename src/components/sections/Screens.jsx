import { useState } from 'react';
import { motion } from 'framer-motion';
import Title from '../Title';

const SCREENS = [
  { name: 'Écran vertical', frame: 'w-[31%] sm:w-[21%] aspect-[10/16]', sky: 'linear-gradient(#629fd6,#a4c9e8 55%,#e6f0f7)', window: 'left-[12%] top-[34%] h-[38%] w-[76%]' },
  { name: 'Écran principal', frame: 'order-first w-full sm:order-none sm:w-[50%] aspect-[16/9]', sky: 'linear-gradient(#93b3d0,#e8d6ba 55%,#f3c48c)', window: 'left-[22%] top-[27%] h-[56%] w-[56%]' },
  { name: 'Portable', frame: 'w-[62%] sm:w-[25%] aspect-[16/10]', sky: 'linear-gradient(#1b2250,#533a70 55%,#97495a)', window: 'left-[16%] top-[32%] h-[50%] w-[68%]' },
];

export default function Screens() {
  const [active, setActive] = useState(1);
  return (
    <section data-scene="screens" className="flex min-h-svh flex-col justify-center gap-[clamp(3rem,9vh,6rem)] px-gutter py-section">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Title className="text-title lg:col-span-8" lines={['Plusieurs écrans,', 'une seule île.']} />
        <p className="max-w-[30rem] text-lead lg:col-span-4">Fixez-la sur le moniteur de votre choix, ou laissez-la suivre votre fenêtre active. Choisissez un écran pour l'y envoyer.</p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-y-5 sm:flex-nowrap" role="group" aria-label="Choisir l'écran qui affiche l'île">
        {SCREENS.map((screen, i) => (
          <button
            key={screen.name}
            type="button"
            aria-label={screen.name}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`relative rounded-[clamp(0.5rem,1.4vw,1.5rem)] border-[clamp(3px,0.55vw,8px)] border-ink shadow-[0_40px_70px_-35px_rgb(13_24_40/0.65)] transition-transform duration-500 ease-halo hover:-translate-y-1.5 ${screen.frame}`}
            style={{ background: screen.sky }}
          >
            <span className={`absolute rounded-[clamp(4px,0.8vw,12px)] bg-white transition-opacity duration-500 ${active === i ? 'opacity-90' : 'opacity-35'} ${screen.window}`} />
            {active === i && (
              <motion.span
                layoutId="mini-ile"
                transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                className="absolute inset-x-0 top-[4%] z-10 mx-auto block h-[clamp(7px,1.5vw,22px)] w-[clamp(28px,8vw,120px)] rounded-full bg-black"
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
