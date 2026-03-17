let div = document.getElementById("container");
console.log(div);

let h1 = document.querySelector(".subtitulo");
console.log(h1);

h1.textContent = "2º INFONET";

function gerarAlerta (){
    alert("Teste de Clique em Botão")
}

let botao = document.getElementById("botao-alerta");

botao.addEventListener("click", function (){
    div.style.color = "red";

    let novoElementP = document.createElement("p");
    novoElementP.textContent = "Teste de criação a partir do clique";

    document.body.appendChild(novoElementP);
});

h1.addEventListener("mouseenter", function (){
    botao.style.display = "none";
});

h1.addEventListener("mouseout", function () {
    button.style.display = "inline-block";
});
let input = document.getElementById("input-numero");
let input2 = document.getElementById("input-numero2");
let input3 = document.getElementById("input-numero3");
let botaoMult = document.getElementById("botao-mult");
let botaoSoma = document.getElementById("botao-soma");
let textoFinal = document.getElementById("textoFinal");
let textoFinal2 = document.getElementById("textoFinal2");

botaoMult.addEventListener("click", function(){
    let resultado = input.value * 2;
    textoFinal.textContent = resultado;
})
botaoSoma.addEventListener("click", function(){
    let resultado = input2.value + input3.value;
    textoFinal2.textContent = resultado;
})