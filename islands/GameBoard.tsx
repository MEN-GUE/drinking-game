// islands/GameBoard.tsx
import { useSignal } from "@preact/signals";
import { useEffect } from "preact/hooks";
import { jugadores, categoriaSeleccionada, actoActual, turnoActual, maxTurnos, juegoTerminado } from "../utils/state.ts";
import { MAZO_COMPLETO } from "../data/deck.ts";
import { calcularCastigoExacto, calcularRecompensaPuntos, calcularCostoCounter, procesarResolucion, getRandomPlayer, type CastigoCalculado } from "../utils/gameLogic.ts";
import { type Jugador, type Tarjeta } from "../types/game.ts";

export default function GameBoard() {
  const mazoFiltrado = useSignal<Tarjeta[]>([]);
  const tarjetaActual = useSignal<Tarjeta | null>(null);
  const textoRenderizado = useSignal<string>("");
  const objetivoPenalizacion = useSignal<Jugador | null>(null);
  const castigo = useSignal<CastigoCalculado | null>(null);

  useEffect(() => {
    if (categoriaSeleccionada.value) {
      mazoFiltrado.value = MAZO_COMPLETO.filter(t => t.categoria.includes(categoriaSeleccionada.value));
    }
  }, []);

  const sacarSiguienteTarjeta = () => {
    if (mazoFiltrado.value.length === 0 || jugadores.value.length < 2) return;
    
    // Control del Endgame
    if (turnoActual.value >= maxTurnos.value) {
      juegoTerminado.value = true;
      return;
    }

    turnoActual.value += 1;
    const progreso = turnoActual.value / maxTurnos.value;
    if (progreso > 0.8) actoActual.value = 3;
    else if (progreso > 0.3) actoActual.value = 2;

    const randomIndex = Math.floor(Math.random() * mazoFiltrado.value.length);
    const tarjeta = mazoFiltrado.value[randomIndex];
    tarjetaActual.value = tarjeta;
    
    const j1 = getRandomPlayer(jugadores.value);
    const j2 = getRandomPlayer(jugadores.value, j1.id);

    // MÁQUINA DE ESTADOS: FASE 1 (ASIGNACIÓN INICIAL)
    if (tarjeta.tipo === 'verdad_reto') {
      // Verdad o Reto siempre apunta al Jugador 1
      objetivoPenalizacion.value = j1;
      castigo.value = calcularCastigoExacto(tarjeta.costoBaseCastigo, j1, actoActual.value);
    } else {
      // Votación / Regla: El objetivo es Nulo al inicio. Se elegirá después o no aplica.
      objetivoPenalizacion.value = null;
      castigo.value = null;
    }

    // Reemplazo visual de nombres
    let texto = tarjeta.textoBase;
    texto = texto.replace(/\{Jugador1\}/g, `<span class="text-neon font-black">${j1.nombre}</span>`);
    texto = texto.replace(/\{Jugador2\}/g, `<span class="text-neon-glow font-black">${j2.nombre}</span>`);
    textoRenderizado.value = texto;
  };

  // MÁQUINA DE ESTADOS: FASE 2 (SELECCIÓN MANUAL EN VOTACIONES)
  const asignarPerdedorYCastigar = (jugador: Jugador) => {
    if (!tarjetaActual.value) return;
    objetivoPenalizacion.value = jugador;
    castigo.value = calcularCastigoExacto(tarjetaActual.value.costoBaseCastigo, jugador, actoActual.value);
  };

  // MÁQUINA DE ESTADOS: FASE 3 (RESOLUCIÓN DE PUNTOS)
  const resolverTurno = (accion: 'cumplio' | 'tomo' | 'counter') => {
    if (!tarjetaActual.value || !objetivoPenalizacion.value) {
      sacarSiguienteTarjeta();
      return;
    }

    const jugadorActualizado = procesarResolucion(
      objetivoPenalizacion.value, 
      accion, 
      tarjetaActual.value.costoBaseCastigo, 
      actoActual.value
    );

    // Actualizamos el estado global
    jugadores.value = jugadores.value.map(j => 
      j.id === jugadorActualizado.id ? jugadorActualizado : j
    );

    sacarSiguienteTarjeta();
  };

  // --- UI: LA CUMBRE (ENDGAME) ---
  if (juegoTerminado.value) {
    const ranking = [...jugadores.value].sort((a, b) => b.puntosSociales - a.puntosSociales);
    const mvp = ranking[0];

    return (
      <div class="w-full max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[70vh] animate-fade-in text-center">
        <h2 class="text-5xl font-black text-neon drop-shadow-neon uppercase mb-2">LA CUMBRE</h2>
        <p class="text-gray-400 font-bold tracking-widest uppercase mb-8">Fin de la Partida</p>

        <div class="bg-surface border-2 border-yellow-500/50 rounded-3xl p-8 w-full shadow-[0_0_30px_rgba(234,179,8,0.2)] mb-6">
          <span class="text-5xl mb-4 block">👑</span>
          <h3 class="text-xl text-gray-400 font-bold uppercase">El MVP (Campeón)</h3>
          <p class="text-4xl font-black text-yellow-400 mt-2">{mvp.nombre}</p>
          <p class="text-sm text-gray-400 mt-2">{mvp.puntosSociales} Pts Sociales</p>
          <div class="mt-6 bg-yellow-900/30 p-4 rounded-xl border border-yellow-700/50">
            <p class="text-yellow-200 font-bold">PREMIO:</p>
            <p class="text-sm text-yellow-100 text-left">El MVP puede inventar una regla permanente para el resto de la noche o asignar un shot de castigo al perdedor.</p>
          </div>
        </div>

        <div class="bg-surface border-2 border-gray-800 rounded-3xl p-6 w-full text-left">
          <h4 class="text-gray-500 font-bold uppercase tracking-widest text-xs mb-4">Tabla Final</h4>
          <ul class="space-y-3">
            {ranking.map((j, i) => (
              <li key={j.id} class={`flex justify-between items-center p-3 rounded-lg ${i === ranking.length - 1 ? 'bg-red-950/20 border border-red-900/30' : 'bg-background'}`}>
                <div class="flex items-center gap-3">
                  <span class="font-black text-gray-500 w-4">{i + 1}</span>
                  <span class={`font-bold ${i === ranking.length - 1 ? 'text-red-400' : 'text-white'}`}>{j.nombre}</span>
                  {i === ranking.length - 1 && <span class="text-xs bg-red-900 text-red-200 px-2 py-0.5 rounded uppercase">El Asno</span>}
                </div>
                <span class="text-gray-400 font-mono font-bold">{j.puntosSociales} pts</span>
              </li>
            ))}
          </ul>
        </div>

        <button 
          onClick={() => {
            turnoActual.value = 1;
            actoActual.value = 1;
            juegoTerminado.value = false;
            jugadores.value = jugadores.value.map(j => ({ ...j, puntosSociales: 0 }));
            window.location.href = "/";
          }}
          class="mt-8 w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 rounded-xl uppercase tracking-widest"
        >
          VOLVER AL MENÚ
        </button>
      </div>
    );
  }

  // --- UI: RENDERIZADO DE CONTROLES (MESA NORMAL) ---
  const renderControles = () => {
    const t = tarjetaActual.value;
    if (!t) return null;

    // FLUJO C: REGLAS GLOBALES
    if (t.tipo === 'regla_global') {
      return (
        <button onClick={sacarSiguienteTarjeta} class="w-full bg-blue-900/40 border border-blue-500/50 hover:bg-blue-800/60 text-blue-300 font-bold tracking-widest text-lg py-4 rounded-xl transition-all mt-4 shadow-sm">
          📜 REGLA ENTENDIDA
        </button>
      );
    }

    // FLUJO B (Fase 1): VOTACIÓN - SELECCIÓN DE PERDEDOR
    if ((t.tipo === 'votacion' || t.tipo === 'probabilidad') && !objetivoPenalizacion.value) {
      return (
        <div class="animate-fade-in w-full mt-4">
          <p class="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3 text-center">
            ¿Quién perdió o recibió más votos?
          </p>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
            {jugadores.value.map(j => (
              <button 
                key={j.id} 
                onClick={() => asignarPerdedorYCastigar(j)}
                class="bg-background border border-gray-700 hover:border-neon hover:bg-surface text-white py-3 rounded-xl transition-all font-bold text-sm"
              >
                {j.nombre}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // FLUJO B (Fase 2): VOTACIÓN - MOSTRAR CASTIGO
    if ((t.tipo === 'votacion' || t.tipo === 'probabilidad') && objetivoPenalizacion.value && castigo.value) {
      return (
        <div class="animate-fade-in w-full flex flex-col gap-4 mt-4">
          <div class="bg-red-950/30 border-2 border-red-500/30 rounded-2xl p-5 text-center shadow-[0_0_15px_rgba(239,68,68,0.1)] relative">
            <span class="block text-gray-400 font-bold text-xs tracking-widest uppercase mb-1">
              Consecuencia Ineludible para <span class="text-red-400">{objetivoPenalizacion.value.nombre}</span>
            </span>
            <span class="text-2xl md:text-3xl font-black text-red-500 uppercase drop-shadow-md">
              {castigo.value.textoUI}
            </span>
          </div>
          <button 
            onClick={() => resolverTurno('tomo')} // En votaciones, el castigo es forzoso. Resolver procesa los puntos si es agua.
            class="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold tracking-widest py-4 rounded-xl transition-all uppercase"
          >
            ASUMIDO ➔ SIGUIENTE
          </button>
        </div>
      );
    }

    // FLUJO A: VERDAD O RETO (Opciones Completas para J1)
    if (t.tipo === 'verdad_reto' && castigo.value && objetivoPenalizacion.value) {
      const recompensa = calcularRecompensaPuntos(t.costoBaseCastigo, actoActual.value);
      const costoCounter = calcularCostoCounter(t.costoBaseCastigo, actoActual.value);
      const puedeUsarCounter = objetivoPenalizacion.value.puntosSociales >= costoCounter;

      return (
        <div class="animate-fade-in w-full flex flex-col gap-5 mt-2">
          <div class="bg-red-950/30 border-2 border-red-500/30 rounded-2xl p-5 text-center shadow-[0_0_15px_rgba(239,68,68,0.1)] relative">
            <div class="absolute top-3 right-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              Billetera: <span class="text-white">{objetivoPenalizacion.value.puntosSociales} pts</span>
            </div>
            
            <span class="block text-gray-400 font-bold text-xs tracking-widest uppercase mb-1">
              Riesgo para <span class="text-red-400">{objetivoPenalizacion.value.nombre}</span>
            </span>
            <span class="text-2xl md:text-3xl font-black text-red-500 uppercase drop-shadow-md">
              {castigo.value.textoUI}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-2">
            <button onClick={() => resolverTurno('cumplio')} class="flex flex-col items-center justify-center bg-gray-900 border border-gray-700 hover:border-green-500 hover:bg-green-950/30 rounded-xl p-3 transition-all">
              <span class="text-2xl mb-1">✅</span>
              <span class="text-[10px] md:text-xs font-bold text-gray-300 uppercase text-center">Cumplió<br/><span class="text-green-400">(+{recompensa} Pts)</span></span>
            </button>
            
            <button onClick={() => resolverTurno('tomo')} class="flex flex-col items-center justify-center bg-gray-900 border border-gray-700 hover:border-red-500 hover:bg-red-950/30 rounded-xl p-3 transition-all">
              <span class="text-2xl mb-1">🍻</span>
              <span class="text-[10px] md:text-xs font-bold text-gray-300 uppercase text-center">
                {objetivoPenalizacion.value.bebida === 'agua' ? 'Asumió\nMulta' : 'Tomó\nCastigo'}
              </span>
            </button>
            
            <button 
              onClick={() => resolverTurno('counter')} 
              disabled={!puedeUsarCounter}
              class={`flex flex-col items-center justify-center rounded-xl p-3 transition-all border ${
                puedeUsarCounter 
                ? 'bg-gray-900 border-neon/50 hover:border-neon hover:bg-neon/10 cursor-pointer' 
                : 'bg-gray-950 border-gray-800 opacity-60 cursor-not-allowed'
              }`}
            >
              <span class="text-2xl mb-1">{puedeUsarCounter ? '🛡️' : '🔒'}</span>
              <span class={`text-[10px] md:text-xs font-bold uppercase text-center ${puedeUsarCounter ? 'text-neon' : 'text-gray-600'}`}>
                Counter<br/>(-{costoCounter} Pts)
              </span>
            </button>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div class="w-full max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[70vh] select-none">
      
      <div class="mb-6 px-4 py-1.5 border border-gray-800 rounded-full bg-surface text-[10px] md:text-xs font-bold tracking-widest text-gray-400 uppercase flex items-center justify-between w-full md:w-auto md:gap-4 shadow-sm">
        <span>Acto {actoActual.value}</span>
        <span class="opacity-50">|</span>
        <span class={actoActual.value === 3 ? 'text-red-400' : ''}>
          Tensión {actoActual.value === 1 ? 'Baja 🟢' : actoActual.value === 2 ? 'Media 🟡' : 'Máxima 🔴'}
        </span>
        <span class="opacity-50">|</span>
        <span class="text-neon">{turnoActual.value} / {maxTurnos.value}</span>
      </div>

      {tarjetaActual.value === null ? (
        <button 
          onClick={sacarSiguienteTarjeta}
          class="bg-neon hover:bg-neon-glow text-white font-black text-xl md:text-2xl py-8 px-12 rounded-3xl shadow-neon transition-all transform hover:scale-105"
        >
          🃏 REPARTIR PRIMERA CARTA
        </button>
      ) : (
        <div class="w-full flex flex-col gap-4 md:gap-6">
          <div class="bg-surface border-2 border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl w-full text-center min-h-[200px] flex flex-col justify-center relative">
            
            {tarjetaActual.value.tipo === 'regla_global' && (
              <div class="absolute top-4 right-4 bg-gray-900 border border-gray-700 text-gray-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Penalización Base: <span class="text-white">{tarjetaActual.value.costoBaseCastigo}</span>
              </div>
            )}

            <p 
              class="text-xl md:text-3xl text-white font-medium leading-relaxed"
              dangerouslySetInnerHTML={{ __html: textoRenderizado.value }}
            />
          </div>

          {renderControles()}
        </div>
      )}
    </div>
  );
}