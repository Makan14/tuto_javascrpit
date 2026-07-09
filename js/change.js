//pr modifier l attribut d1 element html
let baliseImage = document.getElementById("monImage")

// setAttribut prend 2 parametre l attribut que je veux modif et le second la nvll valeur que he veut attribuer
baliseImage.setAttribute("alt", "new alt")

// 1 autre methode pr modifier
baliseImage.alt = "new alt2"

//pr madd 1 class
let firstItem = document.getElementById("first")
firstItem.classList.add("newClass")

//pr supp la class impair
firstItem.classList.remove("impaire")
