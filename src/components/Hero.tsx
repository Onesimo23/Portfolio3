import { Github, Linkedin, Mail, MapPin, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">Disponível para oportunidades</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Olá, eu sou{" "}
              <span className="gradient-text">José Onésimo Abel Nuvunga</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-display">
              Desenvolvedor Full Stack & Engenheiro de Software
            </p>

            <p className="text-muted-foreground max-w-lg leading-relaxed">
              Tenho interesse na área de Informática, Programação, Desenvolvimento Web e na gestão de redes.
              Pretendo alcançar um nível avançado como programador, contribuindo para projetos inovadores.
            </p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Tsalala, Matola, Maputo - Moçambique</span>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="gap-2 font-display" asChild>
                <a href="#contact">
                  <Mail className="w-4 h-4" />
                  Contactar
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 font-display" asChild>
                <a href="/documents/curriculo.pdf" target="_blank" rel="noopener noreferrer">
                  <FileText className="w-4 h-4" />
                  Download CV
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://github.com/Onesimo23/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary hover:bg-muted transition-colors border border-border hover:border-primary/50"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/joseonesimonuvunga"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary hover:bg-muted transition-colors border border-border hover:border-primary/50"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:onesimonuvunga@gmail.com"
                className="p-3 rounded-lg bg-secondary hover:bg-muted transition-colors border border-border hover:border-primary/50"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+258846909999"
                className="p-3 rounded-lg bg-secondary hover:bg-muted transition-colors border border-border hover:border-primary/50"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent rounded-full blur-2xl scale-110" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 glow-border animate-pulse-glow">
                <img
                  src={profileImage}
                  alt="José Onésimo Abel Nuvunga"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-card border border-border rounded-lg shadow-lg">
                <p className="text-sm font-display font-semibold text-primary">3+ Anos</p>
                <p className="text-xs text-muted-foreground">de experiência</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
