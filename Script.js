JavaScript
function ingresar() {
    let nombre = document.getElementById("nombreUsuario").value;

    if (nombre === "") {
        alert("Por favor ingresa tu nombre");
        return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("contenido").style.display = "block";

    document.getElementById("bienvenida").innerText =
        "Bienvenido/a " + nombre + " a la página de Seguridad Informática";

    mostrarSeccion("inicio");
}

function mostrarSeccion(id) {
    let secciones = document.getElementsByClassName("seccion");

    for (let i = 0; i < secciones.length; i++) {
        secciones[i].style.display = "none";
    }

    document.getElementById(id).style.display = "block";
}