function contarCaracteresFrases() {
    const input = prompt("Escribe tus frases separadas por coma (Ej: La tecnología avanza, Innovar para crecer):");
    if (!input) return; 
    const frases = input.split(",").map(f => f.trim()).filter(f => f.length > 0);
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    frases.forEach(frase => {
        const cantidad = frase.length;
        const mensaje = `"${frase}" → ${cantidad} caracteres`;
        const p = document.createElement("p");
        p.textContent = mensaje;
        contenedor.appendChild(p);
        console.log(mensaje);
    });
}
//contarCaracteresFrases();

function contarVocalesEnTitulos() {
    const inputTitulos = prompt("Escribe los títulos separados por coma (Ej: Programación avanzada, Desarrollo web):");
    if (!inputTitulos) return;
    const titulos = inputTitulos.split(",").map(t => t.trim()).filter(t => t.length > 0);
    const vocalInput = prompt("Ingrese la vocal que desea contar (Ej: a):");
    if (!vocalInput) return;
    const vocal = vocalInput.toLowerCase();
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    titulos.forEach(titulo => {
        let contador = 0;
        for (let i = 0; i < titulo.length; i++) {
            if (titulo[i].toLowerCase() === vocal) {
                contador++;
            }
        }
        const mensaje = `"${titulo}" → ${contador} ${contador === 1 ? "vez" : "veces"} la '${vocal}'`;
        const p = document.createElement("p");
        p.textContent = mensaje;
        contenedor.appendChild(p);
        console.log(mensaje);
    });
}
//contarVocalesEnTitulos();

function invertirNombresProductos() {
    const inputProductos = prompt("Escribe los nombres de los productos separados por coma (Ej: Laptop, Celular, Tablet):");
    if (!inputProductos) return;
    const productos = inputProductos.split(",").map(p => p.trim()).filter(p => p.length > 0);
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    productos.forEach(producto => {
        const invertido = producto.split("").reverse().join("");
        const mensaje = `"${producto}" → "${invertido}"`;
        const p = document.createElement("p");
        p.textContent = mensaje;
        contenedor.appendChild(p);
        console.log(mensaje);
    });
}
//invertirNombresProductos();

function ciudadMasLarga() {
    const inputCiudades = prompt("Escribe los nombres de las ciudades separados por coma (Ej: Milagro, Guayaquil, Quito, Cuenca):");
    if (!inputCiudades) return;
    const ciudades = inputCiudades.split(",").map(c => c.trim()).filter(c => c.length > 0);
    if (ciudades.length === 0) return;
    let ciudadMax = ciudades[0];
    for (let i = 1; i < ciudades.length; i++) {
        if (ciudades[i].length > ciudadMax.length) {
            ciudadMax = ciudades[i];
        }
    }
    const mensaje = `La ciudad con más letras es '${ciudadMax}' (${ciudadMax.length} letras).`;
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    const p = document.createElement("p");
    p.textContent = mensaje;
    contenedor.appendChild(p);
    console.log(mensaje);
}
//ciudadMasLarga();

function obtenerInicialesCargos() {
    const inputCargos = prompt("Escribe los cargos profesionales separados por coma (Ej: Director General Académico, Jefe de Laboratorio):");
    if (!inputCargos) return;
    const cargos = inputCargos.split(",").map(c => c.trim()).filter(c => c.length > 0);
    let contenedor = document.getElementById("resultado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "resultado";
        document.body.appendChild(contenedor);
    }
    contenedor.innerHTML = ""; 
    cargos.forEach(cargo => {
        const palabras = cargo.split(" ").filter(p => p.length > 0);
        const iniciales = palabras.map(p => p[0].toUpperCase()).join(".") + ".";
        const mensaje = `"${cargo}" → ${iniciales}`;
        const p = document.createElement("p");
        p.textContent = mensaje;
        contenedor.appendChild(p);
        console.log(mensaje);
    });
}
//obtenerInicialesCargos();
