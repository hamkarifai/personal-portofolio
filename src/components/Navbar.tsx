import { useState, useEffect } from "react";
import { Menu, X, Terminal, Github, Linkedin, Mail } from "lucide-react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "// home", href: "#home" },
    { name: "// about", href: "#about" },
    { name: "// skills", href: "#skills" },
    { name: "// projects", href: "#projects" },
    { name: "// contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-4 border-b shadow-sm backdrop-blur-md bg-background/80 border-muted-foreground/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container flex justify-between items-center px-6 mx-auto">
        <a href="#" className="flex gap-2 items-center group">
          <div className="p-2 rounded-lg transition-colors bg-primary/10 group-hover:bg-primary/20">
            <Terminal className="text-primary" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight font-heading">
            hamka<span className="text-primary">rifaii</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden gap-8 items-center md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-sm transition-colors text-muted-foreground hover:text-primary"
            >
              {link.name}
            </a>
          ))}
          <div className="mx-2 w-px h-6 bg-muted-foreground/20"></div>
          <div className="flex gap-4 items-center">
            <a
              href="https://github.com/hamkarifai"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors text-muted-foreground hover:text-foreground"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammadhamka/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors text-muted-foreground hover:text-foreground"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:hamkarifai49@gmail.com"
              className="transition-colors text-muted-foreground hover:text-foreground"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-muted-foreground hover:text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="flex absolute right-0 left-0 top-full flex-col gap-4 p-6 border-b shadow-2xl md:hidden bg-background border-muted-foreground/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block py-2 font-mono text-lg text-muted-foreground hover:text-primary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-6 items-center pt-4 mt-4 border-t border-muted-foreground/10">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:hamkarifai49@gmail.com"
              className="text-muted-foreground hover:text-foreground"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
