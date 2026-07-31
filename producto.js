const nombre = localStorage.getItem("nombre");
const precio = localStorage.getItem("precio");
const categoria = localStorage.getItem("categoria");
const imagen = localStorage.getItem("imagen");
const imagen2 = localStorage.getItem("imagen2");
const descripcion = localStorage.getItem("descripcion");

document.getElementById("nombre").textContent = nombre;
document.getElementById("precio").textContent = precio;
document.getElementById("categoria").textContent = categoria;
document.getElementById("descripcion").textContent = descripcion;

document.getElementById("imagenGrande").src = imagen;

document.getElementById("mini1").src = imagen;
document.getElementById("mini2").src = imagen2;

document.getElementById("mini1").onclick = function(){

    document.getElementById("imagenGrande").src = imagen;

}

document.getElementById("mini2").onclick = function(){

    document.getElementById("imagenGrande").src = imagen2;

}