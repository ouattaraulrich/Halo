import EventButton from '../EventButton';
import Title from '../Title';

const ALERTS = [
  { mode: 'alarm', label: 'Une tâche à heure fixe', text: "Donnez une date et une heure à une tâche. Le moment venu, l'île s'ouvre, sonne et reste là jusqu'à ce que vous l'arrêtiez. PC éteint ? Elle sonne à votre retour." },
  { mode: 'update', label: 'Une mise à jour', text: "Halo cherche une nouvelle version chaque jour et vous prévient. Un clic, et il se rouvre à jour, avec vos réglages et vos tâches." },
];

export default function Alerts() {
  return (
    <section id="alertes" data-scene="alerts" className="flex min-h-svh flex-col justify-center gap-[clamp(3rem,8vh,5.5rem)] px-gutter pb-section pt-[12.5rem]">
      <Title className="text-title" lines={['Elle y pense', 'pour vous.']} />
      <ul className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {ALERTS.map(({ mode, label, text }) => (
          <li key={mode}>
            <EventButton mode={mode} label={label} />
            <p className="mt-2 max-w-[32rem] text-lead">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
