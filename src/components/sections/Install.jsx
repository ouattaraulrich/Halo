import { RELEASE } from '../../lib/release';
import Title from '../Title';
import { useIsland } from '../island/IslandContext';

const STEPS = [
  { title: 'Téléchargez', text: `Le fichier ${RELEASE.file} pèse ${RELEASE.size}.` },
  { title: 'Ouvrez le fichier', text: "L'installateur n'est pas encore signé : Windows peut vous demander une confirmation." },
  { title: "Suivez l'assistant", text: "À la fin, l'île apparaît en haut de votre écran." },
];

const FACTS = [
  ['Prix', 'Gratuit'],
  ['Version', RELEASE.version],
  ['Systèmes', 'Windows 10 et\u00a011'],
  ['Linux', 'En préparation'],
];

const REQUIREMENTS = [
  ['Processeur', '64\u00a0bits'],
  ['Mémoire', '4\u00a0Go'],
  ['Espace libre', '250\u00a0Mo'],
  ['Internet', 'Facultatif'],
];

const Facts = ({ items, className = '' }) => (
  <dl className={`grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 ${className}`}>
    {items.map(([term, value]) => (
      <div key={term}>
        <dt className="text-small">{term}</dt>
        <dd className="mt-1 text-[clamp(1.2rem,1.9vw,1.75rem)] font-semibold leading-tight tracking-tight">{value}</dd>
      </div>
    ))}
  </dl>
);

export default function Install() {
  const { announce } = useIsland();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(RELEASE.sha256);
      announce('Empreinte copiée');
    } catch {
      announce('Copie bloquée par le navigateur');
    }
  };

  return (
    <section id="installation" data-scene="install" className="px-gutter py-section">
      <Title lines={['Installée en', 'trois gestes.']} />
      <ol className="mt-[clamp(3rem,8vh,5rem)] grid gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <span className="grid h-11 w-[4.5rem] place-items-center rounded-full bg-black text-[1.0625rem] font-semibold text-white" aria-hidden="true">{i + 1}</span>
            <h3 className="mt-6 text-heading font-semibold">{step.title}</h3>
            <p className="mt-2 max-w-[24rem] text-lead">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-[clamp(4rem,11vh,7rem)] rounded-[2rem] bg-chip p-[clamp(1.5rem,3.4vw,3.25rem)]">
        <Facts items={FACTS} />
        <h3 className="mt-14 text-heading font-semibold">Configuration requise</h3>
        <p className="mt-2 max-w-[44rem] text-lead">Windows 11, ou Windows 10 à partir de la version 2004 (mai 2020). Rien d'autre à installer, et pas besoin des droits administrateur.</p>
        <Facts items={REQUIREMENTS} className="mt-8" />
        <div className="mt-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-small">Empreinte SHA-256, pour vérifier que votre fichier est bien l'original</p>
            <code className="mt-1 block break-all font-sans text-[1rem] font-medium">{RELEASE.sha256}</code>
          </div>
          <button type="button" onClick={copy} className="btn btn-solid shrink-0">Copier l'empreinte</button>
        </div>
      </div>
    </section>
  );
}
