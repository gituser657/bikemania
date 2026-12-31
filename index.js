/*
Etapa 4, task 2, creare obiect server express
*/
const express = require("express");
const app = express();

//Etapa 4, task 4 
app.set("view engine", "ejs"); // paginile vor fi generate cu EJS

// Etapa 4, task 3 (_dirname), (_filename) (process.cwd())
console.log("Folder index.js:", __dirname); // locatia lui index.js
console.log("Cale fisier:", __filename);
console.log("Folder curent de lucru:", process.cwd()); //folder de unde e instantiat procesul "node" pentru index.js - poate fi oriunde pe server
// end etapa 4, task 3

app.listen(8080);
console.log("Serverul a pornit!");
// end etapa 4, task 2