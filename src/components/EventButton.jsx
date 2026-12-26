import { pulse } from '../lib/sky';
import { useIsland } from './island/IslandContext';

/** Plays an event in the island; its dot stretches while the island shows it. */
export default function EventButton({ mode, label }) {
  const { view, show } = useIsland();
  const active = view.mode === mode;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => { show(mode, true); pulse(); }}
      className={`stretch-hover group flex min-h-[3.5rem] w-full items-center gap-4 py-2 text-left text-heading font-semibold ${active ? 'text-fg' : 'text-soft hover:text-fg'}`}
    >
      <span aria-hidden="true" className={`h-3 shrink-0 rounded-full bg-current transition-[width] duration-500 ease-halo ${active ? 'w-12' : 'w-3 group-hover:w-7'}`} />
      {label}
    </button>
  );
}
