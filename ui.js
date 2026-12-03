

export function displayCartes(data) {
    const container = document.getElementById('liste-plantes')
     container.innerHTML = '' 
    data.forEach((card) => {
        container.innerHTML+= `
        <article class="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <img class="w-full h-44 object-cover" src="${card.image}" alt="${card.name}">
            <div class="p-4">
                <p class="text-xs font-bold text-green-700">${card.category}</p>
                <h3 class="text-xl font-semibold mt-2">${card.name}</h3>
                <p class="italic text-gray-500 text-sm">${card.scientificName}</p>

                <div class="flex gap-4 text-sm text-gray-500 mt-3">
                    <p>${card.exposition}</p>
                    <p>${card.quantity} unités</p>
                </div>
                 <span class="${card.quantity <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'} px-2 py-1 rounded-full text-xs font-semibold">${card.quantity <= 5 ? 'Stock critique' : 'En stock'}</span>
                <div class ="flex justify-between border-t border-gray-200 mt-4 items-center">
                <div class="flex gap-2  pt-3">
                   
                    <button class ="border rounded bg-white hover:bg-red-800 p-2 w-25 text-black"> Supprimer  </button>
                    <button class ="border rounded bg-green-600 p-2 w-25 text-white"> Modifier  </button>
                    
                </div>
                <p class="font-bold">${card.price} DH</p>
                </div>
            </div>
        </article>
        `
    })

     document.getElementById('nombre-plantes').textContent = `${data.length} plantes` 
}
const hidden = document.getElementById('addChannel')
const form = document.getElementById('form')
    hidden.addEventListener('click',()=>{
        form.classList.add('flex')
        form.classList.remove('hidden')
        })
        const closeForm = () => {
    form.classList.add('hidden')
    form.classList.remove('flex')
}
document.getElementById('annuler').addEventListener('click', closeForm)
 
