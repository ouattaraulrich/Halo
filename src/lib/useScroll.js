import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { clamp, reducedMotion, smooth } from './motion';

gsap.registerPlugin(ScrollTrigger);

const SCENES = {
  hero: { sky: 'matin', mode: 'music' },
  demo: { sky: 'nuit', mode: 'rest' },
  settings: { sky: 'nuit', mode: 'music' },
  screens: { sky: 'aube', mode: 'rest' },
  handy: { sky: 'aube', mode: 'move', expanded: true, movable: true },
  voice: { sky: 'aube', mode: 'voice', expanded: true },
  alerts: { sky: 'aube', mode: 'alarm', expanded: true },
  install: { sky: 'aube', mode: 'rest' },
  closing: { sky: 'matin', mode: 'download', expanded: true },
};

export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const lenis = new Lenis({ anchors: true, lerp: 0.12 });
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
}

/** Each `data-scene` section sets the sky and the state of the island while it is on screen. */
export function useScenes(enterScene) {
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray('[data-scene]').forEach((element) => {
        ScrollTrigger.create({
          trigger: element,
          // The final button waits until the facts above have cleared the top bar.
          start: element.dataset.stage === 'end' ? 'top 30%' : 'top 45%',
          end: element.nextElementSibling?.dataset.stage === 'end' ? 'bottom 30%' : 'bottom 45%',
          onToggle: ({ isActive }) => isActive && enterScene(SCENES[element.dataset.scene]),
        });
      });
    });
    return () => context.revert();
  }, [enterScene]);
}

/** In each `data-stage` section the island leaves the top bar and comes down, larger. */
export function useStage(ref) {
  useEffect(() => {
    const element = ref.current;
    const still = reducedMotion();
    const state = { p: 0 };
    const render = () => {
      const { innerHeight: vh } = window;
      const vw = document.documentElement.clientWidth;
      const scale = Math.max(1, Math.min(1.75, (vw - 48) / 390, (vh * 0.3) / 162));
      const y = vh * (vw < 640 ? 0.17 : 0.2);
      gsap.set(element, { y: state.p * y, scale: 1 + state.p * (scale - 1), transformOrigin: '50% 0', force3D: false });
    };
    const move = (p) => gsap.to(state, { p, duration: still ? 0 : 0.5, ease: 'power3.out', overwrite: true, onUpdate: render });

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-stage]').forEach((section) => {
        const last = section.dataset.stage === 'end';
        ScrollTrigger.create({
          trigger: section,
          start: last ? 'top 28%' : 'top 40%',
          end: last ? 'max' : 'bottom 70%',
          onUpdate: (self) => {
            const travel = window.innerHeight * 0.4;
            const into = (self.scroll() - self.start) / travel;
            const out = last ? 1 : (self.end - self.scroll()) / travel;
            const p = clamp(Math.min(into, out));
            move(still ? Math.round(p) : smooth(p));
          },
          onLeave: () => !last && move(0),
          onLeaveBack: () => move(0),
        });
      });
    });
    window.addEventListener('resize', render);
    return () => { context.revert(); window.removeEventListener('resize', render); };
  }, [ref]);
}
