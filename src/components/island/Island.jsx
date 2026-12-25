import { forwardRef, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useIsland } from './IslandContext';
import { VIEWS } from './views';

const SPRING = { type: 'spring', stiffness: 340, damping: 27, mass: 0.9 };

function useViewportWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const update = () => setWidth(document.documentElement.clientWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return width;
}

/** The page's only protagonist. `ref` exposes the pill so the sky can shine from behind it. */
const Island = forwardRef(function Island(_, ref) {
  const { view, prefs, show, leave } = useIsland();
  const viewport = useViewportWidth();
  const reduced = useReducedMotion();
  const { mode, expanded } = view;
  const { Content, ...sizes } = VIEWS[mode];

  const [baseWidth, height] = expanded ? sizes.expanded : sizes.compact;
  // Compact, it shares the bar with the logo and the menu button; open, it may cover them.
  const available = expanded || viewport >= 640 ? viewport - 24 : viewport - 136;
  const width = Math.min(expanded ? baseWidth : baseWidth * (prefs.width / 100), available);
  const radius = Math.min(height / 2, 38) * (prefs.radius / 100);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (event) => event.key === 'Escape' && leave();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, leave]);

  // Opened or closed by the visitor: keep keyboard focus inside the new content.
  const bodyRef = useRef(null);
  useEffect(() => {
    if (view.focus) bodyRef.current?.querySelector('a, button, input')?.focus({ preventScroll: true });
  }, [view]);

  return (
    <motion.div
      ref={ref}
      id="ile"
      role="region"
      aria-label="Île Halo"
      initial={{ width: 34, height: 34, borderRadius: 17 }}
      animate={{ width, height, borderRadius: radius }}
      whileHover={expanded || reduced ? undefined : { scale: 1.05 }}
      transition={reduced ? { duration: 0 } : SPRING}
      className="pointer-events-auto relative overflow-hidden bg-black text-white"
    >
      <AnimatePresence initial={false}>
        <motion.div
          ref={bodyRef}
          key={`${mode}-${expanded}`}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: reduced ? 0 : 0.32, delay: reduced ? 0 : 0.08 } }}
          exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)', transition: { duration: reduced ? 0 : 0.14 } }}
          className="absolute left-1/2 top-0 flex items-center"
          style={{ width, height, x: '-50%' }}
        >
          <Content expanded={expanded} message={view.message} />
          {!expanded && (
            <button
              type="button"
              aria-label="Ouvrir l'île"
              onClick={() => show(mode, true, { focus: true })}
              className="absolute inset-0 rounded-full focus-visible:-outline-offset-4"
            />
          )}
        </motion.div>
      </AnimatePresence>
      <p role="status" className="sr-only">{mode === 'message' ? view.message : ''}</p>
    </motion.div>
  );
});

export default Island;
