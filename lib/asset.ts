/** Prefijo para assets públicos. Se configura en next.config.js → env.NEXT_PUBLIC_BASE */
const BASE = process.env.NEXT_PUBLIC_BASE ?? '';

/** Retorna la ruta completa de un asset público */
export const asset = (path: string) => `${BASE}${path}`;
