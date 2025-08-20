const fs = require("fs");
//writeFileSync  crée un fichier (ou écrase s’il existe) et écrit dedans.
fs.writeFileSync("fs01.txt", "Ceci est un test");

console.log("Fichier créé avec succès !");
