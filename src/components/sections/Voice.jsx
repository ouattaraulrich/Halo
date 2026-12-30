import EventButton from '../EventButton';
import Title from '../Title';

export default function Voice() {
  return (
    <section id="voix" data-scene="voice" className="flex min-h-svh flex-col justify-center gap-[clamp(3rem,8vh,5.5rem)] px-gutter pb-section pt-[12.5rem]">
      <Title className="text-title" lines={['Parlez-lui,', 'si vous voulez.']} />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <EventButton mode="voice" label="Dire « Hey Halo »" />
          <p className="mt-2 max-w-[32rem] text-lead">Puis votre demande, en français : « mets un minuteur de 5&nbsp;minutes », « ouvre WhatsApp », « ferme les deux premiers onglets YouTube ».</p>
        </div>
        <div>
          <h3 className="flex min-h-[3.5rem] items-center py-2 text-heading font-semibold">C'est facultatif</h3>
          <p className="mt-2 max-w-[32rem] text-lead">La voix est éteinte à l'installation, et Halo marche très bien sans elle. Pour l'essayer, allumez-la dans Réglages &gt; Voix : Halo télécharge alors 530&nbsp;Mo, une seule fois.</p>
          <p className="mt-4 max-w-[32rem] text-lead">Le micro reste allumé tant qu'elle est active. Votre voix est comprise sur votre PC, et aucun son n'est gardé.</p>
        </div>
      </div>
    </section>
  );
}
