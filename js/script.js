/* ========================================
   LICORES OCCIDENTE - SCRIPT PRINCIPAL
======================================== */

/* ==========================
   CARRITO
========================== */

let carrito = JSON.parse(
    localStorage.getItem('carrito') || '[]'
);

function save() {
    localStorage.setItem(
        'carrito',
        JSON.stringify(carrito)
    );
}

function agregar(nombre, precio) {

    carrito.push({
        n: nombre,
        p: precio
    });

    save();
    render();
}

function comprarAhora(nombre, precio) {

    agregar(nombre, precio);

    location.href = 'checkout.html';
}

function vaciarCarrito() {

    if (
        confirm(
            '¿Desea vaciar el carrito?'
        )
    ) {

        carrito = [];

        save();

        render();
    }
}

function render() {

    const lista =
        document.getElementById('lista');

    let total = 0;

    if (lista) {

        lista.innerHTML = '';

        carrito.forEach(item => {

            total += item.p;

            lista.innerHTML += `
                <li>
                    ${item.n}
                    -
                    $${item.p.toLocaleString()}
                </li>
            `;
        });
    }

    const contador =
        document.getElementById('cont');

    if (contador) {

        contador.innerText =
            carrito.length;
    }

    const totalHTML =
        document.getElementById('total');

    if (totalHTML) {

        totalHTML.innerText =
            '$' + total.toLocaleString();
    }
}

/* ==========================
   CONTACTO
========================== */

async function enviarMensaje() {

    const nombre =
        document.getElementById('nombre')?.value;

    const correo =
        document.getElementById('correo')?.value;

    const mensaje =
        document.getElementById('mensaje')?.value;

    const estado =
        document.getElementById('estado');

    if (
        !nombre ||
        !correo ||
        !mensaje
    ) {

        if (estado) {

            estado.innerText =
                'Complete todos los campos';
        }

        return;
    }

    try {

        await fetch(
            'http://localhost:3000/api/contacto',
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                    'application/json'
                },

                body: JSON.stringify({
                    nombre,
                    correo,
                    mensaje
                })
            }
        );

        if (estado) {

            estado.innerText =
                'Mensaje enviado correctamente';
        }

    } catch (error) {

        if (estado) {

            estado.innerText =
                'Servidor no disponible';
        }
    }
}

/* ==========================
   CHECKOUT
========================== */

async function finalizarCompra() {

    if (!carrito.length) {

        alert('Carrito vacío');

        return;
    }

    const nombre =
        prompt(
            'Nombre completo'
        );

    if (!nombre) return;

    const telefono =
        prompt(
            'Teléfono'
        );

    if (!telefono) return;

    const total =
        carrito.reduce(
            (acum, item) =>
            acum + item.p,
            0
        );

    try {

        await fetch(
            'http://localhost:3000/api/pedidos',
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                    'application/json'
                },

                body: JSON.stringify({
                    nombre,
                    telefono,
                    total
                })
            }
        );

    } catch (error) {

        console.log(
            'Servidor no disponible'
        );
    }

    alert(
        'Pedido registrado correctamente'
    );

    carrito = [];

    save();

    render();
}

/* ==========================
   VERIFICACIÓN DE EDAD
========================== */

function entrar() {

    const modal =
        document.getElementById('age');

    if (modal) {

        modal.style.display =
            'none';
    }

    localStorage.setItem(
        'edad',
        'ok'
    );
}

function salir() {

    location.href =
        'https://google.com';
}

/* ==========================
   INICIO
========================== */

window.onload = () => {

    render();

    const modal =
        document.getElementById('age');

    console.log(
        'Edad guardada:',
        localStorage.getItem('edad')
    );

    if (
        modal &&
        localStorage.getItem('edad') === 'ok'
    ) {

        modal.style.display = 'none';
    }
};

async function finalizarCompra(){
 alert('Pedido registrado correctamente. Gracias por su compra.');
 localStorage.removeItem('carrito');
 location.href='index.html';
}

document.addEventListener("DOMContentLoaded", () => {

    const paginaActual = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const enlaces = document.querySelectorAll(".navbar a");

    enlaces.forEach(enlace => {

        const href = enlace.getAttribute("href");

        if (!href) return;

        const nombreArchivo = href
            .split("/")
            .pop()
            .toLowerCase();

        if (nombreArchivo === paginaActual) {

            enlace.classList.add("active");

        }

    });

});
function agregarConCantidad(nombre, precio, inputId, stock){
 const cantidad=parseInt(document.getElementById(inputId).value)||1;
 if(cantidad>stock){alert('Solo hay '+stock+' unidades disponibles');return;}
 for(let i=0;i<cantidad;i++){carrito.push({n:nombre,p:precio});}
 save(); render();
 alert(cantidad+' unidad(es) añadidas al carrito');
}
