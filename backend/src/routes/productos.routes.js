import { Router } from 'express';
import {
    crearProducto,
    obtenerProductos,
    obtenerProducto,
    actualizarProducto,
    eliminarProducto
} from '../controllers/productos.controller.js';

const router = Router();

router.post('/producto', crearProducto);
router.get('/productos', obtenerProductos);
router.get('/producto/:id', obtenerProducto);
router.put('/producto/:id', actualizarProducto);
router.delete('/producto/:id', eliminarProducto);

export default router;
