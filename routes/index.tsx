export default function Home() {
  return (
    <div class="flex-1 flex flex-col items-center justify-center p-4">
      <div class="text-center space-y-8 max-w-md w-full">
        
        {/* Título del Juego con efecto Neón */}
        <div class="space-y-2">
          <h1 class="text-5xl font-black tracking-widest text-neon drop-shadow-neon uppercase">
            D.R.I.N.K.I.N.G
          </h1>
          <p class="text-gray-400 text-sm tracking-widest">
            EL LUBRICANTE SOCIAL DEFINITIVO
          </p>
        </div>

        {/* Botones de Acción */}
        <div class="flex flex-col gap-4 mt-12">
          <a href="/setup" class="block w-full">
            <button class="w-full bg-neon hover:bg-neon-glow text-white font-bold py-4 px-8 rounded-xl shadow-neon transition-all duration-300 transform hover:scale-105 active:scale-95">
              NUEVA PARTIDA
            </button>
          </a>
          
          <button class="w-full bg-surface hover:bg-gray-800 border border-gray-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300">
            REANUDAR PARTIDA
          </button>
        </div>

      </div>
    </div>
  );
}