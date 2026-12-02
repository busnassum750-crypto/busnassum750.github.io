// Função para adicionar números e símbolos na tela
function adicionar(valor) {
    document.getElementById('tela').value += valor;
}

// Função para limpar a tela
function limpar() {
    document.getElementById('tela').value = '';
}

// Função para calcular o resultado
function calcular() {
    let tela = document.getElementById('tela').value;
    try {
        let resultado = eval(tela);
        document.getElementById('tela').value = resultado;
    } catch (erro) {
        alert('Erro! Verifique os números.');
        limpar();
    }
}
