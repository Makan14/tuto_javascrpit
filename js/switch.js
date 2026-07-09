let jour = "lundi"

switch (jour) {
    case "lundi":
        console.log("cst le debut de la semaine");     
        break; // break pr empecher l execution ds cas suivant
    
    case "vendredi":
        console.log("cst bientot le week end");
        break;

    default:
        console.log("cst un jour ordinaire"); 
        
        break;
}


let note = "b"

switch (note) {
    case "A":
    case "B":
        console.log("Bonne note");
        break;
    
    case "C":
        console.log("moyenne note");
        break;  

    default:
        console.log("besoin de travailler d avantage");
        
        break;
}