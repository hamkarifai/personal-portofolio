import { Globe, Server, Cpu } from "lucide-react";

export const About = () => {
  return (
    <section
      id="about"
      className="overflow-hidden relative py-20 bg-surface/30"
    >
      <div className="container relative z-10 px-6 mx-auto">
        <div className="flex flex-col gap-16 items-start md:flex-row">
          <div className="space-y-8 md:w-1/2">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold md:text-5xl font-heading text-foreground">
                <span className="text-primary">&lt;</span>About Me{" "}
                <span className="text-primary">/&gt;</span>
              </h2>

              {/* Photo Placeholder */}
              <div className="overflow-hidden relative mb-6 w-full rounded-2xl border h-[400px] md:h-[600px] bg-muted-foreground/5 border-muted-foreground/10 group">
                <img
                  src="/Jas_Semi_Formal.jpeg"
                  alt="Muhammad Hamka Rifa'i"
                  className="absolute inset-0 -mt-4 bg-gradient-to-tr to-transparent transition-opacity duration-500 md:-mt-6 from-primary/5"
                />
                {/* Corner Accents */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary/20"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-primary/20"></div>
              </div>

              <p className="text-lg leading-relaxed text-muted-foreground">
                I'm a passionate developer who bridges the gap between design
                and engineering. I don't just write code; I craft digital
                experiences that are fast, accessible, and inclusive.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                With a background in computer science and a keen eye for
                aesthetics, I specialize in building scalable web applications
                using modern technologies.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-lg border shadow-sm transition-colors bg-surface border-muted-foreground/10 hover:border-primary/20">
                <h3 className="mb-1 text-3xl font-bold font-heading text-primary">
                  3+
                </h3>
                <p className="font-mono text-sm text-muted-foreground">
                  Years Coding
                </p>
              </div>
              <div className="p-4 rounded-lg border shadow-sm transition-colors bg-surface border-muted-foreground/10 hover:border-primary/20">
                <h3 className="mb-1 text-3xl font-bold font-heading text-secondary">
                  20+
                </h3>
                <p className="font-mono text-sm text-muted-foreground">
                  Projects Done
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:w-1/2">
            <div className="p-6 rounded-xl border transition-all bg-surface border-muted-foreground/10 hover:border-primary/20 hover:-translate-y-1 hover:shadow-md group">
              <div className="flex justify-center items-center mb-4 w-12 h-12 rounded-lg transition-colors bg-primary/10 group-hover:bg-primary/20">
                <Globe className="text-primary" size={24} />
              </div>
              <h3 className="mb-2 text-xl font-bold font-heading text-foreground">
                Frontend Development
              </h3>
              <p className="text-muted-foreground">
                Building responsive, interactive UIs with React, Tailwind, and
                Framer Motion.
              </p>
            </div>

            <div className="p-6 rounded-xl border transition-all bg-surface border-muted-foreground/10 hover:border-secondary/20 hover:-translate-y-1 hover:shadow-md group">
              <div className="flex justify-center items-center mb-4 w-12 h-12 rounded-lg transition-colors bg-secondary/10 group-hover:bg-secondary/20">
                <Server className="text-secondary" size={24} />
              </div>
              <h3 className="mb-2 text-xl font-bold font-heading text-foreground">
                Backend Development
              </h3>
              <p className="text-muted-foreground">
                Creating robust APIs and server-side logic with Node.js, Go, and
                PostgreSQL.
              </p>
            </div>

            <div className="p-6 rounded-xl border transition-all bg-surface border-muted-foreground/10 hover:border-accent/20 hover:-translate-y-1 hover:shadow-md group">
              <div className="flex justify-center items-center mb-4 w-12 h-12 rounded-lg transition-colors bg-accent/10 group-hover:bg-accent/20">
                <Cpu className="text-accent" size={24} />
              </div>
              <h3 className="mb-2 text-xl font-bold font-heading text-foreground">
                System Design
              </h3>
              <p className="text-muted-foreground">
                Architecting scalable and maintainable software solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background Grid - Dark grid lines on light bg (needs very low opacity) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] -z-0 pointer-events-none"></div>
    </section>
  );
};
