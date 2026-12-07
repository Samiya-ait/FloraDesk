import { quantitee, reference, totalMoney } from "./dashboard.js";


export function validation(name, price, quantity, errName, errQty, errPrice) {
    const nameValue = name.value.trim()
    const priceValue = price.value
    const quantityValue = quantity.value

    const regexNom = /^[a-zA-ZÀ-ÿ ]+$/
    const regexQty = /^(0|[1-9][0-9]*)$/
    const regexPrice = /^\d+(\.\d{1,2})?$/

    errName.textContent = ""
    errQty.textContent = ""
    errPrice.textContent = ""

    if (nameValue === "") {
        errName.textContent = "le champ ne doit pas etre vide"
        errName.classList.add("text-red-600", "text-xs")
        return
    } else if (!regexNom.test(nameValue)) {
        errName.textContent = "pas de chiffres ni de symboles"
        errName.classList.add("text-red-600", "text-xs")
        return
    }
    if (!regexQty.test(quantityValue)) {
        errQty.textContent = "la quantité doit etre >=0"
        errQty.classList.add("text-red-600", "text-xs")
        return
    }
    if (!regexPrice.test(priceValue)) {
        errPrice.textContent = "le prix doit etre >=0"
        errPrice.classList.add("text-red-600", "text-xs")
        return
    }
    return {
        name: nameValue,
        quantity: Number(quantityValue),
        price: Number(priceValue)
    }
}

export function displayPlants(list) {
    const container = document.querySelector("#container")
    container.innerHTML = ""

    if (list.length === 0) {
        const vide = document.createElement("p")
        vide.textContent = "résultats introuvables !!"
        vide.classList.add("w-full", "text-center", "col-span-full")
        container.append(vide)
        return
    }


    list.forEach((elt) => {
        container.innerHTML += `
<div class="carte flex flex-col h-full border border-2 border-[#7B9268] bg-white  rounded-lg" data-id=${elt.id}>
      <img
        src="${elt.image || "../assets/images/no_img.jpg"}"
        alt="${elt.name}"
        class="w-full h-48 object-cover"
      />

      <div class=" p-4 gap-2">
    <h3 class="text-lg font-bold text-[#3f4f33] ">
      ${elt.name || elt.scientificName}
    </h3>

    <span class=" text-xs px-2 py-1 rounded-full bg-[#7B9268] text-[#3f4f33]">
      ${elt.category}
    </span>

    <p class="text-sm text-gray-600">${elt.exposition}</p>
    <div class="flex justify-between items-center text-sm mt-1">
      <span class="text-gray-600">Stock : <strong>${elt.quantity}</strong></span>
      <span class="text-base font-bold text-[#3f4f33]">${elt.price} DH</span>
    </div>
    </div>

    <div class="flex items-center justify-between gap-5 text-xs p-3 bg-[#7B9268]">
    <div>${critiqueStck(elt)}</div>
      <div class="flex gap-4">
        <button data-action="modifier" aria-label="Modifier" >
          <i class="pencil fa-solid fa-pencil fa-xl" style="color: white"></i>
        </button>
        <button data-action="supprimer" aria-label="Supprimer">
          <i   class="trash fa-solid fa-trash fa-xl" style="color: white"></i>
        </button >
      </div>
      </div>
</div>
    `
    })

}

export function addPlant(list) {
    const errName = document.querySelector("#errName")
    const errQty = document.querySelector("#errQty")
    const errPrice = document.querySelector("#errPrice")

    const ajModal = document.querySelector("#ajouter")

    const nameInput = document.querySelector("#nom")
    const priceInput = document.querySelector("#price")
    const qtyInput = document.querySelector("#qty")
    let validate = validation(nameInput, priceInput, qtyInput, errName, errQty, errPrice)
    if (!validate) {
        return
    }
    const exposition = document.querySelector("#exp")
    const category = document.querySelector("#catAj")

    const plantObj = {
        id: `plt-${Date.now()}`,
        name: validate.name,
        scientificName: "-",
        category: category.value,
        exposition: exposition.value,
        watering: "-",
        quantity: Number(validate.quantity),
        price: Number(validate.price),
        image: "../assets/images/no_img.jpg"
    }
    list.push(plantObj)
    reference(list)
    quantitee(list)
    totalMoney(list)
    ajModal.close()
}

function critiqueStck(plant) {
    if (plant.quantity <= 5) {
        return `<span class="  bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">
            Stock critique
        </span>`
    }
    return ""
}

export function FillUpdateForm(list, modal, id) {
    const name = document.querySelector("#nom-mf")
    const category = document.querySelector("#cat-mf")
    const exposition = document.querySelector("#exp-mf")
    const quantity = document.querySelector("#qty-mf")
    const price = document.querySelector("#price-mf")
    const plant = list.find(elt => elt.id === id)
    name.value = plant.name
    category.value = plant.category
    exposition.value = plant.exposition
    quantity.value = plant.quantity
    price.value = plant.price

    document.querySelector("#errName-mf").textContent = ""
    document.querySelector("#errQty-mf").textContent = ""
    document.querySelector("#errPrice-mf").textContent = ""

    modal.showModal()
}

export function updateCard(list, id) {
    const name = document.querySelector("#nom-mf")
    const category = document.querySelector("#cat-mf")
    const exposition = document.querySelector("#exp-mf")
    const quantite = document.querySelector("#qty-mf")
    const price = document.querySelector("#price-mf")

    const errName = document.querySelector("#errName-mf")
    const errQty = document.querySelector("#errQty-mf")
    const errPrice = document.querySelector("#errPrice-mf")

    let validate = validation(name, price, quantite, errName, errQty, errPrice)
    if (!validate) {
        return
    }
    if (id !== null) {

        const index = list.findIndex(elt => elt.id === id)
        const plant = list[index]
        plant.name = validate.name
        plant.category = category.value
        plant.exposition = exposition.value
        plant.quantity = validate.quantity
        plant.price = validate.price
        reference(list)
        quantitee(list)
        totalMoney(list)
        document.querySelector("#formUp").reset()
        const mfModal = document.querySelector("#modifier")
        mfModal.close()
    }
}

export function deleteCard(list, id) {
    const array = list.filter(elt => elt.id !== id)
    reference(array)
    quantitee(array)
    totalMoney(array)
    return array
}

export function getAdvice(weather) {
    const temperature = weather.temperature_2m;
    const precipitation = weather.precipitation;
    const wind = weather.wind_speed_10m;

    if (precipitation > 0) {
        return "Il pleut : pas besoin d'arroser les plantes";
    }
    if (wind > 40) {
        return "Il y a beaucoup de vent : protégez les pots";
    }
    if (temperature > 35) {
        return "Il fait très chaud : arrosez les plantes";
    }
    if (temperature < 5) {
        return "Il fait froid : protégez les plantes";
    }
    return "Conditions normales : arrosage habituel";
}

export function displayWeather(city, weather) {
    const weatherCard = document.querySelector("#weatherCard")
    weatherCard.innerHTML =`
    <div class="w-1/3">
            <p class="text-4xl " >${weather.temperature_2m} <span class="text-3xl" >°C</span></p>
          </div>
          <div class="w-2/3 text-sm/8">
            <p class=" text-2xl">${city.toUpperCase()}</p>
            <p class="text-[#58745D]">  Vent:<span class="text-[#385B43]" > ${weather.wind_speed_10m} </span></p>
            <p class="text-[#58745D]">Précipitations:<span class="text-[#385B43]"> ${weather.precipitation}</span></p>
            <p class="text-[#58745D]">${getAdvice(weather)}</p>
          </div>
    `
}

export function showWeatherMessage(text) {
    const weatherCard = document.querySelector("#weatherCard")
    weatherCard.innerHTML = ""

    const message = document.createElement("p")
    message.textContent = text
    message.classList.add("w-full", "text-center", "p-2", "font-bold")
    weatherCard.append(message)
}

