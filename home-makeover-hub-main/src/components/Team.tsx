import { Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    name: "António Silva",
    role: "Fundador & Director",
    bio: "25 anos de experiência em gestão de projetos de construção e design de interiores.",
    initials: "AS"
  },
  {
    name: "Maria Santos",
    role: "Arquitecta de Interiores",
    bio: "Especialista em design contemporâneo e optimização de espaços.",
    initials: "MS"
  },
  {
    name: "João Ferreira",
    role: "Chefe de Obra",
    bio: "Coordenação de equipas e garantia de qualidade em todos os projetos.",
    initials: "JF"
  },
  {
    name: "Sofia Costa",
    role: "Gestora de Clientes",
    bio: "Acompanhamento personalizado do cliente em todas as fases do projeto.",
    initials: "SC"
  }
];

const Team = () => {
  return (
    <section id="equipa" className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest mb-4">NOSSA EQUIPA</p>
          <h2 className="font-display text-4xl md:text-6xl mb-6">
            PROFISSIONAIS DEDICADOS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Uma equipa experiente e apaixonada por transformar espaços. 
            Conheça quem está por trás de cada projeto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="group bg-card p-6 text-center card-hover"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <span className="font-display text-2xl text-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {member.initials}
                </span>
              </div>
              <h3 className="font-display text-xl mb-1">{member.name}</h3>
              <p className="text-primary text-sm mb-3">{member.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
              <div className="flex justify-center gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-muted flex items-center justify-center hover:bg-primary transition-colors duration-300"
                  aria-label={`LinkedIn de ${member.name}`}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-muted flex items-center justify-center hover:bg-primary transition-colors duration-300"
                  aria-label={`Email de ${member.name}`}
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
