import { displayCartes  } from "./ui.js"
import { getTotalCategories } from "./script.js"

export function inpSearch(plants) {
    const searchInput = document.getElementById('filterInput')

    searchInput.addEventListener('input', () => {
        const text = searchInput.value.toLowerCase().trim()
        const result = plants.filter(p => p.name.toLowerCase().includes(text))
        displayCartes(result)
    })
}
export function filcat(plants) {
    const categoryFilter = document.getElementById('categoryFilter')

    categoryFilter.addEventListener('change', (e) => {
        const result1 = plants.filter(p => {
        return e.target.value === "all" || p.category === e.target.value
        });
          displayCartes(result1)
    })
}
export function sortPlants(plants) {
    const sortSelect = document.getElementById('sortSelect')

    sortSelect.addEventListener('change', (e) => {
        const result = [...plants]   
        const sort = e.target.value

        if (sort === 'nom-az')  result.sort((a, b) => a.name.localeCompare(b.name))
        if (sort === 'nom-za')  result.sort((a, b) => b.name.localeCompare(a.name))
        if (sort === 'price-c') result.sort((a, b) => a.price - b.price)
        if (sort === 'price-d') result.sort((a, b) => b.price - a.price)
        if (sort === 'stock-c') result.sort((a, b) => a.quantity - b.quantity)
        if (sort === 'stock-d') result.sort((a, b) => b.quantity - a.quantity)

        displayCartes(result)
    })
}