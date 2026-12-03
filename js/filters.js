

export function rechFilter(list,searchInput,selectedCat){
    
    const searched=list.filter(elt=>(elt.name||elt.scientificName).toLowerCase().includes(searchInput.toLowerCase()))
    if(selectedCat==="tous"){
        return searched
    }else{
        return searched.filter(elt=>elt.category===selectedCat)
    }
}

export function sorting(sort,filtred){
    switch (sort){
        case "tous":
            return filtred
        case "nom A-Z":
          return filtred.sort((a,b)=>(a.name||a.scientificName).localeCompare(b.name||b.scientificName))
        case "nom Z-A":
            return filtred.sort((a,b)=>(b.name||b.scientificName).localeCompare(a.name||a.scientificName))
        case "prix croissant":
            return filtred.sort((a,b)=>(a.price-b.price))
        case "prix décroissant":
            return filtred.sort((a,b)=>(b.price-a.price))
        case "quantité croissant":
            return filtred.sort((a,b)=>(a.quantity-b.quantity))
        case "quantité décroissant":
            return filtred.sort((a,b)=>(b.quantity-a.quantity))
            default:
    console.log("no case matched for:", sort)
    return filtred
    }
}

