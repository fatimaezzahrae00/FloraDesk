import { displayCartes } from "./ui.js"

export function inpSearch(plants) {
    const searchInput = document.getElementById('filterInput')

    searchInput.addEventListener('input', () => {
        const text = searchInput.value.toLowerCase().trim()
        const result = plants.filter(p => p.name.toLowerCase().includes(text))
        displayCartes(result)
    })
}