import { clamp, smooth } from './motion.js';

export const MOMENTS = [
  { time: '08:30', title: 'La musique reste là.', text: "Titre, pochette et commandes tiennent dans l'île. Plus besoin de chercher la bonne fenêtre pour mettre en pause.", scene: { sky: 'matin', mode: 'music', expanded: true } },
  { time: '11:05', title: 'Un message passe.', text: "L'île s'ouvre, vous lisez, elle se referme. Votre fenêtre active n'a pas bougé.", scene: { sky: 'midi', mode: 'notification', expanded: true } },
  { time: '15:00', title: 'Trente minutes au calme.', text: 'Lancez un minuteur et gardez le temps restant sous les yeux pendant que vous travaillez.', scene: { sky: 'apresMidi', mode: 'timer', expanded: true } },
  { time: '18:40', title: 'Le chargeur est branché.', text: "Niveau et charge en cours : un coup d'œil vers le haut suffit.", scene: { sky: 'soir', mode: 'battery', expanded: true } },
  { time: '23:10', title: 'Et puis, plus rien.', text: "Quand il ne se passe rien, l'île se réduit à un point et se fait oublier.", scene: { sky: 'nuit', mode: 'rest' } },
];

const minutes = (time) => { const [h, m] = time.split(':'); return h * 60 + +m; };

/** Time shown at a scroll position: it holds on each moment and runs between them. */
export function timeAt(progress) {
  const position = clamp(progress) * MOMENTS.length - 0.5;
  const i = clamp(Math.floor(position), 0, MOMENTS.length - 2);
  const run = smooth(clamp((position - i - 0.25) / 0.5));
  const from = minutes(MOMENTS[i].time);
  const total = Math.round(from + (minutes(MOMENTS[i + 1].time) - from) * run);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
