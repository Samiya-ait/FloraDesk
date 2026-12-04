

export function reference(list) {
    const ref = list.filter(elt => elt.quantity > 0).length
    const refe = document.querySelector("#ref")
    refe.textContent = ref
    // return ref
}

export function quantitee(list) {
    // const qte = list.reduce((acc, curr) => curr.quantity + acc, 0)
    const qte = list.reduce((acc, curr) => acc + Number(curr.quantity) , 0)

    const quanti = document.querySelector("#quant")
    quanti.textContent = qte
    console.log(typeof qte);
    
    // return qte
}

export function totalMoney(list) {
    const total = list.reduce((acc, curr) => (curr.quantity * curr.price) + acc, 0)
    const to = document.querySelector("#CH")
    to.textContent = `${total} DH`
    // return total
}





