# 🍵 Imperio del Té

Juego incremental infinito sobre el té. Empiezas recolectando hojas a mano y acabas siendo el mayor proveedor de té y teaware del mundo (y más allá).

Un único archivo (`index.html`) con HTML, CSS y JS, sin dependencias ni build.

## Cómo se juega

1. **Recolecta hojas** con clic o con la barra espaciadora: cada clic suma monedas.
2. **Contrata recolectores** y compra **tés**: producen monedas solos.
3. **Teaware** (barro, porcelana, cristal…): produce por sí mismo y potencia al té de su mismo nivel.
4. **Mejoras**: compras únicas que multiplican tu producción.
5. **Dinastía**: reinicio con bonus permanente (+20 % de ingresos por punto de legado).

La línea de objetivo bajo la cabecera te indica el siguiente paso. En móvil, la pestaña Cosecha incluye "Siguiente compra" para no tener que cambiar de pestaña.

## Contenido

- **10 niveles de té**, del recolector al blanco, verde, amarillo, oolong, negro y pu-erh, más tres inventados (lunar, de nebulosa y del tiempo).
- **10 materiales de teaware**: arcilla Yixing, porcelana, cristal, hierro fundido, plata y jade, más cuatro inventados (cristal de aurora, aleación de meteorito, cerámica de antimateria y porcelana temporal).
- **13 mejoras**, **26 logros** (+2 % de ingresos cada uno) y **13 rangos** (+5 % cada uno), hasta "Entidad cósmica del té".
- Hitos de ×2 al llegar a 25, 50, 100… unidades de cada edificio.
- Progreso offline (hasta 12 h), autoguardado y exportar/importar partida.
- Interfaz responsive con tema claro/oscuro automático y soporte de safe areas de iOS.

## Publicar en GitHub Pages

1. Sube `index.html` a la raíz del repo.
2. En **Settings → Pages**, elige la rama (`main`) y la carpeta `/ (root)`.
3. Espera un minuto y abre `https://<usuario>.github.io/<repo>/`.

## Guardado

La partida se guarda en `localStorage` con la clave `imperioTe1`, de forma automática cada 15 segundos y al cerrar la pestaña. Desde la pestaña Cosecha puedes guardar, exportar, importar o borrar la partida.

## Ajustar el equilibrio

Todo está al principio del `<script>`:

- `G`: costes base (`b`) y producción base (`v`) de tés y teaware.
- `UP`: mejoras (coste y multiplicador).
- `RK`: rangos y umbrales.
- `A`: logros y sus condiciones.
- El crecimiento de coste por unidad es `1.15` (funciones `cost` y `amt`).