let numeroSecreto;
let tentativas;
const maxTentativas = 5;

iniciarJogo();

function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 50) + 1;
    tentativas = 0;

    document.getElementById("mensagem").innerText = "";
    document.getElementById("tentativas").innerText = "";
    document.getElementById("inputNumero").value = "";

    document.getElementById("btnVerificar").disabled = false;
    document.getElementById("resetBtn").style.display = "none";
}

function verificar() {
    let valor = Number(document.getElementById("inputNumero").value);
    let mensagem = document.getElementById("mensagem");
    let tentativasTexto = document.getElementById("tentativas");

    if (valor < 1 || valor > 50) {
        mensagem.innerText = "⚠️ Digite um número válido!";
        return;
    }

    tentativas++;

    if (valor === numeroSecreto) {
        mensagem.innerText = "🎉 ACERTOU!";
        mensagem.style.color = "#00ff88";
        finalizarJogo();
        return;
    }

    if (tentativas >= maxTentativas) {
        mensagem.innerText = `💀 Fim de jogo! O número era ${numeroSecreto}`;
        mensagem.style.color = "#ff4c4c";
        finalizarJogo();
    } else if (valor < numeroSecreto) {
        mensagem.innerText = "⬆️ Tente um número maior";
    } else {
        mensagem.innerText = "⬇️ Tente um número menor";
    }

    tentativasTexto.innerText = `Tentativas: ${tentativas}/${maxTentativas}`;
}

function finalizarJogo() {
    document.getElementById("btnVerificar").disabled = true;
    document.getElementById("resetBtn").style.display = "block";
}

function reiniciar() {
    iniciarJogo();
}