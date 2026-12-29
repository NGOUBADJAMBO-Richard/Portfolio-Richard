/**
 * Controle la page d'accueil avant livraison. Usage : npm run check
 *  - chaque texte traduisible a une version anglaise non vide ;
 *  - chaque image, script et style local existe ;
 *  - chaque projet 3D a sa petite capture "-sm" (telephones) ;
 *  - la numerotation "n sur N" suit le nombre reel de projets ;
 *  - chaque lien interne du menu mene a une section.
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const all = (re) => [...html.matchAll(re)].map((m) => m[1]);
const errors = [];

for (const v of all(/data-en(?:-label)?="([^"]*)"/g)) if (!v.trim()) errors.push("traduction vide");

for (const file of all(/(?:src|href)="((?:assets|css|js)\/[^"]+)"/g))
  if (!fs.existsSync(path.join(root, file))) errors.push(`fichier absent : ${file}`);

const works = html.match(/<section class="panel work"[\s\S]*?<\/section>/g) || [];
if (!works.length) errors.push("aucun projet");
works.forEach((w, i) => {
  if (!w.includes(`>${i + 1} sur ${works.length}<`)) errors.push(`numerotation du projet ${i + 1}`);
  const img = (w.match(/src="([^"]+)\.webp"/) || [])[1];
  if (!img || !fs.existsSync(path.join(root, `${img}-sm.webp`))) errors.push(`capture mobile du projet ${i + 1}`);
});

const ids = new Set(all(/ id="([^"]+)"/g));
for (const id of all(/href="#([^"]+)"/g)) if (!ids.has(id)) errors.push(`ancre sans section : #${id}`);

console.log(`${works.length} projets en 3D, ${all(/data-en="([^"]*)"/g).length} textes traduits.`);
errors.forEach((e) => console.error("ERREUR", e));
process.exit(errors.length ? 1 : 0);
