"use strict";
var Cl_mIntegracion = /** @class */ (function () {
    function Cl_mIntegracion() {
    }
    Cl_mIntegracion.prototype.crearFuncion = function (fExpr) {
        // fExpr como "Math.exp(x) / (1 + x)"
        return new Function("x", "return " + fExpr + ";");
    };
    Cl_mIntegracion.prototype.trapecioSimple = function (fExpr, a, b) {
        var f = this.crearFuncion(fExpr);
        var h = b - a;
        return (h / 2) * (f(a) + f(b));
    };
    Cl_mIntegracion.prototype.trapecioCompuesta = function (fExpr, a, b, n) {
        var f = this.crearFuncion(fExpr);
        var h = (b - a) / n;
        var suma = f(a) + f(b);
        for (var i = 1; i < n; i++) {
            var x = a + i * h;
            suma += 2 * f(x);
        }
        return (h / 2) * suma;
    };
    Cl_mIntegracion.prototype.simpsonSimple = function (fExpr, a, b) {
        var f = this.crearFuncion(fExpr);
        var m = (a + b) / 2;
        var h = (b - a) / 2;
        return (h / 3) * (f(a) + 4 * f(m) + f(b));
    };
    Cl_mIntegracion.prototype.simpsonCompuesta = function (fExpr, a, b, n) {
        if (n % 2 !== 0) {
            throw new Error("n debe ser par para Simpson compuesta");
        }
        var f = this.crearFuncion(fExpr);
        var h = (b - a) / n;
        var suma = f(a) + f(b);
        for (var i = 1; i < n; i++) {
            var x = a + i * h;
            if (i % 2 === 0) {
                suma += 2 * f(x);
            }
            else {
                suma += 4 * f(x);
            }
        }
        return (h / 3) * suma;
    };
    Cl_mIntegracion.prototype.getPuntosFuncion = function (fExpr, a, b) {
        var f = this.crearFuncion(fExpr);
        var puntos = [];
        var muestras = 200;
        var h = (b - a) / muestras;
        for (var i = 0; i <= muestras; i++) {
            var x = a + i * h;
            puntos.push({ x: x, y: f(x) });
        }
        return puntos;
    };
    Cl_mIntegracion.prototype.getPuntosIntegracion = function (fExpr, a, b, n) {
        var f = this.crearFuncion(fExpr);
        var puntos = [];
        var h = (b - a) / n;
        for (var i = 0; i <= n; i++) {
            var x = a + i * h;
            puntos.push({ x: x, y: f(x) });
        }
        return puntos;
    };
    return Cl_mIntegracion;
}());
window.Cl_mIntegracion = Cl_mIntegracion;
