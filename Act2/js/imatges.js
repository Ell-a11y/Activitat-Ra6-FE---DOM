// JAVASCRIPT
// Descarregeu 3 imatges diferents i els afegiu al vostre projecte.
// Cada vegada que es pulsa el botó següent:
// - S'ha de mostrar una nova imatge.
// - S'ha d'indicar una descripció de la imatge amb la propietat Alt.
// - S'ha de canviar l'enllaç de la imatge.
//     1- Al mostrar la primera imatge ha d'enllaçar a google.com.
//        L'enllaç de la imatge ha de tenir un target _blank.
//     2- Al mostrar la segona imatge ha d'enllaçar a https://developer.mozilla.org/es/docs/Web/JavaScript
//        L'enllaç de la imatge ha de tenir un target _parent.
//     3- Al mostrar la tercera imatge no ha d'enllaçar a cap url.
//   A part, en el paràgraf comptador s'ha de mostrar el número de la imatge que s'està mostrant.
let enllac = document.getElementsByClassName('enllac')[0];
let imatge = document.getElementsByClassName('imatge')[0];
let boto = document.getElementsByClassName('boto')[0];
let comptador = document.getElementsByClassName('comptador')[0];
let numIMG = 0;
// Arrays
let urlImg = ["./img/images1.jfif", "./img/images2.jfif", "./img/images3.jfif"];
let altIMG = ["Gato con patas al aire", "Familia de gatos pequeños", "Gato mirando a camara totalmente"];
let linkIMG = ["https://www.google.com/", "https://developer.mozilla.org/es/docs/Web/JavaScript", "#"];
let targetIMG = ["_blank", "_parent", ""]

imatge.src = urlImg[numIMG];
imatge.alt = altIMG[numIMG];
enllac.href = linkIMG[numIMG];
enllac.target = targetIMG[numIMG];

function seguentIMG() {
    console.log("imatge")
    if(numIMG < urlImg.length-1) {
        numIMG +=1;
    } else {
        numIMG = 0;
    }
    imatge.src = urlImg[numIMG];
    imatge.alt = altIMG[numIMG];
    enllac.href = linkIMG[numIMG];
    enllac.target = targetIMG[numIMG];
    comptador.textContent = "Imatge "+ (numIMG+1) +" de 3"
}
boto.addEventListener("click", seguentIMG);