const fs = require("fs");
// readFileSync("fs01.txt", "utf-8") → lit le fichier et retourne son contenu.
const data = fs.readFileSync("fs01.txt", "utf-8");

console.log("Contenu du fichier :");
console.log(data);
