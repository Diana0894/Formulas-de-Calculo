class Controlador {

    private modelo: any;
    private vista: any;

    constructor(modelo: any, vista: any) {
        this.modelo = modelo;
        this.vista = vista;

        this.vista.controlador = this;
        this.vista.attachEventListeners();
    }

    public procesarCalculo(datos: any): void {
        if (isNaN(datos.a) || isNaN(datos.b) || isNaN(datos.n) || datos.n <= 0) {
            this.vista.mostrarResultado(
                "Error: los límites y n deben ser números válidos y positivos.",
                true
            );
            return;
        }

        let resultado: number;
        let nombreMetodo: string;
        let nUsado = datos.n;

        try {
            switch (datos.metodo) {
                case "trapecioS":
                    resultado = this.modelo.trapecioSimple(datos.fExpr, datos.a, datos.b);
                    nombreMetodo = "Trapecio simple";
                    nUsado = 1;
                    break;
                case "trapecioC":
                    resultado = this.modelo.trapecioCompuesta(datos.fExpr, datos.a, datos.b, datos.n);
                    nombreMetodo = `Trapecio compuesta (n=${datos.n})`;
                    break;
                case "simpsonS":
                    resultado = this.modelo.simpsonSimple(datos.fExpr, datos.a, datos.b);
                    nombreMetodo = "Simpson simple";
                    nUsado = 2;
                    break;
                case "simpsonC":
                    resultado = this.modelo.simpsonCompuesta(datos.fExpr, datos.a, datos.b, datos.n);
                    nombreMetodo = `Simpson compuesta (n=${datos.n})`;
                    break;
                default:
                    this.vista.mostrarResultado("Método de cálculo no válido.", true);
                    return;
            }

            const puntos = this.modelo.getPuntosFuncion(datos.fExpr, datos.a, datos.b);
            const puntosIntegracion = this.modelo.getPuntosIntegracion(datos.fExpr, datos.a, datos.b, nUsado);

            this.vista.mostrarResultado(
                `Resultado (${nombreMetodo}): ${resultado.toFixed(6)}`
            );
            this.vista.generarGrafica(puntos, puntosIntegracion, datos.a, datos.b);

        } catch (e) {
            const mensaje = e instanceof Error ? e.message : String(e);
            this.vista.mostrarResultado("Error: " + mensaje, true);
        }
    }
}

(window as any).Controlador = Controlador;
