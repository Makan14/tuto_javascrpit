let age = 18

//je vais utiliser la condition if pr savoir si l age de l utilisateur et superieur oui egal à 18
if (age>=18) {
    console.log("la personne est majeure.");
//sinon la personne est mineure    
}else{
    console.log("la personne est mineure");
    
}

let score = 85

if (score >= 90 ) {
    console.log("excellent");

//else if permet de verifier 1 autre condition si la 1er est fausse 
} else if (score >= 70){
    console.log("bien joué");
    
}


let temperature = 25

if (temperature > 30) {
    console.log("il fait tres chaud");
    
} else if (temperature > 20){
    console.log("cst une journée agréable");
    
}else{
    console.log("il fait un peu frais");
    
}