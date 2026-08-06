import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import StudiosRoadmap from '@/components/StudiosRoadmap';

export default function HomePage() {
  return (
    /* De wrapper schildert de donkere achtergrond (bg-bg) en vult minstens
       het scherm. */
    <div className="flex flex-col min-h-screen bg-bg">
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="px-6 pt-40 pb-24 sm:pt-48 sm:pb-28">
          <div className="mx-auto max-w-5xl">
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.05]">
              <span className="text-text">Julius</span>
              <br />
              <span className="text-gold">builds games and experiments.</span>
            </h1>
            <p className="mt-6 text-lg text-text-muted leading-relaxed max-w-xl">
              JVT Studios is my game label. From space exploration to survival
              horror and VR, I like building things you want to try out yourself.
            </p>
          </div>
        </section>

        {/* Werk, verticale roadmap met scroll-animaties */}
        <section id="werk" className="scroll-mt-24 overflow-hidden px-6 py-16 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-text-muted mb-16">
              Work
            </h2>
            <StudiosRoadmap />
          </div>
        </section>

        {/* Over */}
        <section id="over" className="scroll-mt-24 px-6 py-24 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-text-muted mb-8">
              About
            </h2>
            <div className="max-w-3xl flex flex-col gap-6 text-xl sm:text-2xl text-text leading-relaxed tracking-[-0.01em]">
              <p>
                I&apos;m Julius, a third-year Game Development student at
                the HvA and the person behind JVT Software and JVT Studios.
              </p>
              <p>
                By day I build AI agents and automations for entrepreneurs. In
                the evening I work on games, prototypes and things I just want to
                make.
              </p>
              <p>
                I&apos;m open to freelance work, collaborations and internships.
                Send me a message via LinkedIn or GitHub.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
