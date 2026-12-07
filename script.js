import { getData } from "./api.js";
import {displayCartes} from "./ui.js"
import { inpSearch ,filcat, sortPlants} from "./search.js"  
import {wheather} from "./weather.js"
import { validateForm } from "./validation.js";
const ajouterr=document.getElementById('ajouterr')   ;
displayCartes(await getData())
let plants = []
plants = await getData()
getData()
export function getTotalCategories(plants){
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



getTotalCategories(plants)
displayCartes(plants)
inpSearch(plants)
filcat(plants)
sortPlants(plants)   
wheather()                                         

let form=document.querySelector('form')


form.addEventListener("submit", (e) => {             
    e.preventDefault()
    if (!(validateForm(form))) return

    const plant = {}
    for (let item of form.elements) {
        if (!item.name) continue
        plant[item.name] = item.value
    }

    plant.quantity = Number(plant.quantity)          
    plant.price = Number(plant.price)                

    plants.push(plant)
    displayCartes(plants)
    getTotalCategories(plants)

    form.reset()                                     
    closeForm()                                     
})


const liste_plantes = document.querySelector('#liste-plantes');
liste_plantes.addEventListener('click', (e) => {
    const btn = e.target.closest('#btn-delete');
    let art=e.target.closest("article")
    const btn_edit = e.target.closest('#btn-edit');
    if (btn){

        if (!confirm("Tu es sûr de vouloir supprimer la plante ?")) return;
    
        const id = btn.dataset.id;
        const index = plants.findIndex(plant => String(plant.id) === id);
    
        if (index !== -1) {
            plants.splice(index, 1);
            displayCartes(plants);
            getTotalCategories(plants);
        }
    }
    if (btn_edit){
        showPop()
    }


});
function showPop(){
    form.classList.remove('hidden')
}