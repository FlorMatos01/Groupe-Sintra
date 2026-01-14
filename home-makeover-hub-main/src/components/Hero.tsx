import heroImage from "@/assets/hero-kitchen.jpg";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-6 pt-20">
        <div className="max-w-4xl">
          <p className="text-primary font-medium tracking-widest mb-4 animate-fade-up">
            REMODELAÇÕES DE EXCELÊNCIA
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            TRANSFORMAMOS<br />
            <span className="text-gradient">ESPAÇOS</span><br />
            EM SONHOS
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-xl mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Há mais de 15 anos a criar interiores únicos. Especialistas em cozinhas, 
            casas de banho e renovações completas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#portfolio" className="btn-primary inline-flex items-center justify-center gap-2 rounded-none">
              Ver Portfolio
              <ArrowRight size={18} />
            </a>
            <a href="#contacto" className="btn-outline inline-flex items-center justify-center rounded-none">
              Pedir Orçamento Grátis
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-muted-foreground text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
