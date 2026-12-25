import { Download, Share } from 'lucide-react';
import { RELEASE } from '../lib/release';
import { useIsland } from './island/IslandContext';

// iPadOS presents itself as a Mac, hence the touch check.
const onMobile = /Android|iPhone|iPad|Mobile/.test(navigator.userAgent)
  || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/** Downloads the installer; on a phone, where an .exe is useless, sends the page to the PC instead. */
export default function DownloadButton({ className = '', short = false }) {
  const { announce } = useIsland();

  if (onMobile) {
    const send = async () => {
      const url = window.location.origin;
      try {
        if (navigator.share) {
          await navigator.share({ title: 'Halo pour Windows', url });
        } else {
          await navigator.clipboard.writeText(url);
          announce('Lien copié');
        }
      } catch (error) {
        if (error.name !== 'AbortError') announce(`Ouvrez ${window.location.host} sur votre PC`);
      }
    };
    return (
      <button type="button" onClick={send} className={`btn btn-solid ${className}`}>
        <Share size={18} aria-hidden="true" />{short ? 'Envoyer' : "M'envoyer le lien sur PC"}
      </button>
    );
  }
  return (
    <a href={RELEASE.url} onClick={() => announce('Téléchargement lancé')} className={`btn btn-solid ${className}`}>
      <Download size={18} aria-hidden="true" />{short ? 'Télécharger' : 'Télécharger pour Windows'}
    </a>
  );
}
