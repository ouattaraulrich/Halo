import { useEffect } from 'react';
import { sky } from '../../lib/sky';
import Title from '../Title';
import { DEFAULT_PREFS, useIsland } from '../island/IslandContext';

const CONTROLS = [
  { key: 'width', label: 'Largeur', min: 70, max: 150 },
  { key: 'radius', label: 'Arrondi', min: 15, max: 100 },
  { key: 'halo', label: 'Halo lumineux', min: 0, max: 200 },
];

export default function Settings() {
  const { prefs, setPrefs } = useIsland();
  const changed = CONTROLS.some(({ key }) => prefs[key] !== DEFAULT_PREFS[key]);

  useEffect(() => { sky.halo = prefs.halo / 100; }, [prefs.halo]);

  return (
    <section id="reglages" data-stage data-scene="settings" className="relative h-[190vh]">
      <div className="sticky top-0 flex h-svh flex-col justify-end px-gutter pb-[max(2rem,7vh)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Title className="text-title lg:col-span-7" lines={['Réglez-la', 'à votre goût.']} />
          <div className="lg:col-span-5">
            {CONTROLS.map(({ key, label, min, max }) => (
              <label key={key} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-3 sm:grid-cols-[8.5rem_1fr_3.5rem] sm:gap-4 text-[1.0625rem] font-medium">
                {label}
                <input
                  type="range" className="range" min={min} max={max} value={prefs[key]}
                  style={{ '--v': `${((prefs[key] - min) / (max - min)) * 100}%` }}
                  onChange={(event) => setPrefs({ ...prefs, [key]: +event.target.value })}
                />
                <output className="text-right text-soft">{prefs[key]}{'\u00a0'}%</output>
              </label>
            ))}
            <button type="button" disabled={!changed} onClick={() => setPrefs(DEFAULT_PREFS)} className="mt-2 min-h-[2.75rem] font-semibold underline decoration-1 underline-offset-4 transition-opacity disabled:opacity-0">
              Revenir aux réglages d'origine
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
