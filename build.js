// Assembles the public site into dist/ (replaces the old server-side includes).
const fs = require("fs");

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");

for (const dir of ["css", "font", "js", "pdf"]) {
  if (fs.existsSync(dir)) fs.cpSync(dir, `dist/${dir}`, { recursive: true });
}
for (const file of ["favicon.ico", "sheidow-org.png", "weatherIconsMapping.json"]) {
  fs.copyFileSync(file, `dist/${file}`);
}
for (const page of ["index.html", "careers.html", "todo-projects.html", "weather.html"]) {
  const html = fs
    .readFileSync(page, "utf8")
    .replace(/<!--#include virtual="\/([^"]+)"\s*-->/g, (_, f) => fs.readFileSync(f, "utf8").trim());
  fs.writeFileSync(`dist/${page}`, html);
}
