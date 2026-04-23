// routes/mesa.tsx
import GameBoard from "../islands/GameBoard.tsx";

export default function Mesa() {
  return (
    <div class="flex-1 flex flex-col min-h-screen overflow-hidden">
      {/* Header Minimalista */}
      <header class="p-4 flex justify-between items-center border-b border-gray-900 bg-background/80 backdrop-blur-md fixed top-0 w-full z-50">
        <h1 class="text-xl font-black text-neon tracking-widest uppercase">D.R.I.N.K.I.N.G</h1>
        <a href="/" class="text-gray-500 hover:text-red-400 font-bold text-sm uppercase transition-colors">
          Abandonar
        </a>
      </header>

      {/* Área de Juego Central */}
      <main class="flex-1 flex items-center justify-center p-4 mt-16">
        <GameBoard />
      </main>
    </div>
  );
}