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
