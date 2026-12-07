import { getCoordinates, getForecast, getPlants } from "./api.js";
import { quantitee, reference, totalMoney } from "./dashboard.js";
import { rechFilter, sorting } from "./filters.js";
import { addPlant, deleteCard, displayPlants, displayWeather, FillUpdateForm, showWeatherMessage, updateCard } from "./inventory.js";

let plants = await getPlants()
let copyPlants = []

if (!plants) {
    const container = document.querySelector("#container")
    container.innerHTML = ""

    const error = document.createElement("p")
    error.textContent = "erreur de chargement des plantes !!"
    error.classList.add("text-center", "col-span-full")
    container.append(error)
} else {
    copyPlants = ([...plants])
    displayPlants(copyPlants)
}


reference(copyPlants)
quantitee(copyPlants)
totalMoney(copyPlants)

const addBtn = document.querySelector("#addBtn")
const ajModal = document.querySelector("#ajouter")

addBtn.addEventListener("click", (e) => {
    document.querySelector("#errName").textContent = ""
    document.querySelector("#errQty").textContent = ""
    document.querySelector("#errPrice").textContent = ""
    document.querySelector("#formAj").reset()
    ajModal.showModal()
})

formAj.addEventListener("submit", (e) => {
    e.preventDefault()
    addPlant(copyPlants)

    const sorted = sorting(order, rechFilter(copyPlants, searchCard, filter))
    displayPlants(sorted)
})
const cancelAj = document.querySelector("#cancelAj")
cancelAj.addEventListener("click", (e) => {
    ajModal.close()
})

const mfModal = document.querySelector("#modifier")
const suppModal = document.querySelector("#supprimer")

const formUp = document.querySelector("#formUp")

let IdUpdate = null
let IdSupp = null

container.addEventListener("click", (e) => {
    const click = e.target.closest("[data-action]")
    if (!click) return

    const id = click.closest(".carte").dataset.id
    if (click.dataset.action === "modifier") {
        IdUpdate = id
        FillUpdateForm(copyPlants, mfModal, id)
    }

    if (click.dataset.action === "supprimer") {
        IdSupp = id
        suppModal.showModal()
    }
})

formUp.addEventListener("submit", (e) => {
    e.preventDefault()
    updateCard(copyPlants, IdUpdate)

    const sorted = sorting(order, rechFilter(copyPlants, searchCard, filter))
    displayPlants(sorted)
})

const btnDelete = document.querySelector("#eltDelete")
btnDelete.addEventListener("click", (e) => {
    copyPlants = deleteCard(copyPlants, IdSupp)

    const sorted = sorting(order, rechFilter(copyPlants, searchCard, filter))
    displayPlants(sorted)

    suppModal.close()
})

const cancelUp = document.querySelector("#cancelUp")
const cancelDlt = document.querySelector("#cancelDlt")

cancelUp.addEventListener("click", (e) => {
    mfModal.close()
})

cancelDlt.addEventListener("click", (e) => {
    suppModal.close()
})


const cardSearch = document.querySelector("#cardSearch")
const selectCat = document.querySelector("#cat")
const selectTri = document.querySelector("#tri")

let searchCard = ""
let filter = "tous"
let order = "tous"

cardSearch.addEventListener("input", (e) => {
    searchCard = cardSearch.value.trim()
    const sorted = sorting(order, rechFilter(copyPlants, searchCard, filter))
    displayPlants(sorted)
})

selectCat.addEventListener("change", (e) => {
    filter = e.target.value
    const sorted = sorting(order, rechFilter(copyPlants, searchCard, filter))
    displayPlants(sorted)
})

selectTri.addEventListener("change", (e) => {
    order = e.target.value
    const sorted = sorting(order, rechFilter(copyPlants, searchCard, filter))
    displayPlants(sorted)
})

const searchMeteo = document.querySelector("#searchMeteo")
searchMeteo.addEventListener("change", async (e) => {

    const city = searchMeteo.value.trim();
    if (city === "") return;

    showWeatherMessage("téléchargement...")

    const coordinates = await getCoordinates(city)

    if (coordinates === null) {
        showWeatherMessage("Impossible de récupérer la météo, veuillez réessayer")
        return
    }

    if (coordinates.length === 0) {
        showWeatherMessage("ville introuvable !!")
        return
    }
    const weather = await getForecast(coordinates)

    if (weather === null) {
        showWeatherMessage("Impossible de récupérer la météo, veuillez réessayer")
        return
    }

    displayWeather((coordinates[0].name), weather)
})





