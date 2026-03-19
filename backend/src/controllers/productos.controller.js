import Producto from '../models/productos.js';
import mongoose from 'mongoose';

export const crearProducto = async (req, res) => {
    const producto = new Producto(req.body);
    await producto.save();
    res.json(producto);
};

export const obtenerProductos = async (req, res) => {
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Colecciones:', collections.map(c => c.name));
    const productos = await Producto.find();
    console.log('Productos encontrados:', productos.length);
    res.json(productos);
};

export const obtenerProducto = async (req, res) => {
    const producto = await Producto.findById(req.params.id);
    res.json(producto);
};

export const actualizarProducto = async (req, res) => {
    const producto = await Producto.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(producto);
};

export const eliminarProducto = async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Producto eliminado...' });
};
