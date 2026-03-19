import { obtenerProductos, crearProducto, eliminarProducto } from '../api/api.js';
import { mostrarProductos } from './ui.js';

const specsContainer = document.getElementById('specs-container');
const addSpecBtn = document.getElementById('add-spec');
const form = document.getElementById('form');

async function cargar() {
    const productos = await obtenerProductos();
    mostrarProductos(productos);
}

cargar();

addSpecBtn.addEventListener('click', () => {
    const div = document.createElement('div');

    div.innerHTML = `
        <input type="text" placeholder="Clave" class="spec-key">
        <input type="text" placeholder="Valor" class="spec-value">
        <button type="button" class="remove-spec">X</button>
    `;

    specsContainer.appendChild(div);
});

specsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-spec')) {
        e.target.parentElement.remove();
    }
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const specKeys = document.querySelectorAll('.spec-key');
    const specValues = document.querySelectorAll('.spec-value');

    const specs = {};

    specKeys.forEach((keyInput, index) => {
        const key = keyInput.value.trim();
        const value = specValues[index].value.trim();

        if (key && value) {
            specs[key] = value;
        }
    });

    const producto = {
        name: document.getElementById('name').value,
        brand: document.getElementById('brand').value,
        price: Number(document.getElementById('price').value),
        stock: Number(document.getElementById('stock').value),
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,
        ...(Object.keys(specs).length > 0 && { specs })
    };

    await crearProducto(producto);

    form.reset();
    specsContainer.innerHTML = '';

    cargar();
});

window.eliminar = async (id) => {
    await eliminarProducto(id);
    cargar();
};
