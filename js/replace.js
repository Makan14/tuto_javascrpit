
//pr remplacer 1 element html
let firstItem = document.getElementById("first")
let firstItemBis = document.createElement("li")

firstItemBis.textContent = "element 1bis"
firstItem.replaceWith(firstItemBis)