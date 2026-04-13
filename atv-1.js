let num
num = Number(prompt("Digite um numero"))
let resul = num % 2

if (isNaN(num)) { alert("Você não digitou um numero") }
else
    if (resul == 0) { alert("Seu numero é par") }
else {
    alert("Esse numero é impar")
}
