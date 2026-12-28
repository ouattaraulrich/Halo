import EventButton from '../EventButton';
import Title from '../Title';

const FEATURES = [
  { mode: 'move', label: "Déplacer l'île", text: "Elle cache quelque chose ? Attrapez-la et posez-la ailleurs. Cinq secondes plus tard, elle revient à sa place. Essayez avec celle de cette page." },
  { mode: 'image', label: 'Retrouver une capture', text: "Vos captures d'écran et vos images copiées restent dans l'onglet Presse-papiers. Un clic, et vous pouvez les coller. Halo garde les cinq dernières jusqu'à sa fermeture, sans rien écrire sur le disque." },
];

export default function Handy() {
  return (
    <section id="gestes" data-scene="handy" className="flex min-h-svh flex-col justify-center gap-[clamp(3rem,8vh,5.5rem)] px-gutter pb-section pt-[12.5rem]">
      <Title className="text-title" lines={['Elle se pousse,', 'elle retient.']} />
      <ul className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {FEATURES.map(({ mode, label, text }) => (
          <li key={mode}>
            <EventButton mode={mode} label={label} />
            <p className="mt-2 max-w-[32rem] text-lead">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
