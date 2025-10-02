// Ex1
    let textVerd = document.getElementById("afegir-verd");
    let textRotatio = document.getElementById("afegir-rotacio");
    let margeText = document.getElementById("afegir-marge");
    let textRadius = document.getElementById("afegir-borda");
    let resetText = document.getElementById("reset-afegir");
    let contenidorText = document.getElementById("caixa-afegir");

    function textVerdF() {
        contenidorText.classList.add("text-verd");
        console.log("Verd");
    }

    function textRotatioF(){
        contenidorText.classList.add("rotacio");
        console.log("Rotacio");
    }

    function margeTextF(){
        contenidorText.classList.add("marge");
        console.log("Margen");
    }

    function textRadiusF(){
        contenidorText.classList.add("marge-radius");
    }

    function resetTextF(){
        contenidorText.classList.remove("text-verd");
        contenidorText.classList.remove("rotacio");
        contenidorText.classList.remove("marge");
        contenidorText.classList.remove("marge-radius");
        console.log("Reset");
    }

    textVerd.addEventListener("click", textVerdF);
    textRotatio.addEventListener("click", textRotatioF);
    margeText.addEventListener("click", margeTextF);
    textRadius.addEventListener("click", textRadiusF);
    resetText.addEventListener("click", resetTextF);

// Ex 2
    let caixa_toggle = document.getElementById("caixa-toggle");
    let btn_toggle = document.getElementById("toggle-activa");
    function cssCaixa_toggle() {
        caixa_toggle.classList.toggle('activa');
        if(caixa_toggle.classList.contains('activa')) {
            btn_toggle.textContent = "Treu CSS";
        } else {
            btn_toggle.textContent = "Aplica CSS";
        }
    }
    btn_toggle.addEventListener("click", cssCaixa_toggle);

// Ex 3
    let estils = ["estat-1", "estat-2", "estat-3", "estat-4"];
    let numEstil = 0;
    let caixa_canvi = document.getElementById("caixa-canvi-estat")
    function caixa_canviF() {
        console.log("Canvio");
        caixa_canvi.classList.remove(estils[numEstil]);
        if(numEstil < 3) {
            numEstil += 1;
        } else {
            numEstil = 0;
        }
        caixa_canvi.classList.add(estils[numEstil]);
        document.getElementById("info-ciclic").textContent = numEstil+1;
    }
    function caixa_desacerF() {
        console.log("Remove");
        caixa_canvi.classList.remove(estils[numEstil]);
        numEstil = 0;
        caixa_canvi.classList.add(estils[numEstil]);
        document.getElementById("info-ciclic").textContent = numEstil+1;
    }
    let btn_canvi = document.getElementById("boto-canvi-classe");
    btn_canvi.addEventListener("click", caixa_canviF);
    let btn_reset = document.getElementById("reset-ciclic");
    btn_reset.addEventListener("click", caixa_desacerF);