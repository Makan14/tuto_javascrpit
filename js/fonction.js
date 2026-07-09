//1 fonction est 1 bloc de code reutilisable qui effectu 1 tache specifique

function direBonjour(){
    console.log("Bonjour !");
    
}

//je reutilise ma fonction ici pr l afficher dans la console
direBonjour() 

//fonction avc 1 parametre qui contient 1 valeur quand je l appel
function direUnMot(mot){
    console.log(mot);
    
}

direUnMot("salut")
direUnMot("bye")


//fonction qui va prendre en parametre 2 valeurs qui sn ds nombre qui vont retourner l addition de ces 2 nombre
function addition(x, y){
    return x + y;
}

let somme = addition(1,2)
console.log(somme);  
