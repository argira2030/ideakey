# Cómo ampliar las tarjetas por ayuntamiento · 22/11/2026

Todo se edita en `tarjetas-datos.js` y se copia a los dos HTML con `node inyectar.js`.

## Lo que hace hoy el municipio
En IDEAKEY (y en Trámites vía `?mun=`) la persona elige ciudad: Bilbao, Getxo, Basauri, Leioa, Vitoria-Gasteiz, Donostia, Barakaldo, Sestao u «Otra ciudad».
- **Ordena, no oculta.** Las tarjetas de su ayuntamiento van primero y llevan la etiqueta «Tu ayuntamiento». Las demás siguen ahí.
- Una ficha es «de tu ayuntamiento» si su id está en la lista del municipio (`MUNS[3]`) o si su organismo está en `MUNS[2]`.

## Cobertura actual (según `tarjetas-datos.js`)
| Municipio | Fichas |
|---|---|
| Bilbao | avisar-problema, info (+plazos, +seguimiento), volante de empadronamiento, AES, 6 de Bilbao Ekintza |
| Getxo | avisos, info, volante de empadronamiento |
| Leioa | avisos, info |
| Basauri, Vitoria-Gasteiz, Donostia, Barakaldo, Sestao | solo avisos |

Ojo: en esos cinco municipios la «ficha para pedir información» (`MUNS[4]`) es la de **avisos**, no una de información pública. Es un comodín, no una ficha de ese trámite.

## Añadir una ficha a un municipio (5 pasos)
1. **La ficha existe y está contrastada** en `tramites/index.html` (fuente oficial, fecha). No se añade una tarjeta sin ficha.
2. `FICHAS`: añadir `"id":["Título","Organismo"]` (el organismo tal como lo escribe `MUNS[2]`).
3. `MUNS`: en la fila de la ciudad, añadir el id a la lista de fichas (posición 3). Si es su ficha de información pública, ponerlo también en la posición 4.
4. `NEC`: añadir `["id"]` al grupo que toque (`avisos`, `ayuntamientos`, `empadronamiento`, `ayudas`…).
5. Ejecutar `node inyectar.js ../argira/tramites/index.html ../argira/ideakey/index.html` y probar la tarjeta en las dos apps.

## Añadir una ciudad nueva
Nueva fila en `MUNS`: `[id, nombre, [organismos], [fichas], ficha-info, [alias]]`. Aparece sola en el selector.

## Filtro opcional «Mostrar solo mi ciudad» (APLICADO el 22/11/2026)
- Al elegir ciudad aparece, solo en los grupos municipales, el botón **«Mostrar solo [ciudad]»**. Está apagado de partida: cada persona decide. No se guarda (como la ciudad en IDEAKEY).
- Grupos municipales = los que llevan `"mun":1` en `NEC` (`avisos`, `ayuntamientos`, `empadronamiento`). Para marcar otro grupo, añadir `"mun":1` y ejecutar `inyectar.js`.
- Con el filtro, la línea de estado dice «Solo se muestra Barakaldo». Si la ciudad no tiene ficha en ese grupo, lo dice («aún no hay ficha en este apartado»), no rellena con un comodín, y deja «No encuentro lo mío» y el botón para volver a ver todas.
- No afecta a DNI, Lanbide, SEPE, Etxebide, Gobierno Vasco ni Estado.
- Código: `pinta` y el botón `#tj-so` en `ideakey/index.html`; `necPinta` y el botón `#nec-so` en `tramites/index.html`.
- Resultado probado: Barakaldo en «Avisar de un problema» pasa de 8 tarjetas a 1; Bilbao en «En un ayuntamiento», a 3.
