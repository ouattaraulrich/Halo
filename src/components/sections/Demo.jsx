import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { pulse } from '../../lib/sky';
import Title from '../Title';
import { useIsland } from '../island/IslandContext';

const ACTIONS = [
  { label: 'Lancer un morceau', mode: 'music' },
  { label: 'Recevoir un message', mode: 'notification' },
  { label: 'Démarrer un minuteur', mode: 'timer' },
  { label: 'Brancher le chargeur', mode: 'battery' },
];

function isOverIsland({ x, y }) {
  const box = document.getElementById('ile').getBoundingClientRect();
  const margin = 48; // forgiving target, for fingers as much as for mice
  return x > box.left - margin && x < box.right + margin && y < box.bottom + margin;
}

function DraggableFile() {
  const { view, show } = useIsland();
  const [dragging, setDragging] = useState(false);
  const held = view.mode === 'file';

  const drop = () => { show('file', true); pulse(); };

  return (
    <div className="grid justify-items-start gap-5 lg:justify-items-center">
      <motion.button
        type="button"
        drag
        dragSnapToOrigin
        dragElastic={1}
        dragMomentum={false}
        whileHover={{ rotate: -3, y: -6 }}
        whileDrag={{ scale: 0.8, rotate: -6 }}
        animate={{ opacity: held ? 0 : 1, scale: held ? 0.6 : 1 }}
        disabled={held}
        onDragStart={() => { setDragging(true); show('drop', true); }}
        onDragEnd={(event) => {
          setDragging(false);
          // Client coordinates: framer's `point` is relative to the page.
          if (isOverIsland({ x: event.clientX, y: event.clientY })) drop();
          else show('rest');
        }}
        onTap={() => !dragging && drop()}
        aria-label="Déposer Rapport.pdf dans l'île"
        className="flex h-52 w-40 cursor-grab touch-none flex-col justify-between rounded-[1.25rem] rounded-tr-[3rem] bg-[#f5f7fb] p-5 text-left text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] active:cursor-grabbing"
      >
        <FileText size={30} strokeWidth={1.6} />
        <span className="font-semibold">Rapport.pdf</span>
      </motion.button>
      <p className="max-w-[17rem] text-soft lg:text-center">
        {held ? "Rapport.pdf attend dans l'île. Reprenez-le depuis n'importe quelle fenêtre." : "Glissez ce fichier jusqu'à l'île : elle le garde pendant que vous changez de fenêtre."}
      </p>
    </div>
  );
}

export default function Demo() {
  const { view, show } = useIsland();
  return (
    <section id="essai" data-scene="demo" className="flex min-h-svh flex-col justify-center gap-[clamp(3rem,8vh,5.5rem)] px-gutter pb-section pt-[12.5rem]">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Title className="text-title lg:col-span-8" lines={['Cette page est', 'votre écran.']} />
        <p className="max-w-[30rem] text-lead text-soft lg:col-span-4">L'île en haut est utilisable. Choisissez un événement et regardez-la réagir.</p>
      </div>
      <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <ul className="lg:col-span-8">
          {ACTIONS.map(({ label, mode }) => {
            const active = view.mode === mode;
            return (
              <li key={mode}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => { show(mode, true); pulse(); }}
                  className={`stretch-hover group flex min-h-[3.5rem] w-full items-center gap-4 py-2 text-left text-heading font-semibold ${active ? 'text-fg' : 'text-soft hover:text-fg'}`}
                >
                  <span aria-hidden="true" className={`h-3 rounded-full bg-current transition-[width] duration-500 ease-halo ${active ? 'w-12' : 'w-3 group-hover:w-7'}`} />
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="lg:col-span-4"><DraggableFile /></div>
      </div>
    </section>
  );
}
