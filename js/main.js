import { getPlants } from "./api.js";
import { quantity, reference, totalMoney } from "./dashboard.js";
import { addPlant, displayPlants } from "./inventory.js";


let plants=await getPlants()
const copyPlants=([...plants])
displayPlants(copyPlants)


reference(copyPlants)
quantity(copyPlants)
totalMoney(copyPlants)


const addBtn=document.querySelector("#addBtn")
const ajModal=document.querySelector("#ajouter")

addBtn.addEventListener("click",(e)=>{
    ajModal.showModal()
})


formAj.addEventListener("submit",(e)=>{
    e.preventDefault()
    addPlant(copyPlants)
    ajModal.close  ()
})




