import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-background pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group inline-flex">
              <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 animate-pulse" />
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary w-5 h-5 z-10">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <polyline points="16 11 18 9 22 13"></polyline>
                  <polyline points="22 9 22 13 18 13"></polyline>
                </svg>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-foreground">
                SocialBet
              </span>
            </Link>
            <p className="text-foreground/60 max-w-sm mb-6">
              Una comunidad donde Tipsters experimentados y nuevos usuarios se conectan para hacer de las apuestas una experiencia colaborativa, divertida y respaldada por modelos robustos de Inteligencia Artificial.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Plataforma</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Predicciones IA</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Chats en Vivo</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Análisis de Rendimiento</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-foreground">Compañía</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Nosotros</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Precios</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/40 text-sm">
            &copy; {new Date().getFullYear()} SocialBet. Todos los derechos reservados. Juega con responsabilidad.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-foreground/40 hover:text-foreground text-sm transition-colors">Términos de Servicio</Link>
            <Link href="#" className="text-foreground/40 hover:text-foreground text-sm transition-colors">Política de Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
