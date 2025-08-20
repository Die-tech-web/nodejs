// Importer les modules 'fs' et 'path'
const fs = require("fs");
const path = require("path");

// Construire le chemin du fichier fs01.txt
const filePath = path.join(__dirname, "fs01.txt");

// Écrire dans le fichier
fs.writeFileSync(filePath, "Encore un test avec path");

console.log("Fichier écrit via path.join :", filePath);
console.log("cc fs02");

