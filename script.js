import { getData } from "./api.js";
import {displayCartes} from "./ui.js"
import { inpSearch ,filcat, sortPlants} from "./search.js"  
import {wheather} from "./weather.js"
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
// console.log(await requestCityWeather("safi"))
// requestCityWeather()
const name=document.getElementById('name')
const scientific=document.getElementById('scientificName')
const category=document.getElementById('category')
const quantity=document.getElementById('quantity')
const price=document.getElementById('price')
const image=document.getElementById('image')
const exposition=document.getElementById('exposition')
const atering=document.getElementById('watering');

ajouterr.addEventListener('click' ,()=>{
    const valeurs = {
                    id: Date.now(),
                    name: name.value.trim(),
                    scientificName: scientific.value,
                    category: category.value,
                    quantity: Number(quantity.value),
                    price: Number(price.value),
                    image: image.value,
                    exposition: exposition.value,
                    watering: atering.value
                }
                plants.push(valeurs);
               displayCartes(plants)
               getTotalCategories(plants)

                document.querySelector('form').reset();
                modal.classList.add('hidden');
} )