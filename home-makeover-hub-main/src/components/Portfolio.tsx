import projectBathroom from "@/assets/project-bathroom.jpg";
import projectLiving from "@/assets/project-living.jpg";
import projectKitchen from "@/assets/project-kitchen.jpg";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    image: projectKitchen,
    title: "Cozinha Moderna",
    category: "Remodelação de Cozinha",
    location: "Lisboa"
  },
  {
    image: projectBathroom,
    title: "Spa em Casa",
    category: "Casa de Banho",
    location: "Cascais"
  },
  {
    image: projectLiving,
    title: "Living Contemporâneo",
    category: "Renovação Completa",
    location: "Porto"
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest mb-4">PORTFOLIO</p>
          <h2 className="font-display text-4xl md:text-6xl mb-6">
            TRABALHOS RECENTES
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cada projeto é único. Veja alguns dos nossos trabalhos mais recentes 
            e inspire-se para a sua próxima remodelação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative overflow-hidden aspect-square card-hover cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-primary text-sm tracking-widest mb-1">{project.category}</p>
                <h3 className="font-display text-2xl mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm">{project.location}</p>
              </div>
              <div className="absolute top-4 right-4 w-12 h-12 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-outline rounded-none">
            Ver Todos os Projetos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
