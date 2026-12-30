import { useEffect, useState } from 'react';
import {
  AlarmClock, BatteryCharging, Check, CircleArrowDown, ChevronUp, FileText, MessageCircle, Mic, Move, Pause, Play, SkipBack, SkipForward, Timer, Volume2,
} from 'lucide-react';
import DownloadButton from '../DownloadButton';
import { NAV_LINKS } from '../../lib/nav';
import { useIsland } from './IslandContext';

const TRACKS = [
  { title: 'Parhélie', artist: 'Cirrus', length: 214, art: 'linear-gradient(160deg,#6fa6d8,#f6d9bd)' },
  { title: 'Heure bleue', artist: 'Cirrus', length: 187, art: 'linear-gradient(160deg,#1b2250,#97495a)' },
  { title: 'Givre', artist: 'Cirrus', length: 243, art: 'linear-gradient(160deg,#c4d9ea,#4f7fa8)' },
];

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// The island remounts its content at each change of shape; playback and countdown must survive it.
const kept = {};
function useKept(key, initial) {
  const [value, setValue] = useState(kept[key] ?? initial);
  useEffect(() => { kept[key] = value; }, [key, value]);
  return [value, setValue];
}

function useTick(running, callback) {
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(callback, 1000);
    return () => clearInterval(id);
  });
}

function IconButton({ label, className = '', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/15 ${className}`}
      {...props}
    />
  );
}

const Collapse = () => {
  const { leave } = useIsland();
  return <IconButton label="Réduire l'île" onClick={leave}><ChevronUp size={18} /></IconButton>;
};

const Artwork = ({ track, size }) => (
  <span className="grid shrink-0 place-items-center" style={{ width: size, height: size, borderRadius: size * 0.28, background: track.art }}>
    <span className="rounded-full border-white/90" style={{ width: size * 0.46, height: size * 0.46, borderWidth: Math.max(1.5, size * 0.05) }} />
  </span>
);

const Equalizer = ({ playing }) => (
  <span className="eq flex shrink-0 items-end gap-[2.5px]" data-playing={playing} aria-hidden="true"><i /><i /><i /><i /></span>
);

function Music({ expanded }) {
  const [index, setIndex] = useKept('track', 0);
  const [playing, setPlaying] = useKept('playing', true);
  const [position, setPosition] = useKept('position', 74);
  const [volume, setVolume] = useKept('volume', 70);
  const track = TRACKS[index];

  const skip = (step) => {
    setIndex((i) => (i + step + TRACKS.length) % TRACKS.length);
    setPosition(0);
  };
  useTick(playing, () => (position + 1 >= track.length ? skip(1) : setPosition(position + 1)));

  if (!expanded) {
    return (
      <div className="flex w-full items-center gap-2.5 pl-2 pr-4">
        <Artwork track={track} size={27} />
        <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{track.title}</span>
        <Equalizer playing={playing} />
      </div>
    );
  }
  return (
    <div className="flex h-full w-full flex-col justify-between p-4 pb-2.5">
      <div className="flex items-center gap-3">
        <Artwork track={track} size={48} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold leading-tight">{track.title}</p>
          <p className="text-[13px] text-white/65">{track.artist}</p>
        </div>
        <Equalizer playing={playing} />
        <Collapse />
      </div>
      <div className="flex items-center gap-2.5 text-[12px] tabular-nums text-white/65">
        <span className="w-7">{clock(position)}</span>
        <input
          type="range" aria-label="Position dans le morceau" className="range range-mini text-white" min="0" max={track.length} value={position}
          style={{ '--v': `${(position / track.length) * 100}%` }} onChange={(e) => setPosition(+e.target.value)}
        />
        <span className="w-7 text-right">{clock(track.length)}</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="-ml-2 flex items-center gap-1">
          <IconButton label="Morceau précédent" onClick={() => skip(-1)}><SkipBack size={17} fill="currentColor" /></IconButton>
          <IconButton label={playing ? 'Mettre en pause' : 'Lire'} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={20} fill="currentColor" strokeWidth={0} /> : <Play size={20} fill="currentColor" strokeWidth={0} />}
          </IconButton>
          <IconButton label="Morceau suivant" onClick={() => skip(1)}><SkipForward size={17} fill="currentColor" /></IconButton>
        </div>
        <label className="flex w-28 items-center gap-2 text-white">
          <Volume2 size={16} className="shrink-0" aria-hidden="true" />
          <input
            type="range" aria-label="Volume" className="range range-mini" min="0" max="100" value={volume}
            style={{ '--v': `${volume}%` }} onChange={(e) => setVolume(+e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}

function Notification({ expanded }) {
  const avatar = (size) => (
    <span className="grid shrink-0 place-items-center rounded-full bg-[#f3c48c] text-ink" style={{ width: size, height: size }}>
      <MessageCircle size={size * 0.52} strokeWidth={2.2} />
    </span>
  );
  if (!expanded) {
    return (
      <div className="flex w-full items-center gap-2.5 pl-2 pr-4 text-[13px]">
        {avatar(28)}
        <span className="truncate"><b className="font-semibold">Léa</b> On déjeune à 13 h ?</span>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full items-center gap-3.5 px-4">
      {avatar(48)}
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline justify-between text-[15px] font-semibold">Léa <span className="text-[12px] font-normal text-white/65">maintenant</span></p>
        <p className="mt-0.5 text-[14px] leading-snug text-white/85">On déjeune à 13 h ? J'ai réservé en terrasse.</p>
      </div>
      <Collapse />
    </div>
  );
}

function Countdown({ expanded }) {
  const [left, setLeft] = useKept('left', 30 * 60);
  const [running, setRunning] = useKept('running', true);
  useTick(running && left > 0, () => setLeft(left - 1));

  if (!expanded) {
    return (
      <div className="flex w-full items-center justify-between px-4 text-[13px] font-medium">
        <Timer size={17} className="text-[#f3c48c]" /><span className="tabular-nums">{clock(left)}</span>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-between gap-2 pl-[clamp(1rem,6vw,1.5rem)] pr-[clamp(0.5rem,4vw,1rem)]">
      <span className="text-[clamp(38px,12vw,46px)] font-semibold tabular-nums leading-none tracking-tight" style={{ fontStretch: '88%' }} role="timer">{clock(left)}</span>
      <div className="flex items-center gap-1.5">
        <button type="button" className="h-9 whitespace-nowrap rounded-full bg-white/15 px-3.5 text-[13px] font-semibold transition-colors hover:bg-white/25" onClick={() => setLeft(left + 300)}>+ 5 min</button>
        <IconButton label={running ? 'Suspendre le minuteur' : 'Reprendre le minuteur'} className="bg-[#f3c48c] !text-ink hover:!bg-white" onClick={() => setRunning(!running)}>
          {running ? <Pause size={17} fill="currentColor" strokeWidth={0} /> : <Play size={17} fill="currentColor" strokeWidth={0} />}
        </IconButton>
        <Collapse />
      </div>
    </div>
  );
}

function Battery({ expanded }) {
  if (!expanded) {
    return (
      <div className="flex w-full items-center justify-between px-4 text-[13px] font-medium">
        <span className="flex items-center gap-2"><BatteryCharging size={18} className="text-[#8fe0b0]" />En charge</span>
        <span className="tabular-nums">88 %</span>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 px-5">
      <div className="flex items-center justify-between text-[15px] font-semibold">
        <span>En charge</span><span className="flex items-center gap-1 tabular-nums">88 % <Collapse /></span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/20"><div className="h-full w-[88%] rounded-full bg-[#8fe0b0]" /></div>
    </div>
  );
}

function Rest({ expanded }) {
  const [now, setNow] = useState(() => new Date());
  useTick(expanded, () => setNow(new Date()));
  if (!expanded) return <span className="mx-auto h-2 w-2 rounded-full bg-white/80" />;
  return (
    <div className="flex h-full w-full items-center justify-between gap-4 pl-6 pr-4">
      <div>
        <p className="text-[30px] font-semibold tabular-nums leading-none">{now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
        <p className="mt-1.5 text-[13px] text-white/65">{now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>
      <Collapse />
    </div>
  );
}

function File({ expanded }) {
  const { show } = useIsland();
  if (!expanded) {
    return <div className="flex w-full items-center gap-2.5 px-4 text-[13px] font-medium"><FileText size={17} />Rapport.pdf</div>;
  }
  return (
    <div className="flex h-full w-full items-center gap-3 px-4">
      <span className="grid h-12 w-11 shrink-0 place-items-center rounded-lg bg-white text-ink"><FileText size={22} /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold">Rapport.pdf</p>
        <p className="text-[13px] text-white/65">Gardé dans l'île</p>
      </div>
      <button type="button" className="h-9 whitespace-nowrap rounded-full bg-white/15 px-3.5 text-[13px] font-semibold transition-colors hover:bg-white/25" onClick={() => show('rest')}>Retirer</button>
    </div>
  );
}

/** An icon (or a picture) and two lines, with a button when an answer is expected. */
function Alert({ expanded, icon: Icon, color, art, short, title, detail, action, onAction }) {
  const badge = (size) => art ? (
    <span className="shrink-0 rounded-[7px]" style={{ width: size * 1.4, height: size * 0.88, background: art }} />
  ) : (
    <span className="grid shrink-0 place-items-center rounded-full text-ink" style={{ width: size, height: size, background: color }}>
      <Icon size={size * 0.54} strokeWidth={2.2} />
    </span>
  );
  if (!expanded) {
    return <div className="flex w-full items-center gap-2.5 pl-2 pr-4 text-[13px] font-medium">{badge(28)}<span className="truncate">{short}</span></div>;
  }
  return (
    <div className="flex h-full w-full items-center gap-3.5 px-4">
      {badge(48)}
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-tight">{title}</p>
        <p className="mt-0.5 text-[13px] text-white/65">{detail}</p>
      </div>
      {action && <button type="button" className="h-9 whitespace-nowrap rounded-full bg-white/15 px-3.5 text-[13px] font-semibold transition-colors hover:bg-white/25" onClick={onAction}>{action}</button>}
    </div>
  );
}

function Alarm({ expanded }) {
  const { show } = useIsland();
  return (
    <Alert
      expanded={expanded} icon={AlarmClock} color="#f3c48c" short="Examen, 08:00"
      title="Examen de maths" detail="Aujourd'hui à 08:00" action="Arrêter" onAction={() => show('rest')}
    />
  );
}

function Update({ expanded }) {
  const { show } = useIsland();
  return (
    <Alert
      expanded={expanded} icon={CircleArrowDown} color="#a4c9e8" short="Mise à jour"
      title="Nouvelle version" detail="Réglages conservés" action="Installer" onAction={() => show('message', true, { message: 'Halo est à jour' })}
    />
  );
}

const Grab = ({ expanded }) => (
  <Alert expanded={expanded} icon={Move} color="#a4c9e8" short="Attrapez l'île" title="Attrapez l'île" detail="Elle revient après 5 secondes" />
);

const Listening = ({ expanded }) => (
  <Alert expanded={expanded} icon={Mic} color="#f3c48c" short="Hey Halo" title="Je vous écoute" detail="« Ouvre deux onglets YouTube »" />
);

function Picture({ expanded }) {
  const { announce } = useIsland();
  return (
    <Alert
      expanded={expanded} art="linear-gradient(#629fd6,#a4c9e8 55%,#f3c48c)" short="Capture"
      title="Image · 1920 × 1080" detail="Dans le presse-papiers" action="Copier" onAction={() => announce('Image prête à coller')}
    />
  );
}

const Drop = () => (
  <div className="m-2 grid h-[calc(100%-1rem)] w-full place-items-center rounded-[26px] border-2 border-dashed border-white/50 text-[14px] font-semibold">Déposez ici</div>
);

const Message = ({ message }) => (
  <div className="flex w-full items-center gap-3 pl-2.5 pr-5 text-[14px] font-medium">
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-ink"><Check size={17} strokeWidth={2.6} /></span>
    <span className="truncate">{message}</span>
  </div>
);

function Menu() {
  const { leave } = useIsland();
  return (
    <nav aria-label="Menu" className="flex h-full w-full flex-col p-5 pt-4">
      <div className="mb-1 flex items-center justify-between text-[13px] text-white/65">Aller à<Collapse /></div>
      {NAV_LINKS.map((link) => (
        <a key={link.href} href={link.href} onClick={leave} className="py-2 text-[22px] font-semibold leading-tight tracking-tight">{link.label}</a>
      ))}
      <DownloadButton className="mt-auto !bg-white !text-ink" />
    </nav>
  );
}

const Download = () => (
  <DownloadButton className="h-full w-full !min-h-0 !bg-black !px-4 !text-[15px] !text-white hover:!bg-[#1c2333]" />
);

/** Every state of the island: its content and its [width, height], compact then expanded. */
export const VIEWS = {
  rest: { Content: Rest, compact: [104, 34], expanded: [270, 92] },
  music: { Content: Music, compact: [212, 42], expanded: [390, 162] },
  notification: { Content: Notification, compact: [262, 44], expanded: [390, 100] },
  timer: { Content: Countdown, compact: [136, 40], expanded: [348, 96] },
  battery: { Content: Battery, compact: [196, 40], expanded: [320, 104] },
  alarm: { Content: Alarm, compact: [168, 44], expanded: [390, 92] },
  update: { Content: Update, compact: [150, 44], expanded: [390, 92] },
  move: { Content: Grab, compact: [160, 44], expanded: [320, 92] },
  voice: { Content: Listening, compact: [140, 44], expanded: [340, 92] },
  image: { Content: Picture, compact: [130, 44], expanded: [390, 92] },
  file: { Content: File, compact: [170, 42], expanded: [340, 84] },
  drop: { Content: Drop, expanded: [340, 96] },
  message: { Content: Message, expanded: [312, 50] },
  menu: { Content: Menu, expanded: [390, 468] },
  download: { Content: Download, expanded: [280, 60] },
};
