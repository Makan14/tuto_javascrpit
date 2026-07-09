//1 class permet de crée des objets, elle definit les propriétés (clé, valeur) et ls méthodes 

class Personne{
//je crée la methode constructor(pr appelé l objet) et les propriétés nom prenom age
    constructor(nom,prenom,age){
        this.nom = nom;
        this.prenom = prenom;
        this.age = age;
    }

    //je cree 1 fonction direBonjour et presentation
    direBonjour(){
        console.log("bonjour");
        
    }

    presentation(){
        console.log("je m appel " + this.prenom + " " + this.nom);
        
    }

}

//je cree un objet (en utilisant new) pr verifier que le constructor fonctionne
let personne = new Personne("doe", "john", 30)
console.log(personne);

let personne2 = new Personne("doe", "jane", 25)
console.log(personne2);

//je vais utiliser la methode direBonjour sur mn objet personne et la methode presentation sur mn objet personne2
personne.direBonjour()
personne2.presentation()

//HERITAGE

//la class developpeur heritera des proprietes et ds methodes de la class personne et je vais rajouter la propriete poste et la methode ecrireCode
class Developpeur extends Personne{
    constructor(nom, prenom, age, poste){
        //super va faire appel au constructor de la class parents (Personne)
        super(nom, prenom, age)

        //je rajoute la propriete poste
        this.poste = poste
    }

    //je cree la methode ecrireCode
    ecrireCode(){
        console.log("je code");
        
    }
}

//je cree 1 objet
let dev = new Developpeur("musk", "elon", 52, "fullstack")
console.log(dev);

//j appel les methodes dans la class parents (Personne)
dev.direBonjour()
dev.presentation()
dev.ecrireCode()


