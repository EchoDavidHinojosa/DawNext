'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';


const gifsData = [
  "MomongaFuego.gif",
  "LeerEstudiar.gif"
]

export default function RandomGif() {
  const [selectedGif, setSelectedGif] = useState<string>('');

  // Selecciona un GIF al azar ÚNICAMENTE una vez cuando el componente se carga en el navegador
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * gifsData.length);
    setSelectedGif(gifsData[randomIndex]);
  }, []);

  // Mientras no se haya seleccionado (durante el render inicial del servidor), no muestra nada para evitar desajustes (hydration errors)
  if (!selectedGif) return null;

  return (
    <div className="relative w-64 h-64 overflow-hidden rounded-xl shadow-md bg-gray-100">
      <Image
        src={`/${selectedGif}`}
        alt="GIF aleatorio"
        fill
        unoptimized // Imprescindible para preservar la animación del GIF
        className="object-cover"
      />
    </div>
  );
}