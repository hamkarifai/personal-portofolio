import { Mail } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="relative py-20 bg-surface/30">
      <div className="container px-6 mx-auto max-w-4xl text-center">
        <div className="mb-12 space-y-6">
          <p className="font-mono font-medium text-primary">04. What's Next?</p>
          <h2 className="text-4xl font-bold md:text-6xl font-heading text-foreground">
            Get In Touch
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I'm currently looking for new opportunities, my inbox is always
            open. Whether you have a question or just want to say hi, I'll try
            my best to get back to you!
          </p>
        </div>

        <div className="flex gap-6 justify-center mb-16">
          <a
            href="mailto:hamkarifai49@gmail.com"
            className="flex gap-2 items-center px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all bg-primary text-background hover:bg-primary/90 hover:shadow-xl hover:-translate-y-1"
          >
            <Mail size={20} />
            Say Hello
          </a>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-8 border-t bg-background border-muted-foreground/10">
      <div className="container px-6 mx-auto text-center">
        <p className="font-mono text-sm text-muted-foreground">
          Designed & Built by{" "}
          <span className="font-medium text-primary">Hamka Rifaii</span>.
        </p>
        <div className="mt-2 text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
};
