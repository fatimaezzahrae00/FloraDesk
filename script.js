import { getData } from "./api.js";
import {displayCartes} from "./ui.js"
displayCartes(await getData())
let plants = []
plants = await getData()
getData()
function getTotalCategories(plants){
    let total = 0
    let totalValue = 0
    plants.forEach(element => {
        total += element.quantity
        totalValue += element.price * element.quantity
    });
    document.getElementById("references").textContent = plants.length;
    document.getElementById("unites").textContent = total;
    document.getElementById("valeur").textContent = `${totalValue} DH`;
}
getTotalCategories(plants);