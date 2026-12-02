# El Caldero Mágico · web

Web de una sola pantalla para el restaurante El Caldero Mágico (Zaragoza). El
caldero en 3D es el menú: las opciones giran a su alrededor y cada una abre
su panel. Reservas y tarjeta regalo se hacen en el CoverManager del local,
incrustado en la propia web.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera out/, el sitio estático que se publica
```

Publicación en Cloudflare Pages: ver `DEPLOY.md`.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Dirección, horario, teléfono, WhatsApp, enlaces de CoverManager | `lib/local.js` |
| Carta y barra, con precios | `lib/carta.js` |
| Clase de pociones, chocolateadas, eventos, trivial, fichas de reserva | `lib/experiencias.js` |
| Opciones del menú en órbita: textos, color de la poción, objeto | `lib/sections.js` |
| Test de casas: nombres, preguntas, pociones de cada casa | `lib/test.js` |
| Título, descripción para Google y redes, ficha del negocio | `app/layout.jsx` |

Los objetos de la órbita están en `public/recortables/` y los originales, con
el resto del material, en `assets/raw/`.

## Cómo está hecha

- `app/page.jsx`: el estado de la página (sección abierta, reserva, test) y la
  interfaz.
- `components/cauldron/`: la escena 3D. Caldero, poción por shader, vapor,
  brasas, órbita y postprocesado.
- `components/Reserva.jsx`: reserva en dos pasos, ficha del servicio y módulo
  de CoverManager. Las pociones solo se piden en la clase.
- `components/Pociones.jsx` y `Copa.jsx`: selector de pociones con la copa.
- `components/Test.jsx`: el Seleccionador.
- `lib/medir.js`: cada reserva iniciada, sección abierta y test terminado se
  apunta en `dataLayer`, listo para Google Tag Manager o GA4.

## Pendiente de confirmar con el local

- Qué pociones se recomiendan a cada casa (`lib/test.js`): son una propuesta.
- Textos de las fichas de reserva (`lib/experiencias.js`), en especial que la
  clase no incluye comida y cómo funciona la tarjeta regalo.
- Fotos reales de platos y local: hoy no hay ninguna.
- Los nombres de las casas son marcas de terceros; están solo en
  `lib/test.js` por si hay que cambiarlos.
