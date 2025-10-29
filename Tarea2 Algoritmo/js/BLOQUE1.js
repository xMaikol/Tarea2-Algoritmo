function contarCaracteres() {
    let frase = prompt("Ingrese la frase publicitaria:");
    let cantidad = frase.length;
    let mensaje = "La frase tiene " + cantidad + " caracteres.";

    document.writeln(mensaje);   
    alert(mensaje);              
    console.log(mensaje);        
}
//contarCaracteres();

function contarVocal() {
    let titulo = prompt("Ingrese un título:");
    let vocal = prompt("Ingrese la vocal que desea contar:").toLowerCase();
    let contador = 0;
    for (let i = 0; i < titulo.length; i++) {
        if (titulo[i].toLowerCase() === vocal) {
            contador++;
        }
    }
    let mensaje = "La vocal '" + vocal + "' aparece " + contador + " veces.";
    document.writeln(mensaje);  
    alert(mensaje);             
    console.log(mensaje);       
}
//contarVocal();

function invertirNombre() {
    let producto = prompt("Ingrese el nombre del producto:");
    let invertido = producto.split("").reverse().join("");
    let mensaje = "El nombre invertido es: " + invertido;
    document.writeln(mensaje);  
    alert(mensaje);             
    console.log(mensaje);       
}
//invertirNombre();

function compararCiudades() {
    let ciudad1 = prompt("Ingrese el nombre de la primera ciudad:");
    let ciudad2 = prompt("Ingrese el nombre de la segunda ciudad:");
    let mensaje = "";
    if (ciudad1.length > ciudad2.length) {
        mensaje = "La palabra '" + ciudad1 + "' tiene más letras.";
    } else if (ciudad2.length > ciudad1.length) {
        mensaje = "La palabra '" + ciudad2 + "' tiene más letras.";
    } else {
        mensaje = "Ambas palabras tienen la misma cantidad de letras.";
    }
    document.writeln(mensaje);  
    alert(mensaje);             
    console.log(mensaje);      
}
//compararCiudades();

function obtenerIniciales() {
    let cargo = prompt("Ingrese el cargo profesional:");
    let palabras = cargo.split(" ");
    let iniciales = "";
    for (let i = 0; i < palabras.length; i++) {
        if (palabras[i].length > 0) {  
            iniciales += palabras[i][0].toUpperCase() + ".";
        }
    }
    document.writeln("Iniciales: " + iniciales);  
    alert("Iniciales: " + iniciales);             
    console.log("Iniciales: " + iniciales);       
}
//obtenerIniciales();
