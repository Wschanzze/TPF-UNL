# Prompt para generar la landing page — Opción B del TFC

Copiá y pegá este prompt en la herramienta que vayas a usar para generarla (Claude, v0, Lovable, etc.)

---

## PROMPT

Quiero que crees una landing page completa, moderna y estética en React (con Tailwind CSS y componentes shadcn/ui), de una sola página y totalmente responsive, para presentar el proyecto de Trabajo Final de Carrera de la Licenciatura en Administración Agraria titulado:

**"Detección de rebrote de leñosas (aromito) y cumplimiento de la Ley de Bosques mediante drones, imágenes satelitales e inteligencia artificial"**

### Contexto del proyecto
El trabajo desarrolla un sistema que detecta y cuantifica el avance del rebrote de leñosas (aromito/espinillo, *Vachellia caven*) sobre potreros ganaderos del norte de Entre Ríos (región del Espinal — Feliciano, Federal, La Paz), comparando imágenes de dron en dos momentos distintos, procesadas con Pix4D y analizadas con un modelo de detección de objetos (YOLO). Los resultados se cruzan espacialmente con la cartografía oficial del Ordenamiento Territorial de Bosque Nativo (OTBN) de Entre Ríos (Ley Provincial 10.284 y Ley Nacional 26.331) para determinar en qué zonas el control de la vegetación leñosa es legalmente posible (categoría verde/amarilla) y en cuáles no (categoría roja).

### Estructura de contenido (secciones, en este orden)

1. **Hero**: título del proyecto, bajada breve ("Del monte a la decisión: teledetección + IA + marco legal para el manejo ganadero en el Espinal entrerriano"), imagen o ilustración de fondo relacionada a campo/monte nativo/dron, botón CTA tipo "Ver metodología".
2. **El problema**: por qué el rebrote de leñosas es un problema productivo real (reduce oferta de forraje, dificulta el manejo del rodeo) y por qué la Ley de Bosques complica cualquier intervención sin un diagnóstico legal previo.
3. **La solución / cómo funciona**: línea de tiempo o pasos numerados del pipeline: (1) Vuelo de dron en 2 fechas → (2) Procesamiento con Pix4D (ortomosaico georreferenciado) → (3) Detección de rebrote con YOLO → (4) Cruce espacial con el mapa OTBN (geopandas) → (5) Mapa final de manejo focalizado.
4. **Tecnologías utilizadas**: tarjetas o íconos para Dron + cámara, Pix4D/WebODM, Python (YOLO, OpenCV, scikit-learn), geopandas, QGIS, Streamlit. Breve descripción de qué hace cada una.
5. **Marco legal**: explicación simple de las tres categorías del OTBN (Rojo = prohibido desmontar, Amarillo = uso sustentable posible con autorización, Verde = transformable) y cómo el proyecto las usa como capa de decisión.
6. **Por qué importa / originalidad**: combina teledetección + normativa ambiental, algo poco explorado; aplicación directa a la ganadería de cría del norte entrerriano.
7. **Región de estudio**: mención a Feliciano, Federal, La Paz — espacio para un mapa o imagen satelital ilustrativa.
8. **Equipo / cátedra**: espacio con placeholders para nombres del grupo, universidad (UNAJ), cátedra y fecha de entrega.
9. **Footer**: contacto o placeholder de link a repositorio/documento completo.

### Estética y estilo visual
- Paleta de colores: base clara/blanca con un color acento **marrón tierra/ocre** (como el usado para identificar la "Opción B" en el documento original, algo tipo `#8B5E3C` o similar) combinado con verdes oscuros para lo relacionado a vegetación/monte y un gris carbón para textos. Evitar verde brillante genérico de "agro corporativo" — buscar algo más terroso y sobrio, coherente con "monte nativo" y no con "agricultura extensiva".
- Tipografía: una serif o slab-serif para títulos (transmite seriedad académica) combinada con una sans-serif limpia para el cuerpo de texto.
- Diseño: mucho espacio en blanco, secciones bien delimitadas, iconografía simple tipo line-icons (no clipart genérico), alguna animación sutil al hacer scroll (fade-in), navbar fijo con anclas a las secciones.
- Debe verse profesional y como un producto real, no como una diapositiva — pensá en el estilo de landing pages de startups agtech (dashboards con datos, mapas, tarjetas de features) pero adaptado a un trabajo académico.
- Mobile-first, totalmente responsive.
- Estructurá el código en componentes React reutilizables (Navbar, Hero, ProblemSection, HowItWorks, TechStack, LegalFramework, StudyArea, Team, Footer), usando Tailwind para estilos y componentes de shadcn/ui donde tenga sentido (Card, Badge, Button, Separator). Usar lucide-react para los íconos.
- Agregar animaciones sutiles de scroll (fade-in / slide-up al entrar en viewport).

### Tono del copy
Profesional pero claro, sin jerga innecesaria — pensado para que lo lea tanto un/a tutor(a) de cátedra como alguien del campo que no maneja términos técnicos de teledetección.
