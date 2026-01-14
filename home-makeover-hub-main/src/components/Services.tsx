import { Home, Bath, UtensilsCrossed, Paintbrush, Building2, Wrench } from "lucide-react";

const services = [
  {
    icon: UtensilsCrossed,
    title: "Cozinhas",
    description: "Design e instalação de cozinhas modernas com acabamentos de alta qualidade."
  },
  {
    icon: Bath,
    title: "Casas de Banho",
    description: "Remodelação completa de casas de banho, do projeto à execução."
  },
  {
    icon: Home,
    title: "Renovação Total",
    description: "Transformação completa de apartamentos e moradias."
  },
  {
    icon: Paintbrush,
    title: "Pintura & Acabamentos",
    description: "Pintura profissional com tintas premium e técnicas especializadas."
  },
  {
    icon: Building2,
    title: "Remodelação Comercial",
    description: "Espaços comerciais, escritórios e estabelecimentos."
  },
  {
    icon: Wrench,
    title: "Manutenção",
    description: "Serviços de manutenção e reparação para prolongar a vida do seu espaço."
  }
];

const Services = () => {
  return (
    <section id="servicos" className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest mb-4">O QUE FAZEMOS</p>
          <h2 className="font-display text-4xl md:text-6xl mb-6">
            NOSSOS SERVIÇOS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos soluções completas de remodelação, desde o projeto inicial 
            até à entrega final, garantindo qualidade e excelência em cada detalhe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card p-8 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-2xl mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
