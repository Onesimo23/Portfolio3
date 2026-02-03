import { GraduationCap, Award, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-primary font-display font-semibold text-sm tracking-wider uppercase">
            Formação
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">
            Educação Acadêmica
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-xl bg-card border border-border card-gradient animate-fade-up">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-10 h-10 text-primary" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-xl">
                      Licenciatura em Informática
                    </h3>
                    <p className="text-primary font-semibold">
                      Especialização em Desenvolvimento de Sistemas
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground bg-secondary px-4 py-2 rounded-full w-fit">
                    2021 - 2025
                  </span>
                </div>

                <p className="text-muted-foreground mb-6">
                  Universidade Save - Moçambique
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-sm">Destaques</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Lab. Informática I (Haskell): 17 valores</li>
                      <li>• Antropologia Cultural: 17 valores</li>
                      <li>• Prática Técnico-Profissional III: 17 valores</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-sm">Disciplinas-Chave</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Aplicações Web: 16 valores</li>
                      <li>• Arquitectura de Computadores: 16 valores</li>
                      <li>• Base de Dados II: 16 valores</li>
                    </ul>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href="/documents/certificado.pdf" target="_blank" rel="noopener noreferrer">
                    <Award className="w-4 h-4" />
                    Ver Certificado de Habilitações
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="mt-8 p-6 rounded-xl bg-card border border-border card-gradient animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="font-display font-semibold text-lg mb-4">Idiomas</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="font-semibold">Português</p>
                <p className="text-sm text-muted-foreground">Nativo</p>
                <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "100%" }} />
                </div>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="font-semibold">Changana</p>
                <p className="text-sm text-muted-foreground">Fluente</p>
                <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "90%" }} />
                </div>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="font-semibold">Inglês</p>
                <p className="text-sm text-muted-foreground">Intermediário</p>
                <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "60%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;