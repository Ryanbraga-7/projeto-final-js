let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    const input = document.getElementById("inputTarefa");
    const texto = input.value;

    if (texto === "") return;

    tarefas.push({
        texto: texto,
        concluida: false
    });

    input.value = "";
    salvarDados();
    renderizar();
}

function renderizar() {
    const lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleConcluida(${index})" 
                  class="${tarefa.concluida ? 'concluida' : ''}">
                ${tarefa.texto}
            </span>
            <button onclick="editarTarefa(${index})">Editar</button>
            <button onclick="removerTarefa(${index})">Excluir</button>
        `;

        lista.appendChild(li);
    });
}

function toggleConcluida(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    salvarDados();
    renderizar();
}

function removerTarefa(index) {
    tarefas.splice(index, 1);
    salvarDados();
    renderizar();
}

function editarTarefa(index) {
    const novoTexto = prompt("Editar tarefa:", tarefas[index].texto);

    if (novoTexto !== null && novoTexto !== "") {
        tarefas[index].texto = novoTexto;
        salvarDados();
        renderizar();
    }
}

renderizar();