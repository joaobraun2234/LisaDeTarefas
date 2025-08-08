let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function salvarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    atualizarContador();
}

function exibirTarefas() {
    const lista = document.getElementById('listaTarefas');
    lista.innerHTML = '';
    tarefas.forEach((tarefa, index) => {
        const li = document.createElement('li');
        li.textContent = tarefa;

        const divBotoes = document.createElement('div');
        divBotoes.classList.add('botoes');

        // Botão Editar
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.classList.add('editar');
        btnEditar.onclick = () => {
            const novaDescricao = prompt('Digite o novo nome da tarefa:', tarefa);
            if (novaDescricao && novaDescricao.trim() !== '') {
                tarefas[index] = novaDescricao.trim();
                salvarTarefas();
                exibirTarefas();
                alert('Tarefa editada com sucesso!');
            } else {
                alert('Valor inválido!');
            }
        };

        // Botão Excluir
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.classList.add('excluir');
        btnExcluir.onclick = () => {
            tarefas.splice(index, 1);
            salvarTarefas();
            exibirTarefas();
        };

        divBotoes.appendChild(btnEditar);
        divBotoes.appendChild(btnExcluir);
        li.appendChild(divBotoes);
        lista.appendChild(li);
    });
    atualizarContador();
}

function adicionarTarefa() {
    const input = document.getElementById('novaTarefa');
    const texto = input.value.trim();

    if (texto === '') {
        alert('A tarefa não pode ser vazia!');
        return;
    }

    tarefas.push(texto);
    salvarTarefas();
    exibirTarefas();
    input.value = '';
}

function atualizarContador() {
    document.getElementById('contadorTarefas').textContent = tarefas.length;
}

function scrollToTasks() {
    document.getElementById('task-section').scrollIntoView({ behavior: 'smooth' });
}

// Inicializa
exibirTarefas();

