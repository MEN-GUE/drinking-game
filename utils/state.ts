// utils/state.ts
import { signal, effect } from "@preact/signals";
import { type Jugador, type ActoJuego } from "../types/game.ts";

// Verificamos que estemos en el navegador (Fresh renderiza primero en el servidor)
const IS_BROWSER = typeof document !== "undefined";

// --- FUNCIONES DE INICIALIZACIÓN (Lectura de LocalStorage) ---
const getStoredJugadores = (): Jugador[] => {
  if (!IS_BROWSER) return [];
  const stored = localStorage.getItem("drinking_jugadores");
  return stored ? JSON.parse(stored) : [];
};

const getStoredCategoria = (): string => {
  if (!IS_BROWSER) return "";
  return localStorage.getItem("drinking_categoria") || "";
};

const getStoredActo = (): ActoJuego => {
  if (!IS_BROWSER) return 1;
  const stored = localStorage.getItem("drinking_acto");
  return stored ? (parseInt(stored) as ActoJuego) : 1;
};

const getStoredTurno = (): number => {
  if (!IS_BROWSER) return 1;
  const stored = localStorage.getItem("drinking_turno");
  return stored ? parseInt(stored) : 1;
};

const getStoredMaxTurnos = (): number => {
  if (!IS_BROWSER) return 30; // Partida Estándar de 30 turnos
  const stored = localStorage.getItem("drinking_maxTurnos");
  return stored ? parseInt(stored) : 30;
};

const getStoredJuegoTerminado = (): boolean => {
  if (!IS_BROWSER) return false;
  const stored = localStorage.getItem("drinking_terminado");
  return stored === "true";
};


// --- SEÑALES GLOBALES (Estado de la App) ---
export const jugadores = signal<Jugador[]>(getStoredJugadores());
export const categoriaSeleccionada = signal<string>(getStoredCategoria());
export const actoActual = signal<ActoJuego>(getStoredActo());
export const turnoActual = signal<number>(getStoredTurno());

// Variables del Endgame (La Cumbre)
export const maxTurnos = signal<number>(getStoredMaxTurnos());
export const juegoTerminado = signal<boolean>(getStoredJuegoTerminado());


// --- EFECTOS (Autoguardado Automático) ---
// Cada vez que un signal cambie, se guardará en localStorage automáticamente
if (IS_BROWSER) {
  effect(() => localStorage.setItem("drinking_jugadores", JSON.stringify(jugadores.value)));
  effect(() => localStorage.setItem("drinking_categoria", categoriaSeleccionada.value));
  effect(() => localStorage.setItem("drinking_acto", actoActual.value.toString()));
  effect(() => localStorage.setItem("drinking_turno", turnoActual.value.toString()));
  effect(() => localStorage.setItem("drinking_maxTurnos", maxTurnos.value.toString()));
  effect(() => localStorage.setItem("drinking_terminado", juegoTerminado.value.toString()));
}