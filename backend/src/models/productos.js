import mongoose from 'mongoose';

const productoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: String,
  price: Number,
  stock: Number,
  category: String,
  specs: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  description: String
}, {
  timestamps: true
});

export default mongoose.model('Producto', productoSchema, 'Productos');
