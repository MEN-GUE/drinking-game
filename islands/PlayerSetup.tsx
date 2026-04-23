// islands/PlayerSetup.tsx
import { useSignal } from "@preact/signals";
import { jugadores } from "../utils/state.ts";
import { type TipoBebida, type NivelEbriedad } from "../types/game.ts";

export default function PlayerSetup() {
  const nombre = useSignal("");
  const bebida = useSignal<TipoBebida>("trago_coctel"); // Ron con cola por defecto
  const nivel = useSignal<NivelEbriedad>("social");

  const agregarJugador = (e: Event) => {
    e.preventDefault();
    if (!nombre.value.trim()) return;

    jugadores.value = [...jugadores.value, {
      id: crypto.randomUUID(),
      nombre: nombre.value.trim(),
      bebida: bebida.value,
      nivelEbriedad: nivel.value,
      puntosSociales: 0,
      turnosSinHablar: 0,
    }];
    
    nombre.value = ""; // Limpiamos el input
  };

  const eliminarJugador = (id: string) => {
    jugadores.value = jugadores.value.filter(j => j.id !== id);
  };

  return (
    <div class="w-full max-w-md mx-auto space-y-8">
      {/* Formulario de Ingreso */}
      <form onSubmit={agregarJugador} class="bg-surface p-6 rounded-2xl border border-gray-800 space-y-4 shadow-lg">
        <div>
          <label class="block text-sm font-bold text-gray-400 mb-2">NOMBRE DEL JUGADOR</label>
          <input 
            type="text" 
            value={nombre.value}
            onInput={(e) => nombre.value = (e.target as HTMLInputElement).value}
            class="w-full bg-background border border-gray-700 rounded-xl p-4 text-white focus:border-neon focus:outline-none transition-colors h-14"
            placeholder="Ej. Chepe..."
            autocomplete="off"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-bold text-gray-400 mb-2">BEBIDA</label>
            <select 
              value={bebida.value}
              onChange={(e) => bebida.value = (e.target as HTMLSelectElement).value as TipoBebida}
              class="w-full bg-background border border-gray-700 rounded-xl p-4 text-white focus:border-neon focus:outline-none appearance-none h-14"
            >
              <option value="trago_coctel">Ron / Cóctel</option>
              <option value="cerveza">Cerveza</option>
              <option value="shot">Shots</option>
              <option value="agua">Agua / Refresco</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-bold text-gray-400 mb-2">MODO</label>
            <select 
              value={nivel.value}
              onChange={(e) => nivel.value = (e.target as HTMLSelectElement).value as NivelEbriedad}
              class="w-full bg-background border border-gray-700 rounded-xl p-4 text-white focus:border-neon focus:outline-none appearance-none h-14"
            >
              <option value="social">Social (Normal)</option>
              <option value="conductor">Conductor (Suave)</option>
              <option value="blackout">Modo Bestia</option>
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={!nombre.value.trim()}
          class="w-full bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-neon font-bold py-4 rounded-xl transition-all h-14 mt-4"
        >
          + AGREGAR
        </button>
      </form>

      {/* Lista de Jugadores (Roster) */}
      <div class="space-y-3">
        <h3 class="text-gray-400 font-bold tracking-widest text-sm uppercase">Lista de Invitados ({jugadores.value.length})</h3>
        {jugadores.value.length === 0 ? (
          <p class="text-gray-600 text-center py-8 italic">Nadie ha llegado a la fiesta aún...</p>
        ) : (
          <ul class="space-y-2">
            {jugadores.value.map(jugador => (
              <li key={jugador.id} class="flex justify-between items-center bg-surface p-4 rounded-xl border border-gray-800">
                <div>
                  <span class="font-bold text-white block">{jugador.nombre}</span>
                  <span class="text-xs text-gray-400">
                    {jugador.bebida === 'agua' ? '💧 Sobrio' : '🍹 Bebiendo'} • Nivel: {jugador.nivelEbriedad}
                  </span>
                </div>
                <button 
                  onClick={() => eliminarJugador(jugador.id)}
                  class="text-red-500 hover:text-red-400 p-2 font-bold text-xl"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

    {/* Botón de Continuar */}
    {jugadores.value.length >= 2 && (
        <button 
            onClick={() => window.location.href = "/categorias"}
            class="w-full bg-neon hover:bg-neon-glow text-white font-bold py-4 px-8 rounded-xl shadow-neon transition-all transform hover:scale-105 h-16 text-lg"
        >
            SELECCIONAR CATEGORÍA →
        </button>
        )}
        </div>
  );
}