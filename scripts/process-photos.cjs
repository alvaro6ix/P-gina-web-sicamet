/**
 * Optimiza las fotos reales de `public/img`.
 *
 * Los archivos que entrega el cliente vienen de cámara (3–7 MB cada uno) y se
 * usan como `background-image`, donde next/image NO puede optimizarlos.
 *
 *   node scripts/process-photos.cjs
 *
 * Lee los originales de `assets/fotos-originales/*-src.jpg` (FUERA de public,
 * para no desplegar 16 MB que nadie descarga) y escribe el WebP en
 * `public/img/`. Para agregar una foto: déjala ahí como `<nombre>-src.jpg` y
 * vuelve a correr el script.
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SRC_DIR = path.join(__dirname, "..", "assets", "fotos-originales");
const OUT_DIR = path.join(__dirname, "..", "public", "img");
const MAX_W = 1600;
const QUALITY = 78;

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const files = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith("-src.jpg"));
  if (!files.length) {
    console.log("No hay archivos *-src.jpg en assets/fotos-originales");
    return;
  }
  for (const file of files) {
    const from = path.join(SRC_DIR, file);
    const name = file.replace(/-src\.jpg$/, ""); 
    const to = path.join(OUT_DIR, `${name}.webp`);
    const before = fs.statSync(from).size;

    await sharp(from)
      .rotate() // respeta la orientación EXIF
      .resize({ width: MAX_W, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(to);

    const after = fs.statSync(to).size;
    const kb = (n) => `${Math.round(n / 1024)} KB`;
    console.log(
      `${file} → ${name}.webp   ${kb(before)} → ${kb(after)}  (-${Math.round(
        (1 - after / before) * 100,
      )}%)`,
    );
  }
})();
