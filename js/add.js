//pr add 1 balise
let newLi = document.createElement("li")
newLi.textContent = "Element 4"

let myUl = document.getElementById("list")

//methode appendChild pr add li dns la liste ul
myUl.appendChild(newLi)

//pr generer du code html directement
let li5 = `
            <li>
                <ul>
                    <li>element 5.1</li>
                    <li>element 5.2</li>
                    
                </ul>
            </li>
`

myUl.innerHTML += li5 //+= pr ajouter le nouveau code