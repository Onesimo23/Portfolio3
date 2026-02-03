import { Code, Database, Server, Cloud, GitBranch, Layers } from "lucide-react";

const skillCategories = [
  {
    title: "Linguagens de Programação",
    icon: Code,
    skills: ["PHP", "JavaScript", "TypeScript", "Python", "Java", "Kotlin", "Haskell"],
  },
  {
    title: "Frameworks & Bibliotecas",
    icon: Layers,
    skills: ["Laravel", "React Native Expo", "Angular", "TailwindCSS", "Livewire", "Quasar", "TallStackUI"],
  },
  {
    title: "Bases de Dados",
    icon: Database,
    skills: ["MySQL", "SQL Server", "SQLite", "PostgreSQL"],
  },
  {
    title: "Administração de Sistemas",
    icon: Server,
    skills: ["Windows Server", "Active Directory", "Office 365", "Linux"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["Azure", "AWS", "Docker", "CI/CD"],
  },
  {
    title: "Ferramentas & Metodologias",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Scrum", "Blockchain"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-background" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-primary font-display font-semibold text-sm tracking-wider uppercase">
            Competências
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">
            Tecnologias & Skills
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Domínio em diversas tecnologias modernas para desenvolvimento web, mobile e administração de sistemas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-gradient animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground border border-border hover:border-primary/50 hover:bg-primary/10 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;