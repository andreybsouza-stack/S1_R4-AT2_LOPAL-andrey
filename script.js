let compra;
compra = Number(prompt("Coloque o valor de sua compra"))

if (isNaN(compra)) { 
    alert("Você não digitou um numero") 
}
else {
    let resul = compra * 0.02 
    let total = compra - resul

    if (compra >= 150) {
        alert(`Você reseberá um desconto de 2%, totalizando ${total}`)
    }
    else {
        alert(`Você receberá um cashback de 2% na proxima compra, ou seja de ${resul}`)
    }
}
