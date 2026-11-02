import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8 sm:p-16 lg:p-24 bg-gray-50 dark:bg-gray-900">
      {/* Encabezado */}
      <div className="z-10 text-center w-full max-w-5xl items-center font-mono text-sm">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">
          Bienvenidos a la Academia de Programación
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Mejora tus habilidades interactivamente repasando conceptos clave con nuestras tarjetas de memoria y evaluando tus conocimientos con cuestionarios.
        </p>
      </div>

      {/* Sección de Tarjetas (Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12 w-full max-w-4xl">
        
        {/* Tarjeta 1: Cuestionarios */}
        <Link 
          href="/cuestionario"
          className="group relative flex flex-col bg-card dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:-translate-y-1"
        >
          {/* Contenedor de la imagen con fondo para que se vea bien si es horizontal/vertical */}
          <div className="relative h-48 w-full overflow-hidden bg-card flex items-center justify-center p-4">
            <Image
              src="/momongaTest.png"
              alt="Cuestionarios de programación"
              fill
              className="object-contain group-hover:scale-105 transition-transform duration-300 p-2"
            />
          </div>
          
          <div className="p-6 flex flex-col justify-between flex-grow">
            <div>
              <h2 className="text-2xl font-semibold text-chart-5 group-hover:text-chart-3 transition-colors">
                Cuestionarios
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
                Ponte a prueba con nuestros tests interactivos sobre HTML, CSS, JavaScript, React y más.
              </p>
            </div>
            <div className="mt-6 flex items-center font-medium text-chart-5 group-hover:text-chart-3 transition-colors">
              Ir a cuestionarios 
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </Link>

        {/* Tarjeta 2: Flashcards */}
        <Link 
          href="/flashCard"
          className="group relative flex flex-col bg-card rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100  hover:-translate-y-1"
        >
          {/* Contenedor de la imagen con fondo */}
          <div className="relative h-48 w-full overflow-hidden bg-card flex items-center justify-center p-4">
            <Image
              src="/MomongaFlashCard.png"
              alt="Tarjetas de estudio Flashcards"
              fill
              className="object-contain group-hover:scale-105 transition-transform duration-300 p-2"
            />
          </div>
          <div className="p-6 flex flex-col justify-between flex-grow">
            <div>
              <h2 className="text-2xl font-semibold text-chart-5 dark:text-white group-hover:text-chart-3 transition-colors">
                Flashcards
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
                Memoriza conceptos técnicos clave de forma rápida y efectiva con nuestras tarjetas de repaso.
              </p>
            </div>
            <div className="mt-6 flex items-center font-medium text-chart-5 group-hover:text-chart-3 transition-colors">
              Practicar con Flashcards
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </Link>

      </div>
    </main>
  );
}