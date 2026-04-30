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

    // Por ahora, imprimimos en consola para verificar 
    console.log("Arreglo Izquierdo:", edadesIzquierda);
    
    // Invocamos la función de pintar 
    pintarArregloIzquierda();
}

function pintarArregloIzquierda() {
    // Obtenemos la referencia del cuerpo de la tabla izquierda
    const tabla = document.getElementById('tablaIzquierda');
    
    // Limpiamos el contenido actual para que no se dupliquen los datos
    tabla.innerHTML = "";

    // Recorremos el arreglo izquierdo
    for (let i = 0; i < edadesIzquierda.length; i++) {
        // Creamos una nueva fila
        const fila = document.createElement('tr');

        // Insertamos las 3 columnas requeridas: Valor, Botón Eliminar y Botón Mover
        // Agregamos placeholders para las funciones de los botones que haremos en los siguientes pasos
        fila.innerHTML = `
            <td>${edadesIzquierda[i]}</td>
            <td>
                <button class="btn-eliminar" onclick="eliminarIzquierdo(${i})">Eliminar</button>
            </td>
            <td>
                <button class="btn-mover" onclick="moverHaciaDerecha(${i})">➜</button>
            </td>
        `;

        // Añadimos la fila al cuerpo de la tabla
        tabla.appendChild(fila);
    }
}

function eliminarIzquierdo(indice) {
    // Utilizamos el método splice para eliminar 1 elemento en la posición 'indice'
    // El primer parámetro es la posición y el segundo la cantidad de elementos a borrar
    edadesIzquierda.splice(indice, 1);

    // Después de modificar el arreglo, debemos volver a pintar la tabla
    // para que el usuario vea el cambio inmediatamente
    pintarArregloIzquierda();
}

function pintarArregloDerecha() {
    // Obtenemos la referencia del cuerpo de la tabla derecha
    const tabla = document.getElementById('tablaDerecha');
    
    // Limpiamos el contenido para evitar duplicados
    tabla.innerHTML = "";

    // Recorremos el arreglo derecho
    for (let i = 0; i < edadesDerecha.length; i++) {
        const fila = document.createElement('tr');

        // Siguiendo el HTML estático: Mover | Valor | Eliminar
        fila.innerHTML = `
            <td>
                <button class="btn-mover" onclick="moverHaciaIzquierda(${i})">⬅</button>
            </td>
            <td>${edadesDerecha[i]}</td>
            <td>
                <button class="btn-eliminar" onclick="eliminarDerecho(${i})">Eliminar</button>
            </td>
        `;

        tabla.appendChild(fila);
    }
}

function eliminarDerecho(indice) {
    // Al igual que en el lado izquierdo, usamos splice para remover el elemento[cite: 2]
    edadesDerecha.splice(indice, 1);

    // Refrescamos la tabla derecha para mostrar el cambio[cite: 2]
    pintarArregloDerecha();
}

function moverHaciaDerecha(indice) {
    //Obtenemos el valor del arreglo izquierdo en esa posición
    const edadAMover = edadesIzquierda[indice];

    // Lo agregamos al arreglo derecho usando .push()
    edadesDerecha.push(edadAMover);

    // Eliminamos el elemento del arreglo izquierdo usando .splice()
    edadesIzquierda.splice(indice, 1);

    // Volvemos a pintar ambos arreglos para reflejar el cambio[cite: 2]
    pintarArregloIzquierda();
    pintarArregloDerecha();
}

function moverHaciaIzquierda(indice) {
    // Tomamos el elemento del arreglo derecho usando el índice proporcionado
    const edadAMover = edadesDerecha[indice];

    // Lo agregamos al arreglo izquierdo
    edadesIzquierda.push(edadAMover);

    // Eliminamos el elemento del arreglo derecho
    edadesDerecha.splice(indice, 1);

    // Volvemos a pintar ambos arreglos para actualizar la interfaz
    pintarArregloIzquierda();
    pintarArregloDerecha();
}