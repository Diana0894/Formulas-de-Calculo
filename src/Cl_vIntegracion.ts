interface DatosIntegracion {
    fExpr: string;
    a: number;
    b: number;
    n: number;
    metodo: string;
}

class Cl_vIntegracion {

    public controlador: any = null;

    private btnCalcular: HTMLButtonElement | null = null;
    private divResultado: HTMLHeadingElement | null = null;
    private canvasGrafico: HTMLCanvasElement | null = null;
    private selectEjemplos: HTMLSelectElement | null = null;

    private grafico: any = null;

    constructor() {
        this.inicializarReferencias();
    }

    private inicializarReferencias(): void {
        this.btnCalcular = document.getElementById("btnCalcular") as HTMLButtonElement;
        this.divResultado = document.getElementById("resultado") as HTMLHeadingElement;
        this.canvasGrafico = document.getElementById("grafico") as HTMLCanvasElement;
        this.selectEjemplos = document.getElementById("ejemplos") as HTMLSelectElement;
    }

    public attachEventListeners(): void {
        if (this.btnCalcular) {
            this.btnCalcular.onclick = () => this.manejarClick();
        }
        if (this.selectEjemplos) {
            this.selectEjemplos.onchange = () => this.manejarEjemplo();
        }
    }

    public leerDatosDeEntrada(): DatosIntegracion {
        const fExpr = (document.getElementById("funcion") as HTMLInputElement).value;
        const a = parseFloat((document.getElementById("limiteA") as HTMLInputElement).value);
        const b = parseFloat((document.getElementById("limiteB") as HTMLInputElement).value);
        const n = parseInt((document.getElementById("subintervalosN") as HTMLInputElement).value);
        const metodo = (document.getElementById("metodo") as HTMLSelectElement).value;

        return { fExpr, a, b, n, metodo };
    }

    public mostrarResultado(mensaje: string, esError: boolean = false): void {
        if (this.divResultado) {
            this.divResultado.textContent = mensaje;
            this.divResultado.className = esError ? "text-danger" : "text-success";
        }
    }

    public generarGrafica(
        dataPuntos: { x: number; y: number }[],
        puntosIntegracion: { x: number; y: number }[],
        a: number,
        b: number
    ): void {
        if (!this.canvasGrafico) return;

        const ctx = this.canvasGrafico.getContext("2d");
        if (!ctx) return;

        if (this.grafico && (window as any).Chart && this.grafico instanceof (window as any).Chart) {
            this.grafico.destroy();
        }

        // Chart viene del script global de Chart.js
        const ChartRef = (window as any).Chart;

        this.grafico = new ChartRef(ctx, {
            type: "line",
            data: {
                datasets: [
                    {
                        label: `f(x) en [${a}, ${b}]`,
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
    }

    private manejarEjemplo(): void {
        if (this.selectEjemplos) {
            const inputFuncion = document.getElementById("funcion") as HTMLInputElement;
            if (inputFuncion) {
                inputFuncion.value = this.selectEjemplos.value;
            }
        }
    }

    private manejarClick(): void {
        if (!this.controlador) {
            this.mostrarResultado("Error: el controlador no ha sido inyectado.", true);
            return;
        }
        const datos = this.leerDatosDeEntrada();
        this.controlador.procesarCalculo(datos);
    }
}

(window as any).Cl_vIntegracion = Cl_vIntegracion;
