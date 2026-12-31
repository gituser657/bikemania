/*
Etapa 4, task 2, creare obiect server express
*/
const express = require("express");
//Etapa 4, task 6, folder static
const path = require("path");
const app = express();

//Etapa 4, task 4 
app.set("view engine", "ejs"); // paginile vor fi generate cu EJS

// Etapa 4, task 3 (_dirname), (_filename) (process.cwd())
console.log("Folder index.js:", __dirname); // locatia lui index.js
console.log("Cale fisier:", __filename);
console.log("Folder curent de lucru:", process.cwd()); //folder de unde e instantiat procesul "node" pentru index.js - poate fi oriunde pe server
// end etapa 4, task 3


//Etapa 4, task 6
app.use("/resurse", express.static(path.join(__dirname, "resurse")));
//Etapa 4, task 8 - vector de pagina de principala prin app.get() 
app.get(["/", "/index", "/home"], function(req, res){
    res.render("pagini/index");
});
//end task 8

//Etapa 4, task 9 -- app.get() general 
/* app.get("/*pagina", function(req, res){
    res.render("pagini" + req.url);
});
// end task 9
*/ 

//Etapa 4, task 10 - functie render pentru pagini inexistente
app.get("/*pagina", function(req, res){
    try{
        res.render("pagini" + req.url, function(eroare, rezultatRandare){
            if (eroare){
                if (eroare.message.startsWith("Failed to lookup view")){
                    res.status(404).send("Eroare 404");
                }
                else{
                    res.send("Eroare generica");
                }
            }
            else{
                res.send(rezultatRandare);
            }
        });
    }
    catch (eroare){
        if (eroare.message.startsWith("Cannot find module")){
            res.status(404).send("Eroare 404");
        }
        else{
            res.send("Eroare generica");
        }
    }
});
app.listen(8080);
console.log("Serverul a pornit!");
// end etapa 4, task 2