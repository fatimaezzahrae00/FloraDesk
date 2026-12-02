import { getData } from "./api.js";
import {displayCartes} from "./ui.js"
displayCartes(await getData())

getData()
// export function getTotalCategories(plants){
//     let total = 0
//     let totalValue = 0
//     plants.forEach(element => {
//         total += element.quantity
//         totalValue += element.price * element.quantity
//     });
//     document.getElementById("kpi-references").textContent = list.length;
//     document.getElementById("kpi-quantity").textContent = totalQuantite;
//     document.getElementById("kpi-value").textContent = ${totaleValue} DH;
// }
// }
