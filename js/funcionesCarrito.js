// funciones que trabajan con el producto
import {guardarCarrito, obtenerCarrito, vaciarCarritoStorage} from "./storage.js"
import {actualizarContador, mostrarMensaje} from "./ui.js"

export const agregarAlCarrito =  (producto) => { //la exporto para luego usarla en el html
    const carrito = obtenerCarrito() //me traigo el carrito del storage
    carrito.push(producto) //le guardo un nuevo producto al array

    guardarCarrito(carrito) // guardo en el storage el carrito actualizado
    actualizarContador(carrito)
    mostrarMensaje("El producto fue agregado al carrito")
}

export const eliminarProducto = (id) => {
    const carrito = obtenerCarrito()
    carrito.splice(id, 1) //quita este elemento del array a través de su id

    guardarCarrito(carrito)
    actualizarContador(carrito)
    mostrarMensaje("El producto fue eliminado del carrito")
}

export const vaciarCarrito = () => {
    vaciarCarritoStorage()
    actualizarContador([])
    mostrarMensaje("El carrito fue vaciado")
}