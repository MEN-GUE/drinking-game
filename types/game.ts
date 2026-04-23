// Tipos de bebida disponibles y sus multiplicadores matemáticos base (μ_b)
export type TipoBebida = 'cerveza' | 'trago_coctel' | 'shot' | 'agua';

// Multiplicador de intensidad de la partida (λ)
export type NivelEbriedad = 'conductor' | 'social' | 'blackout';

export interface Jugador {
  id: string;
  nombre: string;
  bebida: TipoBebida;
  nivelEbriedad: NivelEbriedad;
  puntosSociales: number; // Moneda para no bebedores
  turnosSinHablar: number; // Para castigos "Introvert-Friendly"
}

export type TipoMinijuego = 'votacion' | 'verdad_reto' | 'cascada' | 'regla_global' | 'probabilidad';
export type ActoJuego = 1 | 2 | 3; // Calentamiento, Clímax, La Cumbre

export interface Tarjeta {
  id: string;
  categoria: string[]; // ej. ['rompehielos', 'parejas', 'bar']
  acto: ActoJuego;
  tipo: TipoMinijuego;
  textoBase: string; // ej. "{Jugador1} debe contar un secreto o beber {castigo}."
  costoBaseCastigo: number; // Unidades base que se multiplicarán por μ_b y λ
}