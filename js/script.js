let nivelHeroi = ["Ferro", "Bronze", "Prata", "Ouro", "Diamante", "Lendário", "Imortal"];

const form = document.getElementById('formPartidas');
const formSection = document.getElementById('form');

function calcularSaldoRankeadas(numVitorias, numDerrotas) {
    let saldoRankeadas = numVitorias - numDerrotas;
    return saldoRankeadas;
}

function consultarNivelHeroi(saldoRankeadas) {

    if (saldoRankeadas < 10) {
        return 0; // Ferro
    }
    else if (saldoRankeadas <= 20) {
        return 1; // Bronze
    }
    else if (saldoRankeadas <= 50) {
        return 2; // Prata
    }
    else if (saldoRankeadas <= 80) {
        return 3; // Ouro
    }
    else if (saldoRankeadas <= 90) {
        return 4; // Diamante
    }
    else if (saldoRankeadas <= 100) {
        return 5; // Lendário
    }
    else {
        return 6; // Imortal
    }
}


function mensagem() {
    let numVitoriasUsuario = Number(document.getElementById('quantVitorias').value);
    let numDerrotasUsuario = Number(document.getElementById('quantDerrotas').value);

    let saldoVitoria = calcularSaldoRankeadas(numVitoriasUsuario, numDerrotasUsuario);
    let classificacaoHeroi = consultarNivelHeroi(saldoVitoria);

    console.log(` está no nível de `);


    form.style.display = "none";
    formSection.style.display = "none";

    resultado.innerHTML = `
        <p>
            O Herói tem de saldo de <strong>${saldoVitoria}</strong> de vitórias.<br>
            Está no nível de ${nivelHeroi[classificacaoHeroi]}.
        </p>
        <img src="img/heroi${nivelHeroi[classificacaoHeroi]}.png" alt="" id="heroImage">
        <button onclick="location.reload();">Consultar meu nível novamente</button>`;
}
