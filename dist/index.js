"use strict";
document.addEventListener("DOMContentLoaded", function () {
    var modelo = new window.Cl_mIntegracion();
    var vista = new window.Cl_vIntegracion();
    var controlador = new window.Controlador(modelo, vista);
});
