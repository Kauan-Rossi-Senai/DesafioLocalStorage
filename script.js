const list = document.getElementById("lista");
const button = document.getElementById("btnAdicionar");
const input = document.getElementById("inputTarefa");
const buttonTheme = document.getElementById("button-theme");
const body = document.querySelector("body");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let username = prompt("Digite seu nome: ");
document.getElementById("username").innerHTML = username;

let dark = localStorage.getItem("theme") || "false";

const updateTema = () => {
    localStorage.setItem("theme", dark);
    if(dark == "true")
    {
        body.classList.add("dark");
        buttonTheme.textContent = "Light mode";
    }
    else
    {
        body.classList.remove("dark");
        buttonTheme.textContent = "Dark mode";
    }
}

const confirmarTask = (index) => {
    tarefas[index].concluida = !tarefas[index].concluida;
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    updateList();
}
const deletarTask = (index) => {
    tarefas.splice(index, 1);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    updateList();
}

const updateList = () => {
    list.innerHTML = "";
    tarefas.forEach((tarefa, index) => {
        let newTarefa = document.createElement("li");
        let confirmButton = document.createElement("button");
        let deleteButton = document.createElement("button");

        newTarefa.textContent = tarefa.texto;
        confirmButton.textContent = "Concluída";
        deleteButton.textContent = "X";

        if(tarefa.concluida)
            newTarefa.classList.add("concluida");
        else
            newTarefa.classList.remove("concluida");

        confirmButton.classList.add("acoes");
        deleteButton.classList.add("acoes");

        newTarefa.appendChild(confirmButton);
        newTarefa.appendChild(deleteButton);
        list.appendChild(newTarefa);

        confirmButton.addEventListener('click', () => confirmarTask(index));
        deleteButton.addEventListener('click', () => deletarTask(index));        
    });
}

button.addEventListener('click', () => {
    const tarefa = input.value;
    if(tarefa){
        tarefas.push({texto: tarefa, concluida: false});
        localStorage.setItem("tarefas", JSON.stringify(tarefas));
        updateList();
        input.value = "";
    }
})

buttonTheme.addEventListener('click', () => {
    if(dark == "true")
        dark = "false";
    else
        dark = "true";
    updateTema();
})

window.addEventListener('storage', (event)=>{
    console.log("window" + dark);
    if(event.key === 'theme')
    if(event.newValue == "true")
        body.classList.add("dark");
    else
        body.classList.remove("dark");
})

updateList();
updateTema();