import 'leaflet/dist/leaflet.css';
import './globals.css';

export const metadata = {
  title: 'AeroMonte | TFC UNL · Monitoreo y Control de Renovales con Drones e IA',
  description:
    'AeroMonte: monitoreo y control de renovales de espinillo (Vachellia caven) con drones, IA y cruce OTBN (Ley 10.284) en el norte de Entre Ríos (Federal y La Paz). Trabajo Final de Carrera — FCA UNL 2026.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Martian+Mono:wght@400;600&family=Onest:wght@400;500;600;700;800&family=Schibsted+Grotesk:ital,wght@0,500;0,600;0,700;0,800;1,400&family=Unbounded:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#08282d] text-[#f7f6f1] antialiased selection:bg-[#e6ff2a] selection:text-[#08282d] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
