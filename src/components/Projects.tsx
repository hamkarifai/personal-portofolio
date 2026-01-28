import { Github, ExternalLink, Folder, ArrowRight } from "lucide-react";

const ProjectCard = ({
  title,
  description,
  tags,
  links,
  color,
}: {
  title: string;
  description: string;
  tags: string[];
  links: { github: string };
  color: string;
}) => (
  <div className="overflow-hidden relative rounded-xl border shadow-sm transition-all duration-300 group bg-surface border-muted-foreground/10 hover:border-primary/50 hover:-translate-y-2 hover:shadow-md">
    {/* Image Placeholder - keeping color gradient but cleaner */}
    <div
      className={`overflow-hidden relative w-full h-48 opacity-90 transition-opacity ${color} group-hover:opacity-100`}
    >
      <div className="absolute inset-0 bg-gradient-to-t to-transparent from-surface"></div>{" "}
      {/* Ensures smooth transition to card body */}
      <div className="absolute bottom-4 left-4 p-2 rounded-lg border backdrop-blur-md bg-black/20 border-white/10">
        <Folder className="text-white" size={24} />
      </div>
    </div>

    <div className="p-6 space-y-4">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold transition-colors font-heading group-hover:text-primary text-foreground">
          {title}
        </h3>
        <div className="flex gap-2">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full transition-colors hover:bg-muted-foreground/10"
          >
            <Github
              size={18}
              className="text-muted-foreground hover:text-foreground"
            />
          </a>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 pt-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 font-mono text-xs rounded border text-primary bg-primary/10 border-primary/20"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export const Projects = () => {
  const projects = [
    {
      title: "LogCam — Face Recognition System",
      description:
        "Developed the frontend dashboard for attendance and real-time event monitoring.",
      tags: ["React", "TypeScript", "Python", "OpenCV"],
      links: { github: "https://github.com/HSI-Boarding-School/logcam" },
      color: "bg-gradient-to-br from-purple-500 to-blue-500",
    },
    {
      title: "LMS (Learning Management System)",
      description:
        "Built frontend modules for learning features, user management, courses, and dashboard components.",
      tags: ["React", "Node.js", "Golang", "Tailwind"],
      links: { github: "https://github.com/HSI-Boarding-School/lms-client" },
      color: "bg-gradient-to-br from-emerald-400 to-teal-500",
    },
    {
      title: "UNLUPA - FSRS App",
      description:
        "Implemented a scalable frontend architecture for an FSRS learning platform, including auth flows, dashboards, and review logic.",
      tags: ["React", "TypeScript", "Golang", "Tailwind"],
      links: { github: "https://github.com/hamkarifai/unlupa-client" },
      color: "bg-gradient-to-br from-orange-400 to-red-500",
    },
  ];

  return (
    <section id="projects" className="relative py-20 bg-background">
      <div className="container px-6 mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="mb-4 text-3xl font-bold md:text-5xl font-heading">
              <span className="text-primary">03.</span> Featured Projects
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              A selection of projects I've worked on recently.
            </p>
          </div>
          <a
            href="#"
            className="hidden gap-2 items-center font-mono font-medium transition-colors md:flex text-primary hover:text-primary/80"
          >
            View All Archive <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a
            href="#"
            className="inline-flex gap-2 items-center font-mono font-medium transition-colors text-primary hover:text-primary/80"
          >
            View All Archive <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
