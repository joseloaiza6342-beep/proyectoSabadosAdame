/* selecciona el elemento con id carrito y evento 
cuanado se hace click en el carrito*/
const carrito = document.querySelector("#carrito");
console.log(carrito);

carrito.addEventListener("click",(e)=>{
    alert("Presionaste click en el carrito")
    console.log("carrito")
});
/*muestra todos los productos de la tabla, agrega productos en el carrito 
y cuenta el numero de productos */
document.addEventListener("DOMContentLoaded", () => {
  const listaCarrito = document.querySelector("#lista_carrito tbody");
  const botones = document.querySelectorAll(".agregar-carrito");
  const contador = document.querySelector(".carrito-count span");
  /*array que guarda los productos agregados como objetos 
  y cada boton se ejcuta al hacer click */
  let carrito = [];
  botones.forEach(boton => {
    boton.addEventListener("click", agregarProducto);
  });
  /* funcion para agregar producto y default evita comportamientos automaticos*/
  function agregarProducto(e) {
    e.preventDefault();
    /*toma datos del html data y crea un objeto producto*/
    const boton = e.target;
    const producto = {
      nombre: boton.dataset.nombre,
      precio: parseFloat(boton.dataset.precio),
      imagen: boton.dataset.imagen,
      cantidad: 1
    };
    /*verifica si ya esta en el carrito aumenta cantidad, 
    si no lo agrega al array y actualiza el carrito*/
    const existe = carrito.find(item => item.nombre === producto.nombre);
    if (existe) {
      existe.cantidad++;
    } else {
      carrito.push(producto);
    }
    actualizarCarrito();
  }
  /*limpia los datos de la tabla y guarda el total de productos*/
  function actualizarCarrito() {
    listaCarrito.innerHTML = "";
    let totalGeneral = 0;
    /*recorre todos los productos*/
    carrito.forEach(producto => {
      /*calcula el total del producto y totaliza la suma*/
      const fila = document.createElement("tr");
      const totalProducto = producto.precio * producto.cantidad;
      totalGeneral += totalProducto;
      /*crea fila de la tabla con datos*/
      fila.innerHTML = `
        <td><img src="${producto.imagen}" width="50"></td>
        <td>${producto.nombre}</td>
        <td>$${producto.precio}</td>
        <td>${producto.cantidad}</td>
        <td>$${totalProducto}</td>
      `;
      /*agrega en el html*/
      listaCarrito.appendChild(fila);
    });
    // cuenta los productos//
     contador.textContent = carrito.reduce((total, item) => total + item.cantidad, 0);
    /* totalliza los productos */
    if (totalElemento) {
      totalElemento.textContent = `$${totalGeneral}`;
    }
  }
});