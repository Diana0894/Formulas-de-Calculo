"use strict";
var Cl_vIntegracion = /** @class */ (function () {
    function Cl_vIntegracion() {
        this.controlador = null;
        this.btnCalcular = null;
        this.divResultado = null;
        this.canvasGrafico = null;
        this.selectEjemplos = null;
        this.grafico = null;
        this.inicializarReferencias();
    }
    Cl_vIntegracion.prototype.inicializarReferencias = function () {
        this.btnCalcular = document.getElementById("btnCalcular");
        this.divResultado = document.getElementById("resultado");
        this.canvasGrafico = document.getElementById("grafico");
        this.selectEjemplos = document.getElementById("ejemplos");
    };
    Cl_vIntegracion.prototype.attachEventListeners = function () {
        var _this = this;
        if (this.btnCalcular) {
            this.btnCalcular.onclick = function () { return _this.manejarClick(); };
        }
        if (this.selectEjemplos) {
            this.selectEjemplos.onchange = function () { return _this.manejarEjemplo(); };
        }
    };
    Cl_vIntegracion.prototype.leerDatosDeEntrada = function () {
        var fExpr = document.getElementById("funcion").value;
        var a = parseFloat(document.getElementById("limiteA").value);
        var b = parseFloat(document.getElementById("limiteB").value);
        var n = parseInt(document.getElementById("subintervalosN").value);
        var metodo = document.getElementById("metodo").value;
        return { fExpr: fExpr, a: a, b: b, n: n, metodo: metodo };
    };
    Cl_vIntegracion.prototype.mostrarResultado = function (mensaje, esError) {
        if (esError === void 0) { esError = false; }
        if (this.divResultado) {
            this.divResultado.textContent = mensaje;
            this.divResultado.className = esError ? "text-danger" : "text-success";
        }
    };
    Cl_vIntegracion.prototype.generarGrafica = function (dataPuntos, puntosIntegracion, a, b) {
        if (!this.canvasGrafico)
            return;
        var ctx = this.canvasGrafico.getContext("2d");
        if (!ctx)
            return;
        if (this.grafico && window.Chart && this.grafico instanceof window.Chart) {
            this.grafico.destroy();
        }
        // Chart viene del script global de Chart.js
        var ChartRef = window.Chart;
        this.grafico = new ChartRef(ctx, {
            type: "line",
            data: {
                datasets: [
                    {
                        label: "f(x) en [".concat(a, ", ").concat(b, "]"),
                        data: dataPuntos,
                        parsing: false,
                        borderColor: "rgb(75, 192, 192)",
                        tension: 0.2,
                        fill: {
                            target: "origin",
                            above: "rgba(75, 192, 192, 0.3)"
                        }
                    },
                    {
                        label: "Puntos de evaluación",
                        data: puntosIntegracion,
                        parsing: false,
                        borderColor: "rgb(255, 99, 132)",
                        backgroundColor: "rgb(255, 99, 132)",
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        showLine: false,
                        type: "scatter"
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    x: {
                        type: "linear",
                        position: "bottom"
                    },
                    y: {
                        beginAtZero: false
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: "Visualización de la Integración"
                    }
                }
            }
        });
    };
    Cl_vIntegracion.prototype.manejarEjemplo = function () {
        if (this.selectEjemplos) {
            var inputFuncion = document.getElementById("funcion");
            if (inputFuncion) {
                inputFuncion.value = this.selectEjemplos.value;
            }
        }
    };
    Cl_vIntegracion.prototype.manejarClick = function () {
        if (!this.controlador) {
            this.mostrarResultado("Error: el controlador no ha sido inyectado.", true);
            return;
        }
        var datos = this.leerDatosDeEntrada();
        this.controlador.procesarCalculo(datos);
    };
    return Cl_vIntegracion;
}());
window.Cl_vIntegracion = Cl_vIntegracion;
