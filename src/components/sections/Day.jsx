import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOMENTS, timeAt } from '../../lib/day';
import { useIsland } from '../island/IslandContext';

export default function Day() {
  const ref = useRef(null);
  const clockRef = useRef(null);
  const [active, setActive] = useState(0);
  const [inside, setInside] = useState(false);
  const { enterScene } = useIsland();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        clockRef.current.textContent = timeAt(progress);
        setActive(Math.min(MOMENTS.length - 1, Math.floor(progress * MOMENTS.length)));
      },
    });
    const presence = ScrollTrigger.create({
      trigger: ref.current, start: 'top 45%', end: 'bottom 55%', onToggle: ({ isActive }) => setInside(isActive),
    });
    return () => { trigger.kill(); presence.kill(); };
  }, []);

  useEffect(() => {
    if (inside) enterScene(MOMENTS[active].scene);
  }, [inside, active, enterScene]);

  return (
    <section ref={ref} id="journee" data-stage aria-label="Une journée avec Halo" className="relative" style={{ height: `${MOMENTS.length * 85 + 100}vh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-end overflow-hidden px-gutter pb-[max(2rem,6vh)]">
        <p ref={clockRef} aria-hidden="true" className="mb-3 text-heading font-medium">08:30</p>
        <div className="grid">
          {MOMENTS.map((moment, i) => (
            <article key={moment.time} className="moment" data-active={i === active}>
              <h2 className="text-title font-bold [text-wrap:balance] lg:whitespace-nowrap" style={{ fontStretch: '112%' }}>
                <time className="sr-only">{moment.time}</time> {moment.title}
              </h2>
              <p className="mt-4 max-w-[36rem] text-lead [text-wrap:pretty]">{moment.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
