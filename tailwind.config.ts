import { type Config } from "tailwindcss";

export default {
  content: [
    "{routes,islands,components}/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fondos súper oscuros para no cansar la vista en fiestas/bares
        background: "#0a0a0f", 
        surface: "#14141e",    // Para tarjetas, modales y botones secundarios
        
        // La paleta Neón solicitada
        neon: {
          DEFAULT: "#b026ff", // Morado principal vibrante
          glow: "#d946ef",    // Acento fucsia/rosado para hover o highlights
          dark: "#7c3aed",    // Morado oscuro para bordes o elementos inactivos
        }
      },
      boxShadow: {
        // Sombra personalizada para dar el efecto de "brillo neón" a los botones
        'neon': '0 0 10px rgba(176, 38, 255, 0.5), 0 0 20px rgba(176, 38, 255, 0.3)',
      }
    },
  },
} satisfies Config;