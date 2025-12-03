import {agregarAlCarrito} from "./funcionesCarrito.js";
import {obtenerCarrito} from "./storage.js";
import {actualizarContador} from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {

    const contenedor = document.getElementById("contenedor-tarjetas")

    const carrito = obtenerCarrito()
    actualizarContador(carrito)

    //pido los productos al json con fetch
    fetch("./data/productos.json") //me retorna una promesa
    .then((respuesta) => {
        if (!respuesta.ok) { //si la respuesta no es exitosa:
            throw new Error(`Error HTTP status: ${respuesta.status}`)
        }

        return respuesta.json()
    })
    .then((data) => {
        data.forEach(producto => {

            //Creo el article que contendrá las tarjetas de producto
            let tarjetaProducto = document.createElement("article");
            tarjetaProducto.classList.add("tarjeta-producto");

            //Creo la imagen del producto
            let imagenProducto = document.createElement("img");
            imagenProducto.src = `./${producto.img}`;
            imagenProducto.alt = producto.nombre;

            //Creo el título del producto
            let tituloProducto = document.createElement("h3");
            tituloProducto.textContent = producto.nombre;

            //Creo el precio del producto
            let precioProducto = document.createElement("p");
            precioProducto.textContent = `$${producto.precio}`;

            //Creo el botón de agregar al carrito
            let botonAgregar = document.createElement("button");
            botonAgregar.classList.add("btn");
            botonAgregar.textContent = "Agregar al carrito";

            botonAgregar.addEventListener("click", () => {
                agregarAlCarrito(producto)
            })

            //Agrego imagen, título, precio y botón al article/tarjeta
            tarjetaProducto.appendChild(imagenProducto);
            tarjetaProducto.appendChild(tituloProducto);
            tarjetaProducto.appendChild(precioProducto);
            tarjetaProducto.appendChild(botonAgregar);

            //Agrego el article/tarjeta al div   
            contenedor.appendChild(tarjetaProducto);
        })
    })
    .catch((error) => {
        console.log(error)
    })
})