function promedioMayores70Arreglo() {
    const calificaciones = [65, 80, 90, 50, 75];
    let suma = 0;
    let contador = 0;
    for (let i = 0; i < calificaciones.length; i++) {
        const nota = calificaciones[i];
        if (nota >= 70) {
            suma += nota;
            contador++;
        }
    }
    const promedio = contador > 0 ? (suma / contador).toFixed(2) : "No hay calificaciones ≥ 70";
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = "";
    const mensaje = `
        Calificaciones: ${calificaciones.join(", ")}<br>
        Promedio de calificaciones ≥ 70: ${promedio}
    `;

    contenedor.innerHTML = mensaje;
    console.log(mensaje.replace(/<br>/g, "\n"));
    alert(`Promedio de calificaciones ≥ 70: ${promedio}`);
}
//promedioMayores70Arreglo();

function contarNegativosArreglo() {
    const numeros = [3, -5, 0, 7, -1, -8];
    let contadorNegativos = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] < 0) {
            contadorNegativos++;
        }
    }
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = "";
    const mensaje = `
        Números: ${numeros.join(", ")}<br>
        Cantidad de números negativos: ${contadorNegativos}
    `;
    contenedor.innerHTML = mensaje;
    console.log(mensaje.replace(/<br>/g, "\n"));
    alert(`Cantidad de números negativos: ${contadorNegativos}`);
}
//contarNegativosArreglo();

function promedioEdades() {
    const edades = [17, 20, 35, 15, 18];
    let sumaMayores = 0, conteoMayores = 0;
    let sumaMenores = 0, conteoMenores = 0;
    for (let i = 0; i < edades.length; i++) {
        const edad = edades[i];
        if (edad >= 18) {
            sumaMayores += edad;
            conteoMayores++;
        } else {
            sumaMenores += edad;
            conteoMenores++;
        }
    }
    const promedioMayores = conteoMayores > 0 ? (sumaMayores / conteoMayores).toFixed(2) : 0;
    const promedioMenores = conteoMenores > 0 ? (sumaMenores / conteoMenores).toFixed(2) : 0;
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = `
        <h2>Promedio de Edades</h2>
        <p>Promedio de mayores de edad: ${promedioMayores}</p>
        <p>Promedio de menores de edad: ${promedioMenores}</p>
    `;
    console.log(`Promedio de mayores de edad: ${promedioMayores}`);
    console.log(`Promedio de menores de edad: ${promedioMenores}`);
}
//promedioEdades();

function tablasDeMultiplicar() {
    const numeros = [7, 9];
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = "";
    for (let i = 0; i < numeros.length; i++) {
        const numero = numeros[i];
        const titulo = document.createElement("h3");
        titulo.textContent = `Tabla del ${numero}:`;
        contenedor.appendChild(titulo);
        let tabla = [];
        for (let j = 1; j <= 10; j++) {
            tabla.push(numero * j);
        }
        const textoTabla = document.createElement("p");
        textoTabla.textContent = tabla.join(", ");
        contenedor.appendChild(textoTabla);
        console.log(`Tabla del ${numero}: ${tabla.join(", ")}`);
    }
}
//tablasDeMultiplicar();

function promedioParesImpares() {
    const numeros = [2, 5, 8, 9, 4, 7];
    let sumaPares = 0, conteoPares = 0;
    let sumaImpares = 0, conteoImpares = 0;
    for (let i = 0; i < numeros.length; i++) {
        const num = numeros[i];
        if (num % 2 === 0) { 
            sumaPares += num;
            conteoPares++;
        } else { 
            sumaImpares += num;
            conteoImpares++;
        }
    }
    const promedioPares = conteoPares > 0 ? (sumaPares / conteoPares).toFixed(2) : 0;
    const promedioImpares = conteoImpares > 0 ? (sumaImpares / conteoImpares).toFixed(2) : 0;
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = `
        <h2>Promedio de Números Pares e Impares</h2>
        <p>Promedio de pares: ${promedioPares}</p>
        <p>Promedio de impares: ${promedioImpares}</p>
    `;
    console.log(`Promedio de pares: ${promedioPares}`);
    console.log(`Promedio de impares: ${promedioImpares}`);
}
//promedioParesImpares();
