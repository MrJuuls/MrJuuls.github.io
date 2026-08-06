'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

interface Project {
  naam: string;
  type: 'school' | 'personal';
  tag: string;
  beschrijving: string;
  highlight: string;
  afbeeldingen?: string[];
}

/* Volgorde bepaalt de roadmap van boven naar beneden: meest recente werk
   bovenaan. Oneven projecten (1e, 3e, ...) krijgen de media links, even
   projecten rechts. */
const PROJECTEN: Project[] = [
  {
    naam: 'Delta7',
    type: 'personal',
    tag: 'Horror · Unreal Engine · Blueprints',
    beschrijving:
      'Horror game set on an abandoned oil rig in the middle of the sea. Built in Unreal with Blueprints.',
    highlight: 'Atmospheric horror in Unreal Engine',
    afbeeldingen: [],
  },
  {
    naam: 'Stargazer',
    type: 'personal',
    tag: 'Educational · Unity · C#',
    beschrijving:
      'Educational exploration game about the solar system, built on real star data.',
    highlight: 'Real-time star data via external API',
    afbeeldingen: [
      '/Projects/Stargazer1.png',
      '/Projects/Stargazer2.png',
      '/Projects/Stargazer3.png',
    ],
  },
  {
    naam: 'Mistland VR',
    type: 'school',
    tag: 'VR · Unity · C# · Immersive Tech',
    beschrijving:
      'VR exploration game with a procedural world. Built during the Immersive Tech minor.',
    highlight: 'Procedural world + heartbeat and breathing sensor',
    afbeeldingen: ['/Projects/MistlandVR1.png', '/Projects/MistlandVR2.png'],
  },
  {
    naam: 'Silent Prey',
    type: 'school',
    tag: 'Horror · Unity · C#',
    beschrijving:
      'My first Unity game. A horror experience with an enemy that actually behaves.',
    highlight: 'Boss state machine + simple level builder',
    afbeeldingen: [
      '/Projects/SilentPrey1.png',
      '/Projects/SilentPrey2.png',
      '/Projects/SilentPrey3.png',
    ],
  },
  {
    naam: 'War of Scrummia',
    type: 'school',
    tag: 'Turn-based · MonoGame · C# · Node.js',
    beschrijving:
      '1v1 multiplayer turn-based strategy game with a dedicated Node.js server.',
    highlight: 'Server-side multiplayer via Node.js',
    afbeeldingen: [
      '/Projects/WarOfScrummia1.png',
      '/Projects/WarOfScrummia2.png',
      '/Projects/WarOfScrummia3.png',
    ],
  },
  {
    naam: 'Bullet Hell',
    type: 'school',
    tag: 'Bullet Hell · MonoGame · C#',
    beschrijving:
      '2D shooter with procedurally generated bullet patterns. Every fight plays differently.',
    highlight: 'Procedural bullet pattern engine',
    afbeeldingen: ['/Projects/BulletHell1.png', '/Projects/BulletHell2.png'],
  },
  {
    naam: 'Little Knight Leopolt',
    type: 'school',
    tag: 'Platformer · JavaScript · SQL',
    beschrijving:
      '2D platformer with an SQL leaderboard for high scores. My first complete game.',
    highlight: 'SQL leaderboard with live rankings',
    afbeeldingen: ['/Projects/LittleKnight1.png'],
  },
];

/* De gouden tijdlijn groeit mee met de scrollpositie: scaleY loopt van 0 naar 1
   naarmate de sectie door het midden van de viewport zakt. Bij reduced motion
   staat de lijn direct vol, zonder scroll-listener. */
function useTijdlijnGroei() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lijnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const lijn = lijnRef.current;
    if (!wrapper || !lijn) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lijn.style.transform = 'scaleY(1)';
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight;
      const voortgang = (vh * 0.5 - rect.top) / rect.height;
      const begrensd = Math.max(0, Math.min(1, voortgang));
      lijn.style.transform = `scaleY(${begrensd})`;
    };
    const opScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', opScroll, { passive: true });
    window.addEventListener('resize', opScroll);
    return () => {
      window.removeEventListener('scroll', opScroll);
      window.removeEventListener('resize', opScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { wrapperRef, lijnRef };
}

/* Zet zichtbaar op true zodra het element in beeld komt, eenmalig. */
function useInBeeld() {
  const ref = useRef<HTMLDivElement>(null);
  const [zichtbaar, setZichtbaar] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setZichtbaar(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setZichtbaar(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -12% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, zichtbaar };
}

/* Handmatige beeldcarrousel voor projecten zonder gameplayvideo. Toont een
   beeld tegelijk, met pijlen en stippen. Geen autoplay: alleen de gebruiker
   navigeert (klik, stippen of pijltjestoetsen bij focus). Bij reduced motion
   wisselt het beeld direct, zonder overgang. */
function Carrousel({ afbeeldingen, naam }: { afbeeldingen: string[]; naam: string }) {
  const [huidige, setHuidige] = useState(0);
  const aantal = afbeeldingen.length;
  const meerdere = aantal > 1;

  const naar = (index: number) => setHuidige((index + aantal) % aantal);

  const opToets = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!meerdere) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      naar(huidige - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      naar(huidige + 1);
    }
  };

  return (
    <div
      className="group relative h-full w-full"
      role="group"
      aria-roledescription="carrousel"
      aria-label={`${naam} afbeeldingen`}
      tabIndex={0}
      onKeyDown={opToets}
    >
      {/* De beelden liggen gestapeld; alleen het huidige is zichtbaar. De
          overgang zit achter motion-safe, dus reduced motion wisselt direct. */}
      {afbeeldingen.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${naam} beeld ${i + 1} van ${aantal}`}
          loading="lazy"
          aria-hidden={i !== huidige}
          className={`absolute inset-0 h-full w-full object-contain motion-safe:transition-opacity motion-safe:duration-300 ${
            i === huidige ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {meerdere && (
        <>
          <button
            type="button"
            onClick={() => naar(huidige - 1)}
            aria-label="Vorige beeld"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded bg-black text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => naar(huidige + 1)}
            aria-label="Volgende beeld"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded bg-black text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
            {afbeeldingen.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => naar(i)}
                aria-label={`Ga naar beeld ${i + 1}`}
                aria-current={i === huidige}
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  i === huidige ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function MediaVlak({ project }: { project: Project }) {
  const heeftAfbeeldingen = !!project.afbeeldingen && project.afbeeldingen.length > 0;

  return (
    <div className="aspect-video w-full overflow-hidden rounded border-[0.5px] border-border bg-black">
      {heeftAfbeeldingen ? (
        <Carrousel afbeeldingen={project.afbeeldingen!} naam={project.naam} />
      ) : (
        <div className="flex h-full w-full items-center justify-center px-4">
          <span className="text-center text-lg font-semibold tracking-tight text-gold">
            {project.naam}
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectRij({ project, index }: { project: Project; index: number }) {
  const { ref, zichtbaar } = useInBeeld();
  const mediaLinks = index % 2 === 0;

  /* Elk element schuift in vanaf zijn eigen buitenrand naar het midden. Alle
     animatieklassen zitten achter motion-safe, dus bij reduced motion is het
     blok gewoon direct zichtbaar zonder transform. */
  const basis =
    'motion-safe:transition motion-safe:duration-500 motion-safe:ease-out';
  const zichtbaarKlasse = 'motion-safe:translate-x-0 motion-safe:opacity-100';
  const mediaVerborgen = `motion-safe:opacity-0 ${
    mediaLinks ? 'motion-safe:-translate-x-10' : 'motion-safe:translate-x-10'
  }`;
  const tekstVerborgen = `motion-safe:opacity-0 ${
    mediaLinks ? 'motion-safe:translate-x-10' : 'motion-safe:-translate-x-10'
  }`;

  return (
    <div
      ref={ref}
      className="relative grid gap-8 md:grid-cols-2 md:items-center md:gap-16"
    >
      {/* Gouden tijdlijn-dot, gecentreerd op de lijn */}
      <span
        className="absolute left-1/2 top-1/2 z-10 hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold md:block"
        aria-hidden="true"
      />

      {/* Media */}
      <div
        className={`${mediaLinks ? 'md:order-1' : 'md:order-2'} ${basis} ${
          zichtbaar ? zichtbaarKlasse : mediaVerborgen
        }`}
      >
        <MediaVlak project={project} />
      </div>

      {/* Tekst */}
      <div
        className={`${mediaLinks ? 'md:order-2' : 'md:order-1'} ${basis} ${
          zichtbaar ? zichtbaarKlasse : tekstVerborgen
        }`}
      >
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-text">
          {project.naam}
        </h3>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-gold">
          {project.tag}
        </p>
        {/* School- of persoonlijk project: pill zonder vulling, goud voor eigen
            werk, muted wit voor schoolopdrachten. */}
        <span
          className={`mt-3 inline-block rounded border-[0.5px] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] ${
            project.type === 'personal'
              ? 'border-gold text-gold'
              : 'border-text-muted text-text-muted'
          }`}
        >
          {project.type === 'personal' ? 'Personal project' : 'School project'}
        </span>
        <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted">
          Highlight
        </p>
        <p className="mt-1 text-[13px] font-medium text-gold">
          {project.highlight}
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-text-muted">
          {project.beschrijving}
        </p>
      </div>
    </div>
  );
}

export default function StudiosRoadmap() {
  const { wrapperRef, lijnRef } = useTijdlijnGroei();

  return (
    <div ref={wrapperRef} className="relative flex flex-col gap-20 md:gap-28">
      {/* Verticale tijdlijn, 1px, gecentreerd, groeit met de scroll */}
      <div
        className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 md:block"
        aria-hidden="true"
      >
        <div
          ref={lijnRef}
          className="h-full w-full origin-top bg-gold"
          style={{ transform: 'scaleY(0)' }}
        />
      </div>

      {PROJECTEN.map((project, index) => (
        <ProjectRij key={project.naam} project={project} index={index} />
      ))}
    </div>
  );
}
