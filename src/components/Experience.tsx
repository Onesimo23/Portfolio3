import { Briefcase, GraduationCap, Users, Monitor } from "lucide-react";

const experiences = [
  {
    title: "Engenheiro de Software | Desenvolvedor Full Stack",
    company: "Danglo and Prieto",
    period: "2025 - Presente",
    icon: Briefcase,
    description: [
      "Desenvolvimento de software: atuação no ciclo completo (codificação, testes e implantação)",
      "Suporte técnico nível 2/3: resolução de bugs e troubleshooting diretamente no código",
      "Melhoria contínua: colaboração com a equipe para traduzir requisitos em soluções",
    ],
  },
  {
    title: "Formador | Code Like a Girl",
    company: "Vodacom & MozDevz",
    period: "2025",
    icon: Users,
    description: [
      "Formação de meninas em habilidades de programação",
      "Ensino de HTML, CSS e JavaScript",
      "Projecto financiado pela MozDevz e Vodacom Moçambique",
    ],
  },
  {
    title: "Estagiário | Desenvolvedor",
    company: "Universidade Save - DTIC",
    period: "Outubro 2024 - 2025",
    icon: Monitor,
    description: [
      "Desenvolvimento do Sistema de Helpdesk em PHP",
      "Participação no Sistema de Recursos Humanos",
      "Desenvolvimento do Sistema de Inscrições e Módulo de Gestão de Júri",
    ],
  },
  {
    title: "Monitor Universitário",
    company: "Universidade Save",
    period: "2024 - 2025",
    icon: GraduationCap,
    description: [
      "Monitoria em Arquitectura de Computadores",
      "Monitoria em Paradigmas de Programação e Laboratório de Haskell",
      "Monitoria em Redes de Computadores",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-primary font-display font-semibold text-sm tracking-wider uppercase">
            Trajetória
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">
            Experiência Profissional
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-0 md:pl-20 animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />

                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-gradient group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <exp.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg">{exp.title}</h3>
                        <p className="text-primary text-sm">{exp.company}</p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;