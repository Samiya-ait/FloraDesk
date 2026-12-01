import { getPlants } from "./api.js";
import { displayPlants, validation } from "./inventory.js";


const formAj=document.querySelector("#formAj")
const nameInput=document.querySelector("#nom")
const priceInput=document.querySelector("#price")
const qtyInput=document.querySelector("#qty")



formAj.addEventListener("submit",async(e)=>{
    e.preventDefault()
    let name=validation(nameInput,priceInput,qtyInput)
    if(!name){
        return
    }
   
})

let plants=await getPlants()
displayPlants(plants)




const addBtn=document.querySelector("#addBtn")
const ajModal=document.querySelector("#ajouter")

addBtn.addEventListener("click",(e)=>{
    ajModal.showModal()
})