let contTasques = 0;
let input = document.getElementById("novaTasca");
let contenidor = document.getElementsByClassName("tasques-contanier")[0];
function crearTasca() {
    if(input.value != "") {
        let divNew = document.createElement("div");
        contenidor.appendChild(divNew);
        contTasques +=1;
        let h2New = document.createElement("h2");
        divNew.appendChild(h2New);
        h2New.textContent = "Tasca "+ contTasques;
        let pTasca = document.createElement("p");
        divNew.appendChild(pTasca);
        pTasca.textContent = input.value;
        input.value = "";
        console.log("afellir");
        divNew.classList = (contTasques % 2 == 0) ? "tasca-parell" : "tasca-imparell";
        divNew.id = "tasca" + contTasques;
        let borrarTasca = document.createElement("button");
        borrarTasca.textContent = "Eliminar";
        divNew.appendChild(borrarTasca);
        borrarTasca.classList = "EliminarTasca";
    } else {
        alert("No es pot crear una tasca buida.");
    }
}
let afegir = document.querySelectorAll("button")[0];
let eliminar = document.querySelectorAll("button")[1];
afegir.addEventListener("click", crearTasca);
function removeTareas() {
    alert("Eliminan tareas");
    contenidor.innerHTML = "";
    contTasques = 0;
}
eliminar.addEventListener("click", removeTareas);
contenidor.addEventListener("click", (event) => {
    if(event.target.classList.contains("EliminarTasca")) {
        event.target.parentElement.remove();
    }
});