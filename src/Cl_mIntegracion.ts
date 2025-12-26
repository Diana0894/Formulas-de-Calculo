class Cl_mIntegracion {

    constructor() {}

    private crearFuncion(fExpr: string): (x: number) => number {
        // fExpr como "Math.exp(x) / (1 + x)"
        return new Function("x", "return " + fExpr + ";") as (x: number) => number;
    }

    public trapecioSimple(fExpr: string, a: number, b: number): number {
        const f = this.crearFuncion(fExpr);
        const h = b - a;
        return (h / 2) * (f(a) + f(b));
    }

    public trapecioCompuesta(fExpr: string, a: number, b: number, n: number): number {
        const f = this.crearFuncion(fExpr);
        const h = (b - a) / n;
        let suma = f(a) + f(b);
        for (let i = 1; i < n; i++) {
            const x = a + i * h;
            suma += 2 * f(x);
        }
        return (h / 2) * suma;
    }

    public simpsonSimple(fExpr: string, a: number, b: number): number {
        const f = this.crearFuncion(fExpr);
        const m = (a + b) / 2;
        const h = (b - a) / 2;
        return (h / 3) * (f(a) + 4 * f(m) + f(b));
    }

    public simpsonCompuesta(fExpr: string, a: number, b: number, n: number): number {
        if (n % 2 !== 0) {
            throw new Error("n debe ser par para Simpson compuesta");
        }
        const f = this.crearFuncion(fExpr);
        const h = (b - a) / n;
        let suma = f(a) + f(b);

        for (let i = 1; i < n; i++) {
            const x = a + i * h;
            if (i % 2 === 0) {
                suma += 2 * f(x);
            } else {
                suma += 4 * f(x);
            }
        }

        return (h / 3) * suma;
    }

    public getPuntosFuncion(
        fExpr: string,
        a: number,
        b: number
    ): { x: number; y: number }[] {
        const f = this.crearFuncion(fExpr);
        const puntos: { x: number; y: number }[] = [];
        const muestras = 200;
        const h = (b - a) / muestras;

        for (let i = 0; i <= muestras; i++) {
            const x = a + i * h;
            puntos.push({ x: x, y: f(x) });
        }
        return puntos;
    }

    public getPuntosIntegracion(fExpr: string, a: number, b: number, n: number): { x: number; y: number }[] {
        const f = this.crearFuncion(fExpr);
        const puntos: { x: number; y: number }[] = [];
        const h = (b - a) / n;
        for (let i = 0; i <= n; i++) {
            const x = a + i * h;
            puntos.push({ x: x, y: f(x) });
        }
        return puntos;
    }
}

(window as any).Cl_mIntegracion = Cl_mIntegracion;
