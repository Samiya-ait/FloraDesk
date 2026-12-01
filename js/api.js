
export async function getPlants() {
    try {
        const response = await fetch("../plants.json")
        if (!response.ok) {
            throw new error(`erreur: ${response.status}`);
        }
        let data=await response.json()
        return data.plants


    } catch (error) {
        console.error(error.message);
        throw error;
    }
}
getPlants()