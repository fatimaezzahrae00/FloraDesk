export async function getData() {
        const response = await fetch ("./plants.json");
        const data = await response.json()
        return data.plants
}

