
//je cree 1 objet et lae
const personne = {
    nom : "doe",
    prenom : "john",
    age : 30,
// je cree une methode direBonjour avc 1 fonction anonyme
    direBonjour : () => {
        console.log("bonjour");
        
    },
    presentation : function(){
        console.log("je m appel " + this.prenom + " " + this.nom);
        
    }
}

//je recupere les clé et valeurs de mon objet
let nom = personne.nom // ou bien personne.["nom"]
console.log(nom);

//j appel ma methode
personne.direBonjour()

//j ajoute une nouvelle propriete à mn objet
personne.profession = "developpeur";
console.log(personne);


// pr supp 1 propriete
delete personne.profession;
console.log(personne);

//j appel ma methode
personne.presentation()

