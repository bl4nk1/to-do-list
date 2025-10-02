function adicionarTarefa() {
let input = document.querySelector("input").value;

let li = document.createElement("li");

li.innerHTML = input + '<span  onclick="deletarTarefa(this)">❎</span>';

document.querySelector("ul").appendChild(li);

input = ""
}

function deletarTarefa(li) {
    li.parentElement.remove();
}