// utils/gameLogic.ts
import { type Jugador, type TipoBebida, type NivelEbriedad, type Tarjeta, type ActoJuego } from "../types/game.ts";

const MU_B: Record<TipoBebida, number> = { cerveza: 1.5, trago_coctel: 1.0, shot: 0.5, agua: 0 };
const LAMBDA_P: Record<NivelEbriedad, number> = { conductor: 0.25, social: 1.0, blackout: 2.0 };
const GAMMA_A: Record<ActoJuego, number> = { 1: 1.0, 2: 1.5, 3: 2.0 };
const PHI_B: Record<TipoBebida, number> = { cerveza: 8, trago_coctel: 5, shot: 2, agua: 0 };

export interface CastigoCalculado {
  textoUI: string;
  tipo: 'tragos' | 'puntos';
  valorNum: number;
}

export function calcularCastigoExacto(pBase: number, jugador: Jugador, acto: ActoJuego): CastigoCalculado {
  if (jugador.bebida === 'agua') {
    const costoPuntos = Math.ceil(pBase * 15 * GAMMA_A[acto]);
    return { textoUI: `PIERDE ${costoPuntos} PTS SOCIALES`, tipo: 'puntos', valorNum: costoPuntos };
  }

  const calculoRaw = pBase * MU_B[jugador.bebida] * LAMBDA_P[jugador.nivelEbriedad] * GAMMA_A[acto];
  const tragoCalc = Math.ceil(calculoRaw); 
  const tragoFinal = Math.min(Math.max(1, tragoCalc), PHI_B[jugador.bebida]); 

  let unidad = 'TRAGOS';
  let apellido = 'DE CÓCTEL/RON';
  
  if (jugador.bebida === 'cerveza') {
    unidad = 'SEGUNDOS';
    apellido = 'DE CERVEZA';
  } else if (jugador.bebida === 'shot') {
    unidad = tragoFinal === 1 ? 'SHOT' : 'SHOTS';
    apellido = ''; 
  } else {
    unidad = tragoFinal === 1 ? 'TRAGO' : 'TRAGOS';
  }

  return { textoUI: `TOMA ${tragoFinal} ${unidad} ${apellido}`.trim(), tipo: 'tragos', valorNum: tragoFinal };
}

// --- ECONOMÍA DEL JUEGO ---

export function calcularRecompensaPuntos(pBase: number, acto: ActoJuego): number {
  return Math.ceil(pBase * 10 * GAMMA_A[acto]);
}

export function calcularCostoCounter(pBase: number, acto: ActoJuego): number {
  return Math.ceil(pBase * 20 * GAMMA_A[acto]); // El doble de la recompensa
}

export function procesarResolucion(
  jugador: Jugador, 
  accion: 'cumplio' | 'tomo' | 'counter', 
  pBase: number, 
  acto: ActoJuego
): Jugador {
  const nuevoJugador = { ...jugador };
  
  if (accion === 'cumplio') {
    nuevoJugador.puntosSociales += calcularRecompensaPuntos(pBase, acto);
  } 
  else if (accion === 'tomo') {
    if (jugador.bebida === 'agua') {
      nuevoJugador.puntosSociales -= Math.ceil(pBase * 15 * GAMMA_A[acto]);
    }
  } 
  else if (accion === 'counter') {
    nuevoJugador.puntosSociales -= calcularCostoCounter(pBase, acto);
  }

  return nuevoJugador;
}

export const getRandomPlayer = (jugadores: Jugador[], excludeId?: string): Jugador => {
  const disponibles = excludeId ? jugadores.filter(j => j.id !== excludeId) : jugadores;
  return disponibles[Math.floor(Math.random() * disponibles.length)];
};