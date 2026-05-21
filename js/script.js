let tarefas = [];

//Funcao adicionar

function adicionar() {
    let input = document.getElementById("tarefas");
    let texto = input.value;

    if (texto == "") {
        alert("Digite uma tarefa");
        return;
    }

    tarefas.push({ nome: texto, feita: false });
    input.value = "";

    listar();
}

//Guardar elementos em uma lista

function listar() {
    let ul = document.getElementById("lista");
    ul.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefas[i].feita;

        checkbox.onchange = function() {
            tarefas[i].feita = checkbox.checked;
            listar();
        }

        li.appendChild(checkbox);



        let span = document.createElement("span");
        span.innerText = tarefas[i].nome;

        let btnEditar = document.createElement("button");
        btnEditar.innerText = "Editar";

        btnEditar.onclick = function() {
            editar(i);
        }

        let btnExcluir = document.createElement("button");
        btnExcluir.innerText = "Excluir";

        btnExcluir.onclick = function() {
            excluir(i);
        }

        li.appendChild(span);
        li.appendChild(btnEditar);
        li.appendChild(btnExcluir);

        ul.appendChild(li);
    }
}

//Funcao excluir

function excluir(posicao) {
    tarefas.splice(posicao, 1);
    listar();
}


function editar(posicao) {

    let novoNome = prompt(
        "Editar tarefa:",
        tarefas[posicao].nome
    );

    if (novoNome == "" || novoNome == null) {
        return;
    }

    tarefas[posicao].nome = novoNome;

    listar();
}