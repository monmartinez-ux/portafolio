/**
 * Paleta del portafolio: pares [valor original de la plantilla, valor nuevo].
 * Tomada de "portafolio-digital-2025.pdf":
 *   lavanda (#f0e4f0) para fondos, vino (#84133d) como color principal
 *   y azul cielo (#39a7df / #89c2d9) como acento.
 * Original de la plantilla: crema cálido + verde azulado + naranja.
 */
module.exports = [
  // Fondos (lavanda)
  ['oklch(97.5% .022 82)', 'oklch(96.6% .014 326)'], // --cream       ≈ #f6eef5
  ['oklch(99% .008 82)', 'oklch(99.2% .004 326)'], //   --background  ≈ #fdfbfd
  ['oklch(95.5% .02 82)', 'oklch(93.2% .021 326)'], //  --muted       ≈ #f0e4f0
  // Vino principal (texto, botones, bordes, sombras)
  ['oklch(33% .06 205', 'oklch(36% .13 6'], //           --teal        ≈ #73163a
  ['oklch(15% .03 205', 'oklch(19% .05 6'], //           --overlay     (vino casi negro)
  ['oklch(50% .035 205)', 'oklch(47% .04 340)'], //      --muted-foreground (malva grisáceo)
  // Acento azul cielo (más profundo que #89c2d9 para que se lea sobre lavanda)
  ['oklch(72% .17 62)', 'oklch(57% .11 239)'], //        --accent      ≈ #2c7fb0
];
