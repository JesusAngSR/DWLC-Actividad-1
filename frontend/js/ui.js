export const mostrarProductos = (productos) => {
    const contenedor = document.getElementById('productos');
    contenedor.innerHTML = '';

    productos.forEach(p => {
        contenedor.innerHTML += `
      <div>
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="eliminar('${p._id}')">Eliminar</button>
      </div>
    `;
    });
};
