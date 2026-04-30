let edadesIzquierda = [];
let edadesDerecha = [];

function agregarEdad(){
    const inputEdad = document.getElementById('edad');
    const edad = inputEdad.value;

    // Validamos que no esté vacío
    if (edad === "") {
        alert("Por favor, ingrese una edad.");
        return;
    }

    // Convertimos el valor a número entero
    const edadNumerica = parseInt(edad);

    // Agregamos el valor al arreglo izquierdo
    edadesIzquierda.push(edadNumerica);

    // Limpiamos la caja de texto para una nueva entrada
    inputEdad.value = "";

    // Por ahora, imprimimos en consola para verificar (en el paso 3 haremos el renderizado)
    console.log("Arreglo Izquierdo:", edadesIzquierda);
    
}