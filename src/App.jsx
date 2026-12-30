import { useRef } from 'react';
import Navbar from './components/Navbar';
import Sky from './components/Sky';
import Island from './components/island/Island';
import { IslandProvider, useIsland } from './components/island/IslandContext';
import Alerts from './components/sections/Alerts';
import Closing from './components/sections/Closing';
import Day from './components/sections/Day';
import Demo from './components/sections/Demo';
import Handy from './components/sections/Handy';
import Hero from './components/sections/Hero';
import Install from './components/sections/Install';
import Screens from './components/sections/Screens';
import Settings from './components/sections/Settings';
import Voice from './components/sections/Voice';
import { useScenes, useSmoothScroll, useStage } from './lib/useScroll';

function Page() {
  const islandRef = useRef(null);
  const stageRef = useRef(null);
  const { enterScene } = useIsland();

  useSmoothScroll();
  useScenes(enterScene);
  useStage(stageRef);

  return (
    <>
      <a href="#contenu" className="btn btn-solid fixed left-3 top-3 z-[60] -translate-y-24 focus:translate-y-0">Aller au contenu</a>
      <Sky islandRef={islandRef} />
      <Navbar />
      <div ref={stageRef} className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center">
        <Island ref={islandRef} />
      </div>
      <div id="haut" />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero />
        <Day />
        <Demo />
        <Settings />
        <Screens />
        <Handy />
        <Voice />
        <Alerts />
        <Install />
        <Closing />
      </main>
    </>
  );
}

export default function App() {
  return (
    <IslandProvider>
      <Page />
    </IslandProvider>
  );
}
