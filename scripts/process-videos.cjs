/**
 * Genera las versiones web de los videos de `public/videos`.
 *
 * Los originales (4K, 45–50 MB) viven en `assets/videos-originales/` (FUERA
 * de public, para no desplegarlos). Por cada uno se escribe en
 * `public/videos/`:
 *   · <nombre>.webm         VP9 1080p (más ligero; lo usan Chrome/Edge/Firefox)
 *   · <nombre>.mp4          H.264 1080p (lo reproduce cualquier navegador)
 *   · <nombre>-movil.mp4    H.264 540p para celular (solo con `movil: true`)
 *   · <nombre>-av1.mp4, <nombre>-movil-av1.mp4  AV1 (solo con `av1: true`)
 *   · <nombre>-poster.webp  cuadro que se ve antes de reproducir
 *
 *   node scripts/process-videos.cjs           (solo lo que falta o cambió)
 *   node scripts/process-videos.cjs --force   (regenera todo)
 *
 * Requiere `ffmpeg` en el PATH. Para agregar un video: deja el original en
 * assets/videos-originales/<nombre>.<ext>, agrégalo a VIDEOS y vuelve a correr.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const SRC_DIR = path.join(__dirname, "..", "assets", "videos-originales");
const OUT_DIR = path.join(__dirname, "..", "public", "videos");

/**
 * audio:  false → se exporta SIN pista de sonido (videos de fondo/demo).
 * poster: segundo del cuadro que se usa como póster.
 * crf:    calidad VP9 (más alto = más ligero).
 * mp4:    calidad y tope de bitrate del MP4 (si se omite, MP4_DEFAULT).
 * movil:  true → genera además la versión ligera para celular.
 * av1:    true → versiones AV1. A 8 MB el H.264 embarraba las partículas y el
 *         texto chico; el AV1 no. El H.264 queda de respaldo.
 * webm:   false → solo MP4. Las partículas de la historia comprimen fatal en
 *         VP9: con crf 40 salía de 62 MB (¡más que el original!) contra 36 MB
 *         del MP4, y tardaba 18 min. El MP4 lo reproduce cualquier navegador.
 */
const MP4_DEFAULT = { preset: "medium", crf: 26, maxrate: 3500 };
const MP4_MOVIL = { kbps: 400, width: 960 };
const AV1 = { kbps: 560, width: 1920 };
const AV1_MOVIL = { kbps: 400, width: 1280 };
const VIDEOS = [
  {
    name: "historia-sicamet",
    audio: true,
    poster: 96,
    webm: false,
    mp4: { preset: "slow", crf: 29, maxrate: 2000 },
    movil: true,
    av1: true,
  },
  { name: "portal-certificados", audio: false, poster: 20, crf: 36 },
];

const force = process.argv.includes("--force");
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
const mb = (f) => `${(fs.statSync(f).size / 1024 / 1024).toFixed(1)} MB`;
const fresh = (out, src) => !force && fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs;

fs.mkdirSync(OUT_DIR, { recursive: true });
const originals = fs.readdirSync(SRC_DIR);

for (const v of VIDEOS) {
  const file = originals.find((f) => path.parse(f).name === v.name);
  if (!file) {
    console.log(`✗ ${v.name}: no está en assets/videos-originales`);
    continue;
  }
  const src = path.join(SRC_DIR, file);
  const out = (ext) => path.join(OUT_DIR, `${v.name}${ext}`);
  const scale = ["-vf", "scale=1920:-2"];
  const h264 = (dest, { preset, crf, maxrate, width = 1920 }) =>
    ff([
      "-i", src, "-vf", `scale=${width}:-2`,
      "-c:v", "libx264", "-preset", preset, "-crf", String(crf),
      "-maxrate", `${maxrate}k`, "-bufsize", `${maxrate * 2}k`, "-pix_fmt", "yuv420p",
      ...(v.audio ? ["-c:a", "aac", "-b:a", "128k"] : ["-an"]),
      "-movflags", "+faststart",
      dest,
    ]);

  const audio = v.audio ? ["-c:a", "aac", "-b:a", "96k"] : ["-an"];
  // Dos pasadas: reparte mejor los datos cuando el peso total está fijado.
  const h264Ligero = (dest, { kbps, width }) => {
    const log = path.join(os.tmpdir(), `${v.name}-2pass`);
    for (const pass of ["1", "2"]) {
      ff([
        "-i", src, "-vf", `scale=${width}:-2`,
        "-c:v", "libx264", "-preset", "slow", "-b:v", `${kbps}k`,
        "-pass", pass, "-passlogfile", log, "-pix_fmt", "yuv420p",
        ...audio, "-movflags", "+faststart", dest,
      ]);
    }
  };
  const av1 = (dest, { kbps, width }) =>
    ff([
      "-i", src, "-vf", `scale=${width}:-2`,
      "-c:v", "libsvtav1", "-preset", "5", "-b:v", `${kbps}k`, "-pix_fmt", "yuv420p",
      ...audio, "-movflags", "+faststart", dest,
    ]);

  if (v.av1 && !fresh(out("-av1.mp4"), src)) av1(out("-av1.mp4"), AV1);
  if (v.av1 && v.movil && !fresh(out("-movil-av1.mp4"), src)) {
    av1(out("-movil-av1.mp4"), AV1_MOVIL);
  }
  if (v.webm !== false && !fresh(out(".webm"), src)) {
    ff([
      "-i", src, ...scale,
      "-c:v", "libvpx-vp9", "-crf", String(v.crf), "-b:v", "0",
      "-deadline", "good", "-cpu-used", "4", "-row-mt", "1",
      ...(v.audio ? ["-c:a", "libopus", "-b:a", "96k"] : ["-an"]),
      out(".webm"),
    ]);
  }
  if (!fresh(out(".mp4"), src)) {
    h264(out(".mp4"), v.mp4 ?? MP4_DEFAULT);
  }
  if (v.movil && !fresh(out("-movil.mp4"), src)) {
    h264Ligero(out("-movil.mp4"), MP4_MOVIL);
  }
  if (!fresh(out("-poster.webp"), src)) {
    ff([
      "-ss", String(v.poster), "-i", src, "-frames:v", "1",
      "-vf", "scale=1280:-1", "-c:v", "libwebp", "-quality", "82",
      out("-poster.webp"),
    ]);
  }

  console.log(
    `✓ ${v.name}: ${mb(src)} →${v.webm !== false ? ` webm ${mb(out(".webm"))} ·` : ""} mp4 ${mb(out(".mp4"))} ·${v.movil ? ` móvil ${mb(out("-movil.mp4"))} ·` : ""} póster ${mb(out("-poster.webp"))}`,
  );
}
