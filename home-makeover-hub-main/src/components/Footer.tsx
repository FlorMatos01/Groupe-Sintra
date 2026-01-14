import { Instagram, Facebook, Linkedin, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="font-display text-3xl tracking-wider text-foreground inline-block mb-4">
              REMODEL<span className="text-primary">PRO</span>
            </a>
            <p className="text-muted-foreground max-w-md mb-6">
              Há mais de 15 anos a transformar espaços em Portugal. 
              Qualidade, inovação e satisfação do cliente em cada projeto.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-muted flex items-center justify-center hover:bg-primary transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-muted flex items-center justify-center hover:bg-primary transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-muted flex items-center justify-center hover:bg-primary transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-lg mb-6">NAVEGAÇÃO</h4>
            <ul className="space-y-3">
              <li><a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#equipa" className="text-muted-foreground hover:text-primary transition-colors">Equipa</a></li>
              <li><a href="#contacto" className="text-muted-foreground hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg mb-6">SERVIÇOS</h4>
            <ul className="space-y-3">
              <li><span className="text-muted-foreground">Remodelação de Cozinhas</span></li>
              <li><span className="text-muted-foreground">Casas de Banho</span></li>
              <li><span className="text-muted-foreground">Renovação Total</span></li>
              <li><span className="text-muted-foreground">Espaços Comerciais</span></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-custom px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 RemodelPro. Todos os direitos reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-primary flex items-center justify-center hover:shadow-[0_0_20px_-5px_hsl(38_90%_55%_/_0.5)] transition-shadow"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
