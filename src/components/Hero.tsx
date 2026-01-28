import { useEffect, useState } from "react";
import { ArrowRight, Code2, Database, Layout } from "lucide-react";

export const Hero = () => {
  const [text, setText] = useState("");
  const fullText = "Frontend Developer";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText.charAt(index));
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section
      id="home"
      className="flex overflow-hidden relative justify-center items-center pt-20 min-h-screen"
    >
      {/* Background Elements */}
      <div className="overflow-hidden absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] opacity-30"></div>
      </div>

      <div className="container grid gap-12 items-center px-6 mx-auto md:grid-cols-2">
        <div className="space-y-8">
          <div className="inline-flex gap-2 items-center px-3 py-1 font-mono text-sm rounded-full border bg-primary/10 border-primary/20 text-primary animate-fade-in">
            <span className="w-2 h-2 rounded-full animate-pulse bg-primary"></span>
            Available for work
          </div>

          <div className="space-y-4">
            <p className="font-mono text-lg text-muted-foreground">
              Hello, I'm
            </p>
            <h1 className="text-5xl font-bold tracking-tight md:text-7xl font-heading">
              Hamka Rifaii
            </h1>
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary h-[1.5em]">
              {text}
              <span className="animate-blink">|</span>
            </h2>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              I build accessible, pixel-perfect, performant, and dev-centric web
              experiences. Turning complex problems into elegant code.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex gap-2 items-center px-6 py-3 font-bold rounded-lg transition-all bg-primary text-background hover:bg-primary/90"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 font-mono rounded-lg border transition-all border-muted-foreground/20 hover:bg-surface-hover"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-8 items-center pt-8 border-t border-muted-foreground/10">
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-heading">3+</span>
              <span className="text-sm text-muted-foreground">Years Exp.</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-heading">20+</span>
              <span className="text-sm text-muted-foreground">Projects</span>
            </div>
          </div>
        </div>

        {/* Visual Element / Abstraction */}
        <div className="hidden relative justify-center md:flex">
          <div className="relative w-full aspect-square max-w-[500px]">
            {/* Code Window - Keeping Dark Mode for "Terminal" Look */}
            <div className="absolute inset-0 bg-[#1e1e1e] border border-gray-800 rounded-xl shadow-2xl p-6 overflow-hidden transform rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="flex gap-2 items-center mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="space-y-2 font-mono text-sm text-gray-300">
                <div className="text-gray-500">// Portfolio.tsx</div>
                <div>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-yellow-400">Developer</span> ={" "}
                  <span className="text-purple-400">()</span>{" "}
                  <span className="text-purple-400">=&gt;</span> {"{"}
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">skills</span> ={" "}
                  <span className="text-yellow-400">
                    ['React', 'Node', 'Typescript']
                  </span>
                  ;
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">return</span> (
                </div>
                <div className="pl-8">
                  <span className="text-blue-400">&lt;div&gt;</span>
                </div>
                <div className="pl-12">
                  <span className="text-green-400">"Building the future"</span>
                </div>
                <div className="pl-8">
                  <span className="text-blue-400">&lt;/div&gt;</span>
                </div>
                <div className="pl-4">);</div>
                <div>{"}"}</div>
              </div>

              {/* Floating Icons - Adjust backgrounds to be white or keep dark concept? 
                  Let's make them white cards floating on the dark terminal for contrast, or stick to dark cards.
                  The user wants "clean minimalist". White cards on dark terminal looks messy.
                  Let's make them dark cards floating on dark terminal, with borders.
              */}
              <div className="absolute -right-4 top-20 p-3 bg-[#2d2d2d] border border-gray-700 rounded-lg shadow-xl animate-float-slow">
                <Code2 className="text-[#00dc82]" size={32} />
              </div>
              <div className="absolute -left-4 bottom-20 p-3 bg-[#2d2d2d] border border-gray-700 rounded-lg shadow-xl animate-float-medium">
                <Database className="text-[#3b82f6]" size={32} />
              </div>
              <div className="absolute right-10 bottom-10 p-3 bg-[#2d2d2d] border border-gray-700 rounded-lg shadow-xl animate-float-fast">
                <Layout className="text-[#f43f5e]" size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
