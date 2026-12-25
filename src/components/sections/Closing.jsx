import { NAV_LINKS } from '../../lib/nav';
import { RELEASE } from '../../lib/release';
import Title from '../Title';

/** The island comes down one last time and becomes the download button itself. */
export default function Closing() {
  return (
    <section data-stage="end" data-scene="closing" className="flex min-h-[112svh] flex-col justify-end px-gutter pb-6 pt-section">
      <Title className="text-[min(11.6vw,22vh)] leading-[0.92] tracking-[-0.035em]" lines={['Demain,', 'levez les yeux.']} />
      <footer className="mt-[clamp(2.5rem,7vh,4.5rem)] flex flex-col gap-4 text-small md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Halo Project. Version {RELEASE.version} pour Windows 10 et 11.</p>
        <nav aria-label="Pied de page" className="-mx-2 flex flex-wrap">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="flex min-h-[2.75rem] items-center px-2 font-medium underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">{link.label}</a>
          ))}
        </nav>
      </footer>
    </section>
  );
}
