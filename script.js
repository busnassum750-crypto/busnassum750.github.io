function adicionarTarefa() {
    const texto = document.getElementById('novaTarefa').value;

    if (texto === '') return;

    const lista = document.getElementById('listaTarefas');
    const novaTarefa = document.createElement('li');

    novaTarefa.innerHTML = `
    <span onclick="marcarConcluida(this)">${texto}</span>
    <button onclick="excluirTarefa(this)">❌</button>
  `;

    lista.appendChild(novaTarefa);
    document.getElementById('novaTarefa').value = '';
}

function excluirTarefa(botao) {
    botao.parentElement.remove();
}

function marcarConcluida(elemento) {
    elemento.classList.toggle('concluida');
}