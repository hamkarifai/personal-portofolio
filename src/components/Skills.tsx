import { Layers, Database, Wrench, Terminal } from "lucide-react";

const SkillCategory = ({
  icon: Icon,
  title,
  skills,
}: {
  icon: any;
  title: string;
  skills: string[];
}) => (
  <div className="border border-muted-foreground/10 rounded-xl p-6 bg-surface hover:bg-white hover:shadow-lg transition-all duration-300">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-lg bg-primary/10">
        <Icon size={20} className="text-primary" />
      </div>
      <h3 className="font-heading font-bold text-lg text-foreground">
        {title}
      </h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1 rounded-md bg-transparent border border-muted-foreground/20 text-sm font-mono text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export const Skills = () => {
  const skillCategories = [
    {
      icon: Layers,
      title: "Frontend",
      skills: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "Vue.js",
        "Three.js",
      ],
    },
    {
      icon: Database,
      title: "Backend",
      skills: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "MongoDB",
        "Go",
        "Redis",
        "GraphQL",
      ],
    },
    {
      icon: Wrench,
      title: "Tools & DevOps",
      skills: ["Git", "Docker", "AWS", "CI/CD", "Linux", "Nginx", "Vite"],
    },
    {
      icon: Terminal,
      title: "Others",
      skills: [
        "System Design",
        "Agile",
        "UI/UX",
        "Web3",
        "Testing (Jest/Cypress)",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            <span className="text-primary">02.</span> Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            My technical stack and tools of choice. I always pick the right tool
            for the job.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCategory key={index} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
};
