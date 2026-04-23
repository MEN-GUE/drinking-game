import PlayerSetup from "../islands/PlayerSetup.tsx";

export default function Setup() {
  return (
    <div class="flex-1 flex flex-col items-center justify-start p-4 pt-12 min-h-screen">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-black text-white uppercase tracking-widest">
          ¿Quién <span class="text-neon">Juega?</span>
        </h2>
        <p class="text-gray-400 mt-2 text-sm">Añade al menos 2 personas para empezar</p>
      </div>
      
      <PlayerSetup />
    </div>
  );
}