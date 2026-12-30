# 🍵 Imperio del Té

Juego incremental sobre el té y el teaware. Empiezas recogiendo hojas y acabas siendo el mayor proveedor del mundo. Funciona en el navegador, también en móvil, y guarda tu partida solo.

## Primeros pasos

1. En **Cosecha**, toca para recoger hojas. Cada toque da monedas.
2. En **Compras**, contrata recolectores y compra tés. Producen monedas solos, también mientras no estás (con un límite de horas).
3. El selector ×1, ×10, ×100, Hito y Máx cambia cuántas unidades compras de golpe. Hito compra hasta la siguiente duplicación de producción.
4. Según avances se desbloquean el teaware, las mejoras, las ceremonias, los pedidos y las mezclas.

## Las pestañas

- **Cosecha:** recolección, pedidos y mezcla rápida.
- **Compras:** tés y materiales de teaware.
- **Mezclas** (antes Ceremonias): taller de mezclas y ceremonias.
- **Mejoras:** mejoras, dinastía, desafíos y Herencia.
- **Progreso:** ruta, estadísticas, logros, reliquias y títulos.
- **Cielo:** aparece con tu primera Ascensión.

## Hojas doradas, pedidos y mezclas

- Las **hojas doradas** aparecen un momento. Tócalas rápido: dan monedas o un frenesí ×7, y a veces una reliquia.
- Los **pedidos** piden producir cierta cantidad de un té o teaware en un tiempo límite. Dan monedas o un frenesí.
- Las **ceremonias** se activan al reunir 10, 40 y 100 unidades de un té y de su teaware pareja. Cada nivel da un bonus.
- Las **mezclas** combinan un té y un teaware durante 10 minutos, con ventajas y a veces desventajas.

## La ruta

Cada dinastía tiene tres capítulos: Fundamentos, Casa de té y Gran obra. Cada uno da una ventaja al completarlo.

## Dinastías y legado

Al acumular 1 T en una partida puedes **fundar una dinastía**. Reinicias monedas, edificios y mejoras, pero ganas **legado**.

- El legado multiplica tus ingresos para siempre.
- También se gasta en **Herencia**, con mejoras permanentes.
- Cada dinastía cambia un detalle visual, y cada 5 empieza una nueva **era**.
- Puedes elegir un linaje y un decreto, y cumplir metas para ganar sellos.

## Ascensión y Casa de té celestial

Con la **Gran Obra del Té** puedes **ascender**. Reinicias monedas, edificios y mejoras, pero conservas el legado y la Herencia.

- Cada estrella da +50 % de ingresos.
- La primera quita el reposo de las mezclas, la segunda trae más hojas doradas y la tercera triplica los ingresos.
- La Gran Obra cuesta más tras cada Ascensión.
- La primera estrella abre la **Casa de té celestial**: envíos de 1, 4 o 10 horas que traen esencia para mejoras y, con suerte, tés celestiales.

## Universo espejo

Al **colapsar la galaxia** (Progreso → Antimateria) puedes repetir con las reglas de siempre o ir al **universo espejo**. El espejo da el doble de hojas de antimateria, pero el té caduca.

- Los tés no dan monedas al momento: llenan la reserva de **Té fresco**, en Cosecha. La cosecha manual, el recolector y el teaware pagan como siempre.
- **Vender** cobra toda la reserva. No toca el tarro.
- La reserva pierde la mitad cada 10 minutos.
- Caben 60 segundos de producción de té, más 4 por cada unidad de teaware (máximo 30 minutos). Lo que no cabe se pierde.
- Cada minuto de producción perdida, por caducar o no caber, da **1 pu-erh** del espejo (distinto de los años de la Cava).

### El tarro sellado

- **Sellar tarro 2 h** mueve té de la reserva al tarro, hasta el 25 % de la capacidad. Solo se puede sellar una vez: no se rellena mientras esté ocupado.
- Dentro del tarro el té no caduca, también con el juego cerrado.
- A las 2 h **madura** y vale un 50 % más. Se queda en el tarro, sin caducar, hasta que pulses **Vender tarro maduro**.
- **Abrir y vender tarro (sin bonus)** cobra antes de tiempo solo su valor, y lo deja libre.

### Mejoras con pu-erh

| Mejora | Efecto | Coste |
|---|---|---|
| Venta automática | Vende la reserva sola, también offline, y el tarro al madurar. Púlsala para pausarla y poder llenar el tarro | 30 |
| Tarro mayor | El tarro admite el 50 % de la capacidad | 20 |
| Bodega fría (3 niveles) | La mitad se pierde a los 15, 20 y 25 min | 25, 50 y 75 |

## Consejos

- Si no sabes qué hacer, mira la línea de objetivo bajo la cabecera.
- Usa los frenesíes para acumular y luego comprar en grande.
- Exporta tu partida de vez en cuando.

## Para desarrolladores

HTML, CSS y JavaScript sin dependencias ni build. Para jugar en local, abre `index.html` en el navegador.