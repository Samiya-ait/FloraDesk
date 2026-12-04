// import { api, api_ville } from "./config.js";

export async function getPlants() {
    try {
        const response = await fetch("../plants.json")
        if (!response.ok) {
            throw new Error(`erreur: ${response.status}`);
        }
        let data = await response.json()
        return data.plants


    } catch (error) {
        console.error(error.message);
    }
}

export async function getCoordinates(city) {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`)
        if (!response.ok) {
            throw new Error(`erreur: ${response.status}`);
        }
        let data= await response.json()

        if (!data.results) {
            throw new Error("Ville introuvable");
        }
        
        const result=data.results[0];
        const latitude=result.latitude
        const longitude=result.longitude
        return {latitude,longitude}
        
    } catch(error) {
        console.error(error.message);
    }

}

export async function getForecast(coordinates){
    try{
        const response=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
        if(!response.ok){
            throw new Error(`erreur:${response.status}`)
        }
        let data=await response.json()
        let results=data.current
        return results
        
        
    } catch(error) {
        console.error(error.message);
    }
}




 
