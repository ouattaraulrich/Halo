import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import DownloadButton from '../DownloadButton';
import Title from '../Title';
import { reducedMotion } from '../../lib/motion';

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    // Clears the stage before the island comes down.
    const context = gsap.context(() => {
      gsap.to('[data-leave]', {
        yPercent: -14, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: '62% top', scrub: true },
      });
    });
    return () => context.revert();
  }, []);

  return (
    <section ref={ref} data-scene="hero" className="flex min-h-svh flex-col justify-end px-gutter pb-[max(2rem,5vh)] pt-32">
      <div data-leave>
        <Title as="h1" className="text-display" lines={['Levez', 'les yeux.']} />
        <div className="mt-[max(1.75rem,4vh)] flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <p className="max-w-[34rem] text-lead">
            Halo installe une île animée en haut de votre PC Windows. Musique, messages, minuteur
            et batterie s'y affichent pendant que vous travaillez.
          </p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <DownloadButton />
            <a href="#essai" className="btn btn-quiet">Essayer ici</a>
          </div>
        </div>
      </div>
    </section>
  );
}
