import { ExternalLink, Github, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
 {
    title: "Sistema de Inscrições UniSave",
    description: "Contribuição para o desenvolvimento do sistema utilizado actualmente para gerir as inscrições na universidade. Inclui módulo de gestão de júri.",
    tech: ["PHP", "Laravel", "MySQL", "TailwindCSS"],
    featured: true,
  },
  {
    title: "Sistema de Helpdesk",
    description: "Sistema desenvolvido em PHP para melhorar o atendimento ao cliente na Universidade Save. Permite gestão de tickets, acompanhamento de solicitações e relatórios.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    featured: true,
  },
  {
    title: "Sistema de Recursos Humanos",
    description: "Participação na equipa de desenvolvimento do sistema de RH da UniSave. Gestão de funcionários, folhas de pagamento e relatórios.",
    tech: ["PHP", "Laravel", "Livewire", "MySQL"],
    featured: false,
  },
  {
    title: "Módulo de Gestão de Júri",
    description: "Desenvolvimento do módulo de gestão de júri, parte integrante do sistema de inscrições da UniSave. Atribuição e gestão de bancas examinadoras.",
    tech: ["PHP", "Laravel", "MySQL", "TallStackUI"],
    featured: false,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-primary font-display font-semibold text-sm tracking-wider uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">
            Projetos em Destaque
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Soluções desenvolvidas para resolver problemas reais em ambiente acadêmico e empresarial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-gradient animate-fade-up ${
                project.featured ? "md:row-span-1" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Layers className="w-6 h-6" />
                </div>
                {project.featured && (
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/20 text-primary">
                    Destaque
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="gap-2" disabled>
                  <Github className="w-4 h-4" />
                  Código
                </Button>
                <Button variant="outline" size="sm" className="gap-2" disabled>
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <Button variant="outline" size="lg" className="gap-2 font-display" asChild>
            <a href="https://github.com/Onesimo23/" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5" />
              Ver mais no GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
