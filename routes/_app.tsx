import { type PageProps } from "$fresh/server.ts";

export default function App({ Component }: PageProps) {
  return (
    <html lang="es">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>D.R.I.N.K.I.N.G</title>
        <link rel="stylesheet" href="/styles.css" />
        {/* PWA Manifest (Lo crearemos más adelante) */}
        {/* <link rel="manifest" href="/manifest.json" /> */}
      </head>
      {/* Aplicamos las clases de Tailwind base al body para toda la app */}
      <body class="bg-background text-white min-h-screen flex flex-col font-sans antialiased">
        <Component />
      </body>
    </html>
  );
}