export default function Header() {
  return (
    <header className="relative bg-background border-b border-border/50 overflow-hidden">
      {/* Luz ambiental / Aurora inferior */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-gradient-to-r from-primary/30 via-indigo-500/30 to-purple-500/30 blur-2xl rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">
            MIPLATAFAFORMA
          </a>

          <nav>
            <ul className="flex items-center gap-8 text-sm font-medium">
              <li><a href="/" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="/cursos" className="hover:text-primary transition-colors">Cursos</a></li>
              <li><a href="/users" className="hover:text-primary transition-colors">Usuarios</a></li>
              <li><a href="/contacto" className="hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </nav>

          <a href="/dashboard" className="text-sm font-semibold text-primary hover:underline underline-offset-4">
            Área Privada →
          </a>
        </div>
      </div>
    </header>
  );
}