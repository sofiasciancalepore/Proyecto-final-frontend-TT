export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito")
    if(contador){
        contador.textContent = carrito.length //nos da la longitud del array carrito
    }
}

export const mostrarMensaje = (texto) => {
    alert(texto)
}