export default function Header() {
  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
      <header className="w-full max-w-5xl bg-background/80 backdrop-blur-md border border-border shadow-lg rounded-full px-6 py-3 transition-all duration-300 hover:shadow-primary/10 hover:border-primary/30">
        <div className="flex items-center justify-between">
          {/* Logo / Nombre */}
          <a href="/" className="flex items-center gap-2 font-bold text-lg text-foreground tracking-tight">
            <span className="size-3 rounded-full bg-primary animate-pulse" />
            <span>MiPlataforma</span>
          </a>

          {/* Navegación */}
          <nav>
            <ul className="flex items-center gap-1 sm:gap-6 text-sm font-medium text-muted-foreground">
              <li>
                <a href="/" className="hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-muted">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/cursos" className="hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-muted">
                  Cursos
                </a>
              </li>
              <li>
                <a href="/users" className="hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-muted">
                  Usuarios
                </a>
              </li>
              <li>
                <a href="/contacto" className="hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-muted">
                  Contacto
                </a>
              </li>
            </ul>
          </nav>

          {/* Botón Acción Destacado */}
          <div>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-all hover:opacity-90 active:scale-95"
            >
              Área Privada
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}