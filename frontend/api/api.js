const API_URL = 'http://localhost:3000/api';

// GET
export const obtenerProductos = async () => {
    const res = await fetch(`${API_URL}/productos`);
    return await res.json();
};

// POST
export const crearProducto = async (producto) => {
    await fetch(`${API_URL}/producto`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
    });
};

// DELETE
export const eliminarProducto = async (id) => {
    await fetch(`${API_URL}/producto/${id}`, {
        method: 'DELETE'
    });
};
