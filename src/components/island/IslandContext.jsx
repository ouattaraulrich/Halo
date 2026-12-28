import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { pulse, setSky } from '../../lib/sky';

const IslandContext = createContext(null);
export const useIsland = () => useContext(IslandContext);

export const DEFAULT_PREFS = { width: 100, radius: 100, halo: 100 };

/** Shared state of the single island: what it shows, and how the visitor tuned it. */
export function IslandProvider({ children }) {
  const [view, setView] = useState({ mode: 'music', expanded: false });
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [movable, setMovable] = useState(false); // can the visitor grab the island here?
  const scene = useRef(view); // what the current section asks for, restored after a message
  const timer = useRef();

  const show = useCallback((mode, expanded = false, extra) => {
    clearTimeout(timer.current);
    setView({ mode, expanded, ...extra });
  }, []);

  const enterScene = useCallback(({ sky, mode, expanded = false, movable: grab = false }) => {
    setSky(sky);
    setMovable(grab);
    scene.current = { mode, expanded };
    show(mode, expanded);
  }, [show]);

  const leave = useCallback(() => show(scene.current.mode, false, { focus: true }), [show]);

  const announce = useCallback((message) => {
    show('message', true, { message });
    pulse();
    timer.current = setTimeout(() => setView(scene.current), 3800);
  }, [show]);

  const value = useMemo(
    () => ({ view, movable, prefs, setPrefs, show, enterScene, leave, announce }),
    [view, movable, prefs, show, enterScene, leave, announce],
  );
  return <IslandContext.Provider value={value}>{children}</IslandContext.Provider>;
}
