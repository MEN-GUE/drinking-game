import CategorySelector from "../islands/CategorySelector.tsx";

export default function Categorias() {
  return (
    <div class="flex-1 flex flex-col items-center justify-start p-4 pt-12 min-h-screen">
      <div class="text-center mb-10 space-y-2">
        <h2 class="text-3xl font-black text-white uppercase tracking-widest drop-shadow-neon text-neon">
          Elige el Vibe ✨
        </h2>
        <p class="text-gray-400 text-sm">¿Qué tipo de noche estamos buscando?</p>
      </div>
      
      <CategorySelector />
      
      <div class="mt-8">
        <a href="/setup" class="text-gray-500 hover:text-white transition-colors text-sm font-bold tracking-widest uppercase">
          ← Volver a jugadores
        </a>
      </div>
    </div>
  );
}