import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp
} from "firebase/firestore";

// ELEMENTOS DEL HTML

const panelAdmin = document.getElementById("panelAdmin");
const estadoAcceso = document.getElementById("estadoAcceso");
const formulario = document.getElementById("formularioProducto");
const tablaProductos = document.getElementById("tablaProductos");

const productoId = document.getElementById("productoId");
const nombre = document.getElementById("nombre");
const descripcion = document.getElementById("descripcion");
const precio = document.getElementById("precio");
const categoria = document.getElementById("categoria");
const imagen = document.getElementById("imagen");

const mensajeProducto = document.getElementById("mensajeProducto");
const tituloFormulario = document.getElementById("tituloFormulario");
const cancelarEdicion = document.getElementById("cancelarEdicion");
const cerrarSesion = document.getElementById("cerrarSesion");

const totalProductos = document.getElementById("totalProductos");
const totalCategorias = document.getElementById("totalCategorias");

const productosRef = collection(db, "productos");

let esAdministrador = false;

// VERIFICAR ADMINISTRADOR

onAuthStateChanged(auth, async (usuario) => {

    esAdministrador = false;
    panelAdmin.hidden = true;

    if (!usuario) {

        window.location.href = "login.html";
        return;

    }

    try {

        const administrador = await getDoc(
            doc(db, "administradores", usuario.uid)
        );

        if (!administrador.exists()) {

            alert("No tienes permisos de administrador.");

            window.location.href = "index.html";
            return;

        }

        if (auth.currentUser?.uid !== usuario.uid) {
            return;
        }

        esAdministrador = true;

        estadoAcceso.hidden = true;
        panelAdmin.hidden = false;

        cargarProductos();

    } catch (error) {

        console.error(error);

        estadoAcceso.textContent =
            "Error al verificar los permisos.";

    }

});

// CONSULTAR PRODUCTOS - READ

async function cargarProductos() {

    try {

        const consulta = await getDocs(productosRef);

        tablaProductos.innerHTML = "";

        const categorias = new Set();

        totalProductos.textContent = consulta.size;

        consulta.forEach((documento) => {

            const producto = documento.data();

            categorias.add(producto.categoria);

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td><img alt="Producto"></td>
                <td class="nombre-producto"></td>
                <td class="categoria-producto"></td>
                <td class="precio-producto"></td>
                <td>
                    <button class="btn-editar">
                        Editar
                    </button>

                    <button class="btn-eliminar">
                        Eliminar
                    </button>
                </td>
            `;

            fila.querySelector("img").src =
                producto.imagen;

            fila.querySelector(".nombre-producto").textContent =
                producto.nombre;

            fila.querySelector(".categoria-producto").textContent =
                producto.categoria;

            fila.querySelector(".precio-producto").textContent =
                "$" + Number(producto.precio).toLocaleString("es-CO");

            fila.querySelector(".btn-editar")
                .addEventListener("click", () => {

                    editarProducto(documento.id, producto);

                });

            fila.querySelector(".btn-eliminar")
                .addEventListener("click", () => {

                    eliminarProducto(documento.id);

                });

            tablaProductos.appendChild(fila);

        });

        totalCategorias.textContent = categorias.size;

        if (consulta.empty) {

            tablaProductos.innerHTML = `
                <tr>
                    <td colspan="5">
                        No hay productos registrados.
                    </td>
                </tr>
            `;

        }

    } catch (error) {

        console.error(error);

        mensajeProducto.textContent =
            "Error al cargar los productos.";

    }

}

// CREAR Y ACTUALIZAR PRODUCTOS

formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    if (!esAdministrador) {
        return;
    }

    const datosProducto = {

        nombre: nombre.value.trim(),
        descripcion: descripcion.value.trim(),
        precio: Number(precio.value),
        categoria: categoria.value,
        imagen: imagen.value.trim()

    };

    // VALIDACIONES

    if (
        datosProducto.nombre === "" ||
        datosProducto.descripcion === "" ||
        datosProducto.categoria === "" ||
        datosProducto.imagen === ""
    ) {

        mensajeProducto.textContent =
            "Completa todos los campos.";

        return;

    }

    if (
        !Number.isFinite(datosProducto.precio) ||
        datosProducto.precio <= 0
    ) {

        mensajeProducto.textContent =
            "El precio debe ser mayor que cero.";

        return;

    }

    try {

        const url = new URL(datosProducto.imagen);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
            throw new Error("URL no válida");
        }

    } catch {

        mensajeProducto.textContent =
            "Ingresa una URL de imagen válida.";

        return;

    }

    try {

        if (productoId.value === "") {

            // CREAR PRODUCTO - CREATE

            await addDoc(productosRef, {

                ...datosProducto,

                fechaCreacion: serverTimestamp()

            });

            mensajeProducto.textContent =
                "Producto agregado correctamente.";

        } else {

            // ACTUALIZAR PRODUCTO - UPDATE

            await updateDoc(
                doc(db, "productos", productoId.value),
                datosProducto
            );

            mensajeProducto.textContent =
                "Producto actualizado correctamente.";

        }

        limpiarFormulario();

        await cargarProductos();

    } catch (error) {

        console.error(error);

        mensajeProducto.textContent =
            "Error al guardar el producto.";

    }

});

// EDITAR PRODUCTO

function editarProducto(id, producto) {

    productoId.value = id;

    nombre.value = producto.nombre;
    descripcion.value = producto.descripcion;
    precio.value = producto.precio;
    categoria.value = producto.categoria;
    imagen.value = producto.imagen;

    tituloFormulario.textContent = "Editar producto";

    cancelarEdicion.hidden = false;

    mensajeProducto.textContent = "";

    formulario.scrollIntoView({

        behavior: "smooth",
        block: "center"

    });

}

// ELIMINAR PRODUCTO - DELETE

async function eliminarProducto(id) {

    if (!esAdministrador) {
        return;
    }

    const confirmar = confirm(
        "¿Estás seguro de eliminar este producto?"
    );

    if (!confirmar) {
        return;
    }

    try {

        await deleteDoc(
            doc(db, "productos", id)
        );

        if (productoId.value === id) {
            limpiarFormulario();
        }

        mensajeProducto.textContent =
            "Producto eliminado correctamente.";

        await cargarProductos();

    } catch (error) {

        console.error(error);

        mensajeProducto.textContent =
            "Error al eliminar el producto.";

    }

}

// LIMPIAR FORMULARIO

function limpiarFormulario() {

    formulario.reset();

    productoId.value = "";

    tituloFormulario.textContent = "Agregar producto";

    cancelarEdicion.hidden = true;

}

// CANCELAR EDICION

cancelarEdicion.addEventListener("click", () => {

    limpiarFormulario();

    mensajeProducto.textContent = "";

});

// CERRAR SESION

cerrarSesion.addEventListener("click", async () => {

    try {

        await signOut(auth);

        window.location.href = "login.html";

    } catch (error) {

        console.error(error);

        alert("No se pudo cerrar la sesión.");

    }

});