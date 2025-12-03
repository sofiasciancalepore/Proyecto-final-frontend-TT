import {eliminarProducto, vaciarCarrito} from "./funcionesCarrito.js"
import {obtenerCarrito} from "./storage.js"
import { actualizarContador } from "./ui.js"

const renderizarCarrito = () => {
    const carrito = obtenerCarrito()
    actualizarContador(carrito)

    const contenedor = document.getElementById("contenedor-carrito")
    const divAccionesCarrito = document.getElementById("acciones-carrito")

    // usamos innerHTML para vaciar lo que hay dentro de ambos
    contenedor.innerHTML = ""
    divAccionesCarrito.innerHTML = ""

    if (!carrito.length){ //si no hay productos en carrito
        const mensaje = document.createElement("p")
        mensaje.classList.add("mensaje-carrito-vacio")
        mensaje.textContent = "El carrito está vacío"

        contenedor.appendChild(mensaje)
        return //salgo de renderizarCarrito
    }

    //si hay productos en el carrito
    carrito.forEach((producto, id) =>{
        let tarjetaProducto = document.createElement("article");
        tarjetaProducto.classList.add("tarjeta-producto");

        let imagenProducto = document.createElement("img");
        imagenProducto.src = `../${producto.img}`;
        imagenProducto.alt = producto.nombre;

        let tituloProducto = document.createElement("h3");
        tituloProducto.textContent = producto.nombre;
      
        let precioProducto = document.createElement("p");
        precioProducto.textContent = `$${producto.precio}`;

        let botonEliminar = document.createElement("button");
        botonEliminar.classList.add("btn");
        botonEliminar.classList.add("btn-eliminar-carrito");
        botonEliminar.textContent = "Eliminar producto";

        botonEliminar.addEventListener("click", () => {
            eliminarProducto(id)
            renderizarCarrito() //una vez eliminado el producto, vuelve a renderizar actualizado
        });

        tarjetaProducto.appendChild(imagenProducto);
        tarjetaProducto.appendChild(tituloProducto);
        tarjetaProducto.appendChild(precioProducto);
        tarjetaProducto.appendChild(botonEliminar);

        contenedor.appendChild(tarjetaProducto);
    });

    let botonVaciar = document.createElement("button");
    botonVaciar.classList.add("btn");
    botonVaciar.classList.add("btn-vaciar-carrito");
    botonVaciar.textContent = "Vaciar carrito";

    botonVaciar.addEventListener("click", () => {
        vaciarCarrito()
        renderizarCarrito()
    });

    divAccionesCarrito.appendChild(botonVaciar);
};

document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrito()
});