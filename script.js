const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");


function mostrarDica() {
    mensagem.textContent = "Retire as folhas secas do canteiro.";
}


botao.addEventListener("click", mostrarDica);

