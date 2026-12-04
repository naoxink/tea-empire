# 🍵 Imperio del Té

Juego incremental infinito sobre el té. Empiezas recolectando hojas a mano y acabas siendo el mayor proveedor de té y teaware del mundo (y más allá).

Un único archivo (`index.html`) con HTML, CSS y JS, sin dependencias ni build.

## Cómo se juega

1. **Recolecta hojas** con clic o con la barra espaciadora: cada clic suma monedas.
2. **Contrata recolectores** y compra **tés**: producen monedas solos.
3. **Teaware** (barro, porcelana, cristal…): produce por sí mismo y potencia al té de su mismo nivel.
4. **Mejoras**: compras únicas que multiplican tu producción.
5. **Dinastía**: reinicio con bonus permanente (+10 % de ingresos por punto de legado, y puntos para gastar en Herencia; se necesita 1 T acumulado).

La línea de objetivo bajo la cabecera te indica el siguiente paso. En móvil, la pestaña Cosecha incluye "Siguiente compra" para no tener que cambiar de pestaña.

## Contenido

- **12 niveles de té**: recolector, blanco, verde, matcha, amarillo, oolong, negro y pu-erh, más cuatro inventados (lunar, de nebulosa, del tiempo y primordial).
- **12 materiales de teaware**: bambú, arcilla Yixing, porcelana, cristal, hierro fundido, plata y jade, más cinco inventados (cristal de aurora, aleación de meteorito, cerámica de antimateria, porcelana temporal y cerámica de materia oscura).
- **16 mejoras**, **30 logros** (+2 % de ingresos cada uno) y **13 rangos** (+5 % cada uno), hasta "Entidad cósmica del té".
- **Herencia**: gasta tus puntos de legado en mejoras permanentes (capital inicial, descuento de costes, sinergia, progreso offline y compra automática).
- **Hojas doradas**: aparecen cada pocos minutos; púlsalas para un frenesí ×7 o un pico de monedas.
- Hitos de ×2 al llegar a 25, 50, 100… unidades de cada edificio.
- Progreso offline (hasta 12 h), autoguardado y exportar/importar partida.
- Interfaz responsive con tema claro/oscuro automático y soporte de safe areas de iOS.

## Guardado

La partida se guarda en `localStorage` con la clave `imperioTe2`, de forma automática cada 15 segundos y al cerrar la pestaña. Desde la pestaña Cosecha puedes guardar, exportar, importar o borrar la partida.

## Ajustar el equilibrio

Todo está al principio del `<script>`:

- `G`: costes base (`b`) y producción base (`v`) de tés y teaware.
- `UP`: mejoras (coste y multiplicador).
- `RK`: rangos y umbrales.
- `A`: logros y sus condiciones.
- El crecimiento de coste por unidad es `1.15` (funciones `cost` y `amt`).