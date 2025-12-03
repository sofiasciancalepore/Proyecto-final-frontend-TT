const KEY = "carrito" 

export const guardarCarrito = (carrito) => {
    localStorage.setItem(KEY, JSON.stringify(carrito)) 
    // convertimos el carrito en string para poder guardarlo
}

export const obtenerCarrito = () => {
    return JSON.parse(localStorage.getItem(KEY)) || []
    // si eso no existe me trae el vacío
}

export const vaciarCarritoStorage = () => { 
    localStorage.removeItem(KEY)
}