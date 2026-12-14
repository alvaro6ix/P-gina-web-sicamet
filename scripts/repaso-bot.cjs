/**
 * Repaso del chatbot: lee logs/chat-*.jsonl y muestra qué conviene enseñarle.
 *
 *   npm run bot:repaso
 *
 * Las respuestas que falten se agregan en src/lib/bot-knowledge.ts (`learned`).
 * Los registros solo existen donde corre el servidor con disco propio (tu PC);
 * en Vercel no se guardan.
 */
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "..", "logs");
const files = fs.existsSync(DIR)
  ? fs.readdirSync(DIR).filter((f) => /^chat-.*\.jsonl$/.test(f)).sort()
  : [];
const rows = files.flatMap((f) =>
  fs.readFileSync(path.join(DIR, f), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)),
);
if (!rows.length) {
  console.log("No hay conversaciones registradas en logs/.");
  process.exit(0);
}

const norm = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

const failed = rows.filter((r) => !r.reply);
// Una respuesta completa cierra con puntuación, enlace o emoji; si acaba en
// letra, dígito o coma, casi seguro se cortó.
const cut = rows.filter((r) => r.reply && /[\p{L}\d,:-]$/u.test(r.reply.trim()) && !/\.(mx|cloud|net)$/.test(r.reply.trim()));
const unsure = rows.filter((r) => r.reply && /no (puedo|cuento con|tengo)|no esta en el alcance/i.test(norm(r.reply)));
const count = new Map();
for (const r of rows) count.set(norm(r.question), (count.get(norm(r.question)) || 0) + 1);
const top = [...count].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 15);

const show = (title, list) => {
  console.log(`\n${title} (${list.length})`);
  for (const r of list.slice(-20)) console.log(`  - ${r.question}${r.reply ? `\n      ${r.reply.replace(/\s+/g, " ").slice(0, 110)}` : ""}`);
};
console.log(`${rows.length} mensajes en ${files.length} días`);
show("Sin respuesta por error", failed);
show("Respuestas cortadas", cut);
show("El bot no supo", unsure);
console.log("\nPreguntas que se repiten");
for (const [q, n] of top) console.log(`  ${n}x  ${q}`);
