


export default function Header() {
    return (
    <header className="bg-primary text-primarytext p-4">
        <div className="container mx-auto">
            <h1 className="text-2xl font-bold">
                <nav>
                    <ul className="flex flex-row space-x-6 items-center">
                        <li>
                            <a href="/" className="hover:text-gray-300 transition-colors">Inicio</a>
                        </li>
                        <li>
                            <a href="/cursos" className="hover:text-gray-300 transition-colors">Cursos</a>
                        </li>
                        <li>
                            <a href="/users" className="hover:text-gray-300 transition-colors">Usuarios</a>
                        </li>
                        <li>
                            <a href="/contacto" className="hover:text-gray-300 transition-colors">Contacto</a>
                        </li>
                        <li>
                            <a href="/dashboard" className="hover:text-gray-300 transition-colors">Área Privada</a>
                        </li>
                    </ul>
                </nav>
            </h1>   
        </div>
    </header>
    );

}