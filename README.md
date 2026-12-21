# Little Homie · Drop 001 (countdown con graffiti)

Página de una sola pantalla, sin desplazamiento. Al abrirla:

1. Una lata de spray aparece en el centro y se sacude (unos 1.5 s).
2. La lata pinta en zigzag el arte completo de Little Homie, con su aura amarilla (unos 5 s).
3. El arte queda de fondo, brillando suave, y aparecen el contador, el botón «Únete» (grupo de WhatsApp) y su frase.

Si el dispositivo tiene activado "reducir movimiento", sale directo el estado final, sin animación.

## Archivos

- `index.html`: la página (estilos, animación de la lata y pintado en canvas).
- `cd.js`: el contador y el botón de WhatsApp. **Aquí se cambian la fecha y el link.**
- `arte.webp`: el arte completo (recortado de su publicación de Instagram). La página le difumina los bordes.

Es HTML, CSS y JavaScript puro. No necesita instalar nada ni compilar. La única dependencia externa son las fuentes de Google Fonts (Permanent Marker y Archivo).

## Lo que falta

- **Link del grupo de WhatsApp:** en `cd.js`, pon el link en `const WA = '';` (ej: `https://chat.whatsapp.com/XXXX`). Mientras esté vacío, el botón muestra un aviso de demo.
- **Hora del drop (confirmada):** viernes 1 de enero de 2027 a las 8:00 PM, hora de RD (UTC-4). Si cambia, se cambia en `TARGET`, dentro de `cd.js`. La página ya no muestra la fecha en texto, solo el contador.
- **Instagram:** la marca es Little Homie; su Instagram sería @littl3homie (falta confirmarlo).

## Probarlo

Abre `index.html` en el navegador, o corre un servidor local en la carpeta:

```
python3 -m http.server 8000
```

y entra a http://localhost:8000

## Publicarlo

Cualquier hosting estático sirve: GitHub Pages, Netlify, Vercel o Cloudflare Pages. Solo hay que subir los 3 archivos en la raíz.
