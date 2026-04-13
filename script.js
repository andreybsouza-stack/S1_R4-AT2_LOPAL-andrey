let altura;
altura = Number(prompt("Insira sua altura [insira em centimetros]"))

if (isNaN(altura)) { 
    alert("Altura invalida [insira a altura]") 
}
else {

    if (altura >= 140) {
        alert(`Pode entrar no brinquedo`)
    }
    else {
        alert(`Altura insuficiente`)
    }
}
