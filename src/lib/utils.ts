import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'//Se encarga de hacer un merge entre dos css diferentes para que no haya conflixto.


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}