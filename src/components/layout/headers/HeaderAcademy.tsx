export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* 1. Logo con contraste sobre el color primary */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="size-9 rounded-xl bg-background/10 backdrop-blur-sm border border-white/20 flex items-center justify-center font-mono font-bold text-lg text-primary-foreground transition-transform group-hover:scale-105">
            &lt;/&gt;
          </div>
          <span className="font-extrabold tracking-tight text-lg text-primary-foreground">
            DevAcademy<span className="opacity-75">.</span>
          </span>
        </a>

        {/* 2. Navegación Principal integrada */}
        <nav className="hidden md:flex items-center gap-1 font-medium text-sm">
          <a href="/cursos" className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Cursos
          </a>
          <a href="/rutas" className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Rutas
          </a>
          <a href="/comunidad" className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Comunidad
          </a>
          <a href="/contacto" className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Contacto
          </a>
        </nav>

        {/* 3. Acciones con contraste invertido para resaltar */}
        <div className="flex items-center gap-3">
        

          {/* Botón de Área Privada invertido (Fondo blanco/background para destacar) */}
          <a
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg bg-chart-3 text-foreground px-4 py-2 text-sm font-semibold shadow-sm transition-all hover:bg-background/90 active:scale-95"
          >
            Área Privada
          </a>
        </div>

      </div>
    </header>
  );
}