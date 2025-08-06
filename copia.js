//Variables
total = 0;

let alCarrito = [];

let carritoRecuperado = [];

const login = document.getElementById('login');

const pagina = document.getElementById('pagina');

const header = document.getElementById('header');

const selectorProducto = document.getElementById('selectorProducto');

const pestaniaCarrito = document.getElementById('pestaniaCarrito');

const carrito = document.getElementById('carrito');

const muestroTotal = document.getElementById('muestroTotal');

const inicioORegistro = document.getElementById('inicioORegistro');

const productosDisponibles = document.getElementById('mostrarProductos');

const pestaniaIniciarSesion = document.getElementById('pestaniaIniciarSesion');

const pestaniaRegistrarse = document.getElementById('pestaniaRegistrarse');


//----------Eventos----------

const inicio = document.getElementById('inicio');
inicio.addEventListener('click', irAPestaniaIniciarSesion);

const registro = document.getElementById('registro');
registro.addEventListener('click', irAPestaniaRegistrarse);

const registrarme = document.getElementById('registrarme').addEventListener('click', registrate);

const formulario=document.getElementById('formulario');

const inicioSesion = document.getElementById('inicioSesion').addEventListener('click',iniciarSesion);

const usuario = document.getElementById('inicioUsuario').addEventListener('keydown', (e) => { e.key === 'Enter' && iniciarSesion() });

const contrasenia = document.getElementById('inicioContrasenia').addEventListener('keydown', (e) => { e.key === 'Enter' && iniciarSesion() });

const telefono = document.getElementById('registroTelefono').addEventListener('keydown', (e) => { e.key === 'Enter' && registrate() });

const irAlCarrito = document.getElementById('irAlCarrito').addEventListener('click', () => { comprar(alCarrito) });

const botonCerrarCarrito = document.getElementById('botonCerrarCarrito').addEventListener('click', () => { productosEnVenta(productos) });

const botonPagar = document.getElementById('botonPagar').addEventListener('click', pagar);

const salir = document.getElementById('salir').addEventListener('click', cerrarSesion);



//----------Funciones----------

//Agrega productos al array del carrito y al localStorage
function recuperarCarrito() {
    carritoRecuperado = JSON.parse(localStorage.getItem('productosDelCarrito'));
    carritoRecuperado != null && (alCarrito = carritoRecuperado);
}

//Intercambia de la pestaña de iniciar sesión a la de registrarse
function irAPestaniaRegistrarse() {
    registro.classList.add("active");
    pestaniaRegistrarse.classList.remove("hide");
    inicio.classList.remove("active");
    pestaniaIniciarSesion.classList.add("hide");
}

//Intercambia de la pestaña de registrarse a la de iniciar sesión
function irAPestaniaIniciarSesion() {
    inicio.classList.add("active");
    pestaniaIniciarSesion.classList.remove("hide");
    registro.classList.remove("active");
    pestaniaRegistrarse.classList.add("hide");
}

//Toma los usuarios de la API para verificar si el Usu y Contra son correctos
//si los verifica, muestra los productos y caso contrario vuelve a iniciar sesión
function iniciarSesion() {
    const api = './usuarios.json';
    fetch(api)
        .then(resultado => resultado.json())
        .then(data => {
            let usuario = document.getElementById('inicioUsuario').value;
            document.getElementById('inicioUsuario').value='';
            const usuarioEncontrado = data.usuarios.find(persona => persona.usuario === usuario);
            let contrasenia = document.getElementById('inicioContrasenia').value;
            document.getElementById('inicioContrasenia').value='';
            const contraseniaEncontrada = data.usuarios.find(persona => persona.contrasenia === contrasenia);
            if ((usuarioEncontrado != undefined) && (contraseniaEncontrada != undefined)) {
                recuperarCarrito();
                productosEnVenta(productos);
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Usuario y/o constraseña incorrecto",
                    text: "Intenta de nuevo",
                });
            }
        })
        
}

//Permite ingresar los datos de un nuevo usuario y guardarlos con la 
//condicion de que ese usuario no exista en la base de datos de usuarios
function registrate() {
    const api = './usuarios.json';
    let pestania=false;
    fetch(api)
        .then(resultado => resultado.json())
        .then(data => {
            let usuario = document.getElementById('registroUsuario').value;
            const usuarioEncontrado = data.usuarios.find(persona => persona.usuario === usuario);
            if (usuarioEncontrado == undefined) {
                let nuevaContrasenia = document.getElementById('registroContrasenia').value;
                document.getElementById('registroContrasenia').value='';
                let nuevoNombre = document.getElementById('registroNombre').value;
                document.getElementById('registroNombre').value='';
                let nuevoEmail = document.getElementById('registroEmail').value;
                document.getElementById('registroEmail').value='';
                let nuevaDireccion = document.getElementById('registroDireccion').value;
                document.getElementById('registroDireccion').value='';
                let nuevoTelefono = document.getElementById('registroTelefono').value;
                document.getElementById('registroTelefono').value='';
                const persona = {
                    usuario: usuario,
                    contrasenia: nuevaContrasenia,
                    nombre: nuevoNombre,
                    mail: nuevoEmail,
                    direccion: nuevaDireccion,
                    telefono: nuevoTelefono,
                }
                Swal.fire({
                    icon: "success",
                    title: "Su usuario ha sido creado!",
                    text: "Por favor ingrese sesión!",
                });
                irAPestaniaIniciarSesion();
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Usuario existente!",
                    text: "Por favor pruebe con otro usuario",
                });
            }
        })}


//Renderiza los productos 
function productosEnVenta(productos) {
    login.classList.add("hide");
    pestaniaCarrito.classList.add("hide");
    header.classList.remove("hide");
    pagina.classList.remove("hide");
    mostrarProductos.innerHTML = '';
    for (const producto of productos) {
        mostrarProductos.innerHTML += `
        <div class="zona__card" style="width: 18rem;">
        <img src=${producto.img} class="zona__img" alt="${producto.titulo}">
        <div class="card-body">
        <h5 class="zona__titulo">${producto.titulo}</h5>
        <p class="zona__descripcion">Marca: ${producto.marca} <br> Precio: $${producto.precio}</p>
        <!--<button id="${producto.id}" type="button" href="#" class="boton compra" data-bs-toggle="modal" data-bs-target="#exampleModal">Añadir al carrito</button>-->
        <button id="${producto.id}" type="button" href="#" class="boton compra" >Añadir al carrito</button>
        </div>
        </div>`
    }
    const compra = document.getElementsByClassName('compra');
    for (const boton of compra) {
        boton.addEventListener('click', () => {
            const agregar = productos.find(producto => producto.id == boton.id);
            agregarAlCarrito(agregar);
        });
    }
}

//Filtra por tipo de producto
function filtrarPorTipoDeProducto() {
    let tipoDeProducto = selectorProducto.value;
    if (tipoDeProducto != 'todos') {
        const filtrarPorTipoDeProducto = productos.filter((producto) => producto.tipoProducto.toLowerCase() === tipoDeProducto);
        productosEnVenta(filtrarPorTipoDeProducto);
    } else {
        productosEnVenta(productos);
    }
}


//Guarda los productos en el array de carrito y en el localStorage
function agregarAlCarrito(agregar) {
    let existe=false;
    for (const prod of alCarrito) {
        if (prod.id == agregar.id){
            prod.cantidad++;
            existe=true;
        }
    }
    if (!existe){
        alCarrito.push(agregar);
    }
    localStorage.setItem('productosDelCarrito', JSON.stringify(alCarrito));
    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Su producto ha sido añadido al carrito",
        showConfirmButton: false,
        timer: 1500
    });
}

//Lleva a la sección del carrito donde renderiza los productos del carrito, esto
//sucede si el carrito tiene algun producto dentro
function comprar(productos) {
    carrito.innerHTML = '';
    seleccionarModoDePago();
    if (productos != '') {
        pagina.classList.add("hide");
        pestaniaCarrito.classList.remove("hide");
        for (const producto of productos) {
            carrito.innerHTML += `
        <div class="carrito__card">
            <div class="carrito__img"><img src="${producto.img}" alt="${producto.titulo}"></div>
            <div><h3>${producto.titulo}</h3>
            <h4>Marca: ${producto.marca}</h4></div>
            <div><p>Precio unitario: $${producto.precio} <br> Cantidad: ${producto.cantidad}<br> Precio total: $${producto.precio*producto.cantidad}</p></div>
            <div><button id="${producto.id}" class="boton eliminar"><i class="bi bi-trash3"></i></button></div>
        </div>`
        }
        const eliminar = document.getElementsByClassName('eliminar');
        for (const boton of eliminar) {
            boton.addEventListener('click', () => {
                const agregar = productos.find(producto => producto.id == boton.id);
                eliminarProductoDelCarrito(agregar);
            });
        }
    } else {
        Swal.fire({
            title: "El carrito está vacío",
            text: "Agregar productos!",
            icon: "error"
        });
    }
}

//Elimina productos del array de carrito y vuelve a guardar en el localStorage
function eliminarProductoDelCarrito(agregar) {
    alCarrito = alCarrito.filter((eliminado) => eliminado.id !== agregar.id);
    comprar(alCarrito);
    localStorage.setItem('productosDelCarrito', JSON.stringify(alCarrito));
    seleccionarModoDePago();
    console.table(alCarrito);
    alCarrito == '' && productosEnVenta(productos);
}

//Permite seleccionar modo de pago
function seleccionarModoDePago() {
    let modoDePago = selectorModoPago.value;
    if (modoDePago == 'seleccioneMetodoDePago') {
        muestroTotal.innerHTML = `<h3>Tu total a abonar es de: $${precioFinal(1)}</h3>`;
    } else if (modoDePago == 'transferencia') {
        muestroTotal.innerHTML = `<h3>Tu total a abonar es de: $${precioFinal(0.9)}</h3>`;
    } else if (modoDePago == 'tarjetaDebito') {
        muestroTotal.innerHTML = `<h3>Tu total a abonar es de: $${precioFinal(1)}</h3>`;
    } else if (modoDePago == 'tarjetaCredito') {
        muestroTotal.innerHTML = `<h3>Tu total a abonar es de: $${precioFinal(1.1)}</h3>`;
    }
}

//Me da el total la compra segun la forma de pago
function precioFinal(factor) {
    total = 0;
    for (precio of alCarrito) {
        total += precio.precio*precio.cantidad;
    }
    total = total * factor;
    return Math.round(total)
}

//Simula la compra volviendo al inicio
function pagar() {
    Swal.fire({
        title: "Gracias por su compra.",
        width: 600,
        padding: "3em",
        color: "#716add",
    });
    pagina.classList.remove("hide");
    pestaniaCarrito.classList.add("hide");
    alCarrito = [];
    localStorage.clear();
}

function cerrarSesion() {

    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-light",
            cancelButton: "btn btn-success"
        },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Estas seguro que deseas cerrar sesión",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Si, cerrar sesión!",
        cancelButtonText: "No, seguir comprando!",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            swalWithBootstrapButtons.fire({
                title: "Nos vemos pronto!",
                icon: "success"
            });
            pagina.classList.add("hide");
            header.classList.add("hide");
            pestaniaCarrito.classList.add("hide");
            login.classList.remove("hide");
            alCarrito = [];
        }
    });
}
