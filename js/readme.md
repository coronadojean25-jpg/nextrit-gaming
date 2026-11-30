# NEXTRIT GAMING

## Descripción del proyecto

NEXTRIT GAMING es una tienda virtual especializada en productos y accesorios gamer, desarrollada como proyecto académico del programa Análisis y Desarrollo de Software (ADSO).

El sistema permite consultar un catálogo de productos, registrar usuarios, iniciar sesión y administrar productos mediante un panel exclusivo para administradores.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Firebase Authentication
- Cloud Firestore
- Node.js
- Vite
- Git y GitHub

## Funcionalidades

- Registro de usuarios.
- Inicio y cierre de sesión.
- Catálogo público de productos.
- Actualización del catálogo en tiempo real.
- Diferenciación de roles.
- Panel de administración.
- Creación, consulta, actualización y eliminación de productos.
- Validación de formularios.
- Reglas de seguridad en Firestore.
- Diseño adaptable a diferentes dispositivos.

## Roles del sistema

### Cliente

Puede registrarse, iniciar sesión y consultar los productos disponibles.

### Administrador

Puede acceder al panel administrativo y agregar, consultar, editar y eliminar productos.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/coronadojean25-jpg/nextrit-gaming.git
```

Ingresar a la carpeta del proyecto:

```bash
cd nextrit-gaming
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

## Base de datos

El proyecto utiliza Cloud Firestore con las siguientes colecciones:

- productos
- administradores

Cada producto contiene nombre, descripción, precio, categoría, imagen y fecha de creación.

## Seguridad

Las reglas de Firestore permiten la lectura pública del catálogo y restringen la creación, modificación y eliminación de productos a los administradores autorizados.

## Autor

Diego David Coronado Lozano

Aprendiz de Análisis y Desarrollo de Software — SENA

2026