function promedioMayores70() {
    const n = parseInt(prompt("Ingrese número de calificaciones:"));
    if (isNaN(n) || n <= 0) {
        alert("Por favor, ingrese un número válido.");
        return;
    }
    const calificaciones = [];
    for (let i = 0; i < n; i++) {
        const nota = parseFloat(prompt(`Ingrese la nota ${i + 1}:`));
        if (!isNaN(nota)) {
            calificaciones.push(nota);
        } else {
            alert("Valor no válido. Se omitirá esta nota.");
        }
    }
    const notasAltas = calificaciones.filter(nota => nota >= 70);
    let promedio = 0;
    if (notasAltas.length > 0) {
        const suma = notasAltas.reduce((acc, val) => acc + val, 0);
        promedio = suma / notasAltas.length;
    }
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    const mensaje = `
        Notas ingresadas: ${calificaciones.join(", ")}<br>
        Promedio de notas ≥ 70: ${notasAltas.length > 0 ? promedio.toFixed(2) : "No hay notas mayores o iguales a 70."}
    `;

    contenedor.innerHTML = mensaje;
    console.log(mensaje.replace(/<br>/g, "\n"));
    alert(`Promedio de notas ≥ 70: ${promedio.toFixed(2)}`);
}
//promedioMayores70();

function contarNegativos() {
    const n = parseInt(prompt("Ingrese cuántos números desea ingresar:"));
    if (isNaN(n) || n <= 0) {
        alert("Por favor ingrese un número válido mayor que 0.");
        return;
    }
    const numeros = [];
    let contadorNegativos = 0;
    for (let i = 0; i < n; i++) {
        const num = parseFloat(prompt(`Ingrese el número ${i + 1}:`));
        numeros.push(num);
        if (num < 0) {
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
        Valores ingresados: ${numeros.join(", ")}<br>
        Cantidad de números negativos: ${contadorNegativos}
    `;

    contenedor.innerHTML = mensaje;
    console.log(mensaje.replace(/<br>/g, "\n"));
    alert(`Cantidad de números negativos: ${contadorNegativos}`);
}
//contarNegativos();

function promedioEdades() {
    const n = parseInt(prompt("Ingrese número de personas:"));
    if (isNaN(n) || n <= 0) {
        alert("Por favor, ingrese un número válido mayor que 0.");
        return;
    }
    const edades = [];
    let sumaMayores = 0, sumaMenores = 0;
    let contMayores = 0, contMenores = 0;
    for (let i = 0; i < n; i++) {
        const edad = parseInt(prompt(`Ingrese la edad de la persona ${i + 1}:`));
        if (!isNaN(edad)) {
            edades.push(edad);

            if (edad >= 18) {
                sumaMayores += edad;
                contMayores++;
            } else {
                sumaMenores += edad;
                contMenores++;
            }
        } else {
            alert("Edad no válida. Se omitirá esta persona.");
        }
    }
    const promedioMayores = contMayores > 0 ? (sumaMayores / contMayores).toFixed(2) : "No hay mayores de edad";
    const promedioMenores = contMenores > 0 ? (sumaMenores / contMenores).toFixed(2) : "No hay menores de edad";
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    const mensaje = `
        Edades ingresadas: ${edades.join(", ")}<br>
        Promedio de mayores de edad: ${promedioMayores}<br>
        Promedio de menores de edad: ${promedioMenores}
    `;
    contenedor.innerHTML = mensaje;
    console.log(mensaje.replace(/<br>/g, "\n"));
    alert(`Promedio de mayores: ${promedioMayores}\nPromedio de menores: ${promedioMenores}`);
}
//promedioEdades();

function tablaMultiplicar() {
    const numero = parseInt(prompt("Ingrese un número para mostrar su tabla de multiplicar:"));
    if (isNaN(numero)) {
        alert("Por favor ingrese un número válido.");
        return;
    }
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    const titulo = document.createElement("h2");
    titulo.textContent = `Tabla del ${numero}`;
    contenedor.appendChild(titulo);
    for (let i = 1; i <= 10; i++) {
        const resultado = numero * i;
        const linea = document.createElement("p");
        linea.textContent = `${numero} × ${i} = ${resultado}`;
        contenedor.appendChild(linea);

        console.log(`${numero} × ${i} = ${resultado}`);
    }
    alert(`Tabla del ${numero} mostrada en pantalla y consola.`);
}
//tablaMultiplicar();

function promedioParesImpares() {
    const n = parseInt(prompt("Ingrese la cantidad de números:"));
    if (isNaN(n) || n <= 0) {
        alert("Por favor, ingrese un número válido mayor que 0.");
        return;
    }
    const numeros = [];
    let sumaPares = 0, sumaImpares = 0;
    let contadorPares = 0, contadorImpares = 0;
    for (let i = 0; i < n; i++) {
        const num = parseFloat(prompt(`Ingrese el número ${i + 1}:`));
        if (!isNaN(num)) {
            numeros.push(num);

            if (num % 2 === 0) {
                sumaPares += num;
                contadorPares++;
            } else {
                sumaImpares += num;
                contadorImpares++;
            }
        } else {
            alert("Valor inválido, se omitirá este número.");
        }
    }
    const promedioPares = contadorPares > 0 ? (sumaPares / contadorPares).toFixed(2) : "No hay números pares";
    const promedioImpares = contadorImpares > 0 ? (sumaImpares / contadorImpares).toFixed(2) : "No hay números impares";
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    const mensaje = `
        Valores ingresados: ${numeros.join(", ")}<br>
        Promedio de pares: ${promedioPares}<br>
        Promedio de impares: ${promedioImpares}
    `;
    contenedor.innerHTML = mensaje;
    console.log(mensaje.replace(/<br>/g, "\n"));
    alert(`Promedio de pares: ${promedioPares}\nPromedio de impares: ${promedioImpares}`);
}
//promedioParesImpares();

