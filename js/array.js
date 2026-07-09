let fruits = ["pomme","banane","orange"];

let premierFruit = fruits[0];
console.log(premierFruit);

//je peut remplacer 1 element du tableau
fruits[2] = "kiwi";
console.log(fruits);

// pr add 1 element de mon tableau
fruits.push("raisin")
console.log(fruits);

// supp le dernier element du tableau
fruits.pop()
console.log(fruits);

//pr add 1 element au debut de mon tableau
fruits.unshift("mangue")
console.log(fruits);

//supp le 1er element de notre tableau
fruits.shift()
console.log(fruits);

//pr connaitre le nombre d elemnt dns 1 tableau (sa longueur)
let longueur = fruits.length
console.log(longueur);

//les boucles pr parcourir chaque element de mon tableau
for(let i = 0; i < fruits.length; i++){
    console.log(fruits[i]); 
    
}

//boucle for in pr afficher chaque indice du tableau
for(let i in fruits){
    console.log(i);
    
}

//for of pr recup ls elements dsn l ordre
for(let f of fruits){
    console.log(f);
    
}

//boucle while
let i = 0

while(i < fruits.lenght){
    console.log(fruits[i]);
    i++;
    
}

//pr executer une sur chauqe elements
//dns ls parametre je fais 1 fonction anonyme
fruits.forEach((fruit)=>{
    console.log(fruit);
    
})
