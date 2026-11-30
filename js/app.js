import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import {
    collection,
    doc,
    getDoc,
    onSnapshot
} from "firebase/firestore";

// ELEMENTOS DEL HTML

const botonesInvitado = document.getElementById("botonesInvitado");
const botonesUsuario = document.getElementById("botonesUsuario");
const nombreUsuario = document.getElementById("nombreUsuario");
const rolUsuario = document.getElementById("rolUsuario");
const botonAdmin = document.getElementById("botonAdmin");
const cerrarSesion = document.getElementById("cerrarSesion");
const listaProductos = document.getElementById("listaProductos");

// CONTROL DE SESION Y ROLES

onAuthStateChanged(auth, async (usuario) => {

    botonAdmin.hidden = true;
    rolUsuario.textContent = "";
    rolUsuario.classList.remove("rol-admin");

    if (usuario) {

        botonesInvitado.hidden = true;
        botonesUsuario.hidden = false;

        nombreUsuario.textContent =
            "Hola, " + (usuario.displayName || "Gamer");

        rolUsuario.textContent = "Verificando rol...";

        try {

            const referencia = doc(
                db,
                "administradores",
                usuario.uid
            );

            const administrador = await getDoc(referencia);

            if (auth.currentUser?.uid !== usuario.uid) {
                return;
            }

            if (administrador.exists()) {

                rolUsuario.textContent = "Administrador";

                rolUsuario.classList.add("rol-admin");

                botonAdmin.hidden = false;

            } else {

                rolUsuario.textContent = "Cliente";

                botonAdmin.hidden = true;

            }

        } catch (error) {

            console.error(error);

            if (auth.currentUser?.uid !== usuario.uid) {
                return;
            }

            rolUsuario.textContent = "Rol no verificado";

            botonAdmin.hidden = true;

        }

    } else {

        botonesInvitado.hidden = false;
        botonesUsuario.hidden = true;

        nombreUsuario.textContent = "";
        rolUsuario.textContent = "";

    }

});

// CERRAR SESION

cerrarSesion.addEventListener("click", async () => {

    try {

        await signOut(auth);

        window.location.href = "index.html";

    } catch (error) {

        console.error(error);

        alert("No se pudo cerrar la sesión.");

    }

});

// CATALOGO DE PRODUCTOS EN TIEMPO REAL

function cargarProductos() {

    const productosRef = collection(db, "productos");

    onSnapshot(productosRef, (consulta) => {

        listaProductos.innerHTML = "";

        if (consulta.empty) {

            listaProductos.textContent =
                "No hay productos disponibles.";

            return;

        }

        consulta.forEach((documento) => {

            const producto = documento.data();

            const tarjeta = document.createElement("article");

            tarjeta.className = "product-card";

            tarjeta.innerHTML = `

                <div class="product-image">

                    <span class="product-tag">
                        DISPONIBLE
                    </span>

                    <img alt="" loading="lazy">

                </div>

                <div class="product-info">

                    <span class="product-category"></span>

                    <h3></h3>

                    <p></p>

                    <div class="product-bottom">

                        <strong></strong>

                        <a href="#" class="ver-producto">
                            Ver producto
                        </a>

                    </div>

                </div>

            `;

            const imagen = tarjeta.querySelector("img");

            imagen.src = producto.imagen;
            imagen.alt = producto.nombre;

            tarjeta.querySelector(".product-category").textContent =
                producto.categoria;

            tarjeta.querySelector("h3").textContent =
                producto.nombre;

            tarjeta.querySelector("p").textContent =
                producto.descripcion;

            tarjeta.querySelector("strong").textContent =
                "$" + Number(producto.precio).toLocaleString("es-CO");

            tarjeta.querySelector(".ver-producto")
                .addEventListener("click", (evento) => {

                    evento.preventDefault();

                    alert(
                        producto.nombre + "\n\n" +
                        producto.descripcion + "\n\n" +
                        "Precio: $" +
                        Number(producto.precio).toLocaleString("es-CO")
                    );

                });

            listaProductos.appendChild(tarjeta);

        });

    }, (error) => {

        console.error(error);

        listaProductos.textContent =
            "No se pudieron cargar los productos.";

    });

}

cargarProductos();