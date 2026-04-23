import { categoriaSeleccionada } from "../utils/state.ts";

// Datos quemados por ahora, luego podrían venir de un JSON o API
const CATEGORIAS = [
  { 
    id: 'rompehielos', 
    emoji: '🧊', 
    title: 'Rompehielos', 
    desc: 'Para romper el hielo con desconocidos. Cero tensión, mucha plática.',
    imgUrl: '' // Espacio para futura imagen (ej: '/img/ice.webp')
  },
  { 
    id: 'amigos', 
    emoji: '🍻', 
    title: 'Noche de Amigos', 
    desc: 'El clásico. Retos, verdades y juegos de probabilidad.',
    imgUrl: '' 
  },
  { 
    id: 'parejas', 
    emoji: '❤️‍🔥', 
    title: 'Parejas / Íntimo', 
    desc: 'Preguntas de vulnerabilidad profunda y dinámicas de 1 a 1.',
    imgUrl: '' 
  },
  { 
    id: 'bar', 
    emoji: '🕵️', 
    title: 'Modo Bar Público', 
    desc: 'Reglas de "Sabotaje Sutil". Juega sin hacer escándalo en el bar.',
    imgUrl: '' 
  },
  { 
    id: 'testeo', 
    emoji: '🧪', 
    title: 'Laboratorio IA (Testeo)', 
    desc: '100 cartas generadas por IA aplicando psicología de fiestas, F.O.R.D y mecánicas de tensión. Balanceadas para el público de Guate.',
    imgUrl: '' 
  },
  { 
    id: 'Casa', 
    emoji: '🏠', 
    title: 'Casa', 
    desc: 'Las primeras preguntas para los de la casa',
    imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCC18r73stt38I8tiLwjvPgu4432Kg7N2IAg&s' 
  }
];

export default function CategorySelector() {
  const seleccionarYJugar = (id: string) => {
    categoriaSeleccionada.value = id;
    // Redirigimos a la "Mesa de Juego" principal
    window.location.href = "/mesa"; 
  };

  return (
    <div class="w-full max-w-2xl mx-auto space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.id}
            onClick={() => seleccionarYJugar(cat.id)}
            class="group relative text-left overflow-hidden rounded-2xl border border-gray-800 bg-surface hover:border-neon transition-all duration-300 transform hover:-translate-y-1 hover:shadow-neon h-48"
          >
            {/* Capa de Imagen de Fondo (Placeholder seguro si imgUrl está vacío) */}
            <div 
              class={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110 ${cat.imgUrl ? '' : 'bg-gradient-to-br from-gray-900 to-black opacity-80'}`}
              style={cat.imgUrl ? `background-image: url('${cat.imgUrl}'); opacity: 0.4;` : ''}
            />

            {/* Capa de Contenido */}
            <div class="absolute inset-0 p-5 flex flex-col justify-between z-10">
              <div class="flex justify-between items-start">
                <h3 class="text-xl font-black text-white uppercase tracking-wide">
                  {cat.title}
                </h3>
                {/* Emoji grande que compensa la falta de imagen */}
                <span class="text-4xl drop-shadow-md">{cat.emoji}</span>
              </div>
              
              <p class="text-sm text-gray-300 font-medium leading-snug bg-black/40 p-2 rounded-lg backdrop-blur-sm">
                {cat.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}