export default function Header() {
  return (
    <header className="relative bg-background/95 backdrop-blur">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight">MiPlataforma</span>

        <nav>
          <ul className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <li><a href="/" className="hover:text-foreground transition-colors">Inicio</a></li>
            <li><a href="/cursos" className="hover:text-foreground transition-colors">Cursos</a></li>
            <li><a href="/users" className="hover:text-foreground transition-colors">Usuarios</a></li>
            <li><a href="/contacto" className="hover:text-foreground transition-colors">Contacto</a></li>
          </ul>
        </nav>

        <a href="/dashboard" className="text-sm font-medium px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
          Área Privada
        </a>
      </div>

      {/* Horizonte con línea viva de degradado */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />
    </header>
  );
}