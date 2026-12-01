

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
    return  {
    name: nameValue,
    quantity: Number(quantityValue),
    price: Number(priceValue)
}

}