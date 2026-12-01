
export function validation(name, price, quantity) {
    const nameValue = name.value.trim()
    const priceValue = price.value
    const quantityValue = quantity.value

    const regexQty = /^(0|[1-9][0-9]*)$/
    const regexPrice = /^\d+(\.\d{1,2})?$/

    const errName = document.querySelector("#errName")
    const errQty = document.querySelector("#errQty")
    const errPrice = document.querySelector("#errPrice")

    errName.textContent = ""
    errQty.textContent = ""
    errPrice.textContent = ""

    if (nameValue === "") {
        errName.textContent = "le champ ne doit pas etre vide"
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

export async function displayPlants(list) {
    const container = document.querySelector("#container")
    container.innerHTML = ""

    list.forEach((elt) => {
        container.innerHTML += `
<div class="p-4 h-full border border-4 border-[#7B9268] rounded-lg">
      <img
        src="${elt.image || "../assets/images/no_img.jpg"}"
        alt="${elt.name}"
        class="w-full h-40 object-contain mb-4"
      />
      <p>name: ${elt.name || elt.scientificName}</p>
      <p>category: ${elt.category}</p>
      <p>exposition: ${elt.exposition}</p>
      <p>stock: ${elt.quantity}</p>
      <p>prix: ${elt.price}</p>
      <div class="flex gap-5 text-xs p-2 justify-between bg-[#7B9268] rounded-lg mt-2">
      <div>${critiqueStck(elt)}</div>
      <div>
        <button>
          <i class="pencil fa-solid fa-pencil fa-xl" style="color: white"></i>
        </button>
        <button>
          <i class="trash fa-solid fa-trash fa-xl" style="color: white"></i>
        </button>
      </div>
      </div>
</div>
    `
    })
}

export function addPlant(list) {
    const nameInput = document.querySelector("#nom")
    const priceInput = document.querySelector("#price")
    const qtyInput = document.querySelector("#qty")
    let validate = validation(nameInput, priceInput, qtyInput)
    if (!validate) {
        return
    }
    const exposition = document.querySelector("#exp")
    const category = document.querySelector("#cat")

    const plantObj = {
        // id:`plt-${Date.now()}`
        id: Date.now(),
        name: validate.name,
        scientificName: "-",
        category: category.value,
        exposition: exposition.value,
        watering: "-",
        quantity: validate.quantity,
        price: validate.price,
        image: "../assets/images/no_img.jpg"

    }
    list.push(plantObj)
    displayPlants(list)
    document.querySelector("#formAj").reset()
}

function critiqueStck(plant) {
    if (plant.quantity <= 5) {
        return `<span class="  bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">
            Stock critique
        </span>`
    }
    return ""
}

