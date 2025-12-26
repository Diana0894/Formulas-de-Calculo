"use strict";
// Archivo de pruebas para verificar los cálculos de integración
// Ejecutar en consola del navegador o en Node.js
// Simular las clases (en navegador ya están en window)
var modelo = new window.Cl_mIntegracion();
// Pruebas conocidas
console.log("Pruebas de integración numérica:");
// 1. Integral de f(x) = x de 0 a 1, resultado exacto = 0.5
var resultado = modelo.trapecioSimple("x", 0, 1);
console.log("Trapecio simple x [0,1]:", resultado, "(esperado ~0.5)");
resultado = modelo.trapecioCompuesta("x", 0, 1, 10);
console.log("Trapecio compuesto x [0,1] n=10:", resultado, "(esperado ~0.5)");
resultado = modelo.simpsonSimple("x", 0, 1);
console.log("Simpson simple x [0,1]:", resultado, "(esperado ~0.5)");
resultado = modelo.simpsonCompuesta("x", 0, 1, 10);
console.log("Simpson compuesto x [0,1] n=10:", resultado, "(esperado ~0.5)");
// 2. Integral de f(x) = x^2 de 0 a 1, resultado exacto = 1/3 ≈ 0.333
resultado = modelo.trapecioSimple("x*x", 0, 1);
console.log("Trapecio simple x^2 [0,1]:", resultado, "(esperado ~0.333)");
resultado = modelo.trapecioCompuesta("x*x", 0, 1, 10);
console.log("Trapecio compuesto x^2 [0,1] n=10:", resultado, "(esperado ~0.333)");
resultado = modelo.simpsonSimple("x*x", 0, 1);
console.log("Simpson simple x^2 [0,1]:", resultado, "(esperado ~0.333)");
resultado = modelo.simpsonCompuesta("x*x", 0, 1, 10);
console.log("Simpson compuesto x^2 [0,1] n=10:", resultado, "(esperado ~0.333)");
// 3. Integral de f(x) = Math.exp(x) de 0 a 1, resultado exacto = e-1 ≈ 1.718
resultado = modelo.trapecioSimple("Math.exp(x)", 0, 1);
console.log("Trapecio simple e^x [0,1]:", resultado, "(esperado ~1.718)");
resultado = modelo.trapecioCompuesta("Math.exp(x)", 0, 1, 10);
console.log("Trapecio compuesto e^x [0,1] n=10:", resultado, "(esperado ~1.718)");
resultado = modelo.simpsonSimple("Math.exp(x)", 0, 1);
console.log("Simpson simple e^x [0,1]:", resultado, "(esperado ~1.718)");
resultado = modelo.simpsonCompuesta("Math.exp(x)", 0, 1, 10);
console.log("Simpson compuesto e^x [0,1] n=10:", resultado, "(esperado ~1.718)");
console.log("Pruebas completadas. Compara con los valores esperados.");
