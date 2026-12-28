import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '../lib/nav';
import DownloadButton from './DownloadButton';
import { useIsland } from './island/IslandContext';

/** Sides of the top bar; its centre belongs to the island. Steps aside while reading down. */
export default function Navbar() {
  const { show } = useIsland();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-3 pt-3 transition-[transform,opacity] duration-500 ease-halo focus-within:translate-y-0 focus-within:opacity-100 sm:px-5 ${hidden ? '-translate-y-full opacity-0' : ''}`}
    >
      <div className="pointer-events-auto flex h-11 items-center rounded-full bg-chip backdrop-blur-md">
        <a href="#haut" className="stretch-hover flex h-11 items-center gap-2 rounded-full px-3.5 text-[1.0625rem] font-bold tracking-tight">
          <span className="grid h-[22px] w-[22px] place-items-center rounded-full border-2 border-current" aria-hidden="true">
            <span className="h-[6px] w-[12px] rounded-full bg-current" />
          </span>
          <span className="max-sm:sr-only">Halo</span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center pr-2 wide:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="flex h-11 items-center rounded-full px-1.5 text-[0.9375rem] font-medium text-soft transition-colors hover:text-fg">{link.label}</a>
          ))}
        </nav>
      </div>
      <div className="pointer-events-auto flex items-center gap-2">
        <DownloadButton short className="!min-h-[2.75rem] !px-5 !text-[0.9375rem] max-sm:hidden" />
        <button
          type="button" aria-label="Ouvrir le menu" onClick={() => show('menu', true, { focus: true })}
          className="grid h-11 w-11 place-items-center rounded-full bg-chip backdrop-blur-md wide:hidden"
        >
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}
