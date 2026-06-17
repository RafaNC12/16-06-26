let peso = parseFloat(prompt("Digite seu Peso"));
let altura = parseFloat(prompt("Digite sua Altura"));
 
let imc = peso / (altura * altura);
 
if(imc < 18){
    alert(`O imc é: ${imc}: baixo` );
} else if (imc > 25){
    alert(`O imc é: ${imc}: sobrepeso` );
} else {
    alert(`O imc é: ${imc}: normal` );
}