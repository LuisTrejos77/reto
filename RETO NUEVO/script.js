// script.js

document.addEventListener("DOMContentLoaded", () => {
    const botonesComprar = document.querySelectorAll(".product button");
    const body = document.querySelector("body");

    // Crear el panel del carrito
    const carritoPanel = document.createElement("div");
    carritoPanel.classList.add("carrito-panel");
    carritoPanel.innerHTML = `
        <div class="carrito-header">
            <h2>🛒 Tu Carrito</h2>
            <button id="cerrarCarrito" class="cerrar-carrito">✖</button>
        </div>
        <div class="carrito-items"></div>
        <div class="carrito-footer">
            <p class="carrito-total">Total: $0</p>
            <button id="vaciarCarrito" class="vaciar-btn">Vaciar</button>
        </div>
    `;
    body.appendChild(carritoPanel);

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // --- Funciones ---
    function guardarCarrito() {
        localStorage.setItem("carrito", JSON.stringify(carrito));
    }

    function actualizarCarrito() {
        const contenedor = carritoPanel.querySelector(".carrito-items");
        contenedor.innerHTML = "";

        if (carrito.length === 0) {
            contenedor.innerHTML = `<p class="vacio">Tu carrito está vacío</p>`;
        } else {
            carrito.forEach((item, index) => {
                const div = document.createElement("div");
                div.classList.add("carrito-item");
                div.innerHTML = `
                    <img src="${item.img}" alt="${item.nombre}">
                    <div class="carrito-info">
                        <h3>${item.nombre}</h3>
                        <p>$${item.precio.toLocaleString()}</p>
                    </div>
                    <button class="eliminar-item" data-index="${index}">🗑️</button>
                `;
                contenedor.appendChild(div);
            });
        }

        const total = carrito.reduce((acc, item) => acc + item.precio, 0);
        carritoPanel.querySelector(".carrito-total").textContent = `Total: $${total.toLocaleString()}`;

        guardarCarrito();
    }

    function abrirCarrito() {
        carritoPanel.classList.add("activo");
    }

    function cerrarCarrito() {
        carritoPanel.classList.remove("activo");
    }

    // --- Eventos ---
    botonesComprar.forEach(boton => {
        boton.addEventListener("click", (e) => {
            const producto = e.target.closest(".product");
            const nombre = producto.querySelector("h2").textContent;
            const precioTexto = producto.querySelector(".price").textContent.replace("$", "").replace(/\./g, "").trim();
            const precio = parseInt(precioTexto);
            const img = producto.querySelector("img").src;

            carrito.push({ nombre, precio, img });
            actualizarCarrito();
            abrirCarrito();
        });
    });

    carritoPanel.addEventListener("click", (e) => {
        if (e.target.classList.contains("eliminar-item")) {
            const index = e.target.dataset.index;
            carrito.splice(index, 1);
            actualizarCarrito();
        }
    });

    document.getElementById("cerrarCarrito").addEventListener("click", cerrarCarrito);
    document.getElementById("vaciarCarrito").addEventListener("click", () => {
        carrito = [];
        actualizarCarrito();
    });

    // --- Render inicial ---
    actualizarCarrito();
});
