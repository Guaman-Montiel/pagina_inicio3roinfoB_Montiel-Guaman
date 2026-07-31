const imagenes = [
    "banner1.png",
    "banner2.png",
    "banner3.jpg",
];

let posicion = 0;

const slider = document.getElementById("slider");

setInterval(() => {

    posicion++;

    if(posicion >= imagenes.length){

        posicion = 0;

    }

    slider.src = imagenes[posicion];

},5000);
const productos = document.querySelectorAll(".producto img");

productos.forEach(img => {

    img.addEventListener("mouseenter", () => {
        img.src = img.dataset.hover;
    });

    img.addEventListener("mouseleave", () => {
        img.src = img.dataset.original;
        
    

    });

});
const botones = document.querySelectorAll(".verProducto");

botones.forEach(boton => {

    boton.addEventListener("click", function(){

        const producto = this.parentElement;

        localStorage.setItem("nombre", producto.dataset.nombre);
        localStorage.setItem("precio", producto.dataset.precio);
        localStorage.setItem("categoria", producto.dataset.categoria);
        localStorage.setItem("imagen", producto.dataset.imagen);
        localStorage.setItem("imagen2", producto.dataset.imagen2);
        localStorage.setItem("descripcion", producto.dataset.descripcion);

        window.location.href = "producto.html";

    });

});