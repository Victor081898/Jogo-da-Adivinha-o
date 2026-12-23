// Configurações do jogo
const NUMERO_MINIMO = 1;
const NUMERO_MAXIMO = 100;
const MAXIMO_TENTATIVAS = 10;

// Elementos da página
const inputPalpite = document.getElementById('palpite');
const botaoChutar = document.getElementById('botao-chutar');
const botaoReiniciar = document.getElementById('botao-reiniciar');
const textoMensagem = document.getElementById('mensagem');
const textoTentativas = document.getElementById('tentativas');

// Estado do jogo (os valores são definidos em iniciarJogo)
let numeroSecreto;
let tentativasRestantes;

// Math.random() gera um decimal de 0 até quase 1.
// Multiplicando por 100, arredondando para baixo e somando 1, temos de 1 a 100.
function gerarNumeroSecreto() {
    return Math.floor(Math.random() * NUMERO_MAXIMO) + NUMERO_MINIMO;
}

// Mostra uma mensagem; o tipo é a classe CSS que define a cor
function mostrarMensagem(texto, tipo) {
    textoMensagem.textContent = texto;
    textoMensagem.className = 'mensagem ' + tipo;
}

function mostrarTentativas() {
    textoTentativas.textContent = 'Tentativas restantes: ' + tentativasRestantes;
}

// Prepara uma partida nova
function iniciarJogo() {
    numeroSecreto = gerarNumeroSecreto();
    tentativasRestantes = MAXIMO_TENTATIVAS;

    inputPalpite.value = '';
    inputPalpite.disabled = false;
    botaoChutar.disabled = false;
    botaoReiniciar.hidden = true;

    mostrarMensagem('', '');
    mostrarTentativas();
    inputPalpite.focus();
}

// Bloqueia novos palpites e oferece outra partida
function encerrarJogo() {
    inputPalpite.disabled = true;
    botaoChutar.disabled = true;
    botaoReiniciar.hidden = false;
}

// Executada a cada clique em "Chutar"
function chutar() {
    const palpite = parseInt(inputPalpite.value);

    // Validação: um palpite inválido não gasta tentativa
    if (isNaN(palpite) || palpite < NUMERO_MINIMO || palpite > NUMERO_MAXIMO) {
        mostrarMensagem('Digite um número válido entre 1 e 100.', 'erro');
        return;
    }

    tentativasRestantes--;
    mostrarTentativas();

    // Comparação do palpite com o número secreto
    if (palpite === numeroSecreto) {
        mostrarMensagem('Parabéns, você acertou! O número era ' + numeroSecreto + '.', 'acerto');
        encerrarJogo();
    } else if (tentativasRestantes === 0) {
        mostrarMensagem('Suas tentativas acabaram! O número secreto era ' + numeroSecreto + '.', 'erro');
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        mostrarMensagem('O número secreto é maior que ' + palpite + '.', 'dica');
    } else {
        mostrarMensagem('O número secreto é menor que ' + palpite + '.', 'dica');
    }

    // Limpa o campo para o próximo palpite
    inputPalpite.value = '';
    inputPalpite.focus();
}

// Eventos
botaoChutar.addEventListener('click', chutar);
botaoReiniciar.addEventListener('click', iniciarJogo);

// Permite chutar também com a tecla Enter
inputPalpite.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
        chutar();
    }
});

// Começa o jogo ao carregar a página
iniciarJogo();
