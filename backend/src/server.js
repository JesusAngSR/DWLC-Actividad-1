import app from './app.js';
import { connectDB } from './configs/mongoDB.js';
import dotenv from 'dotenv';

dotenv.config();

connectDB();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
    console.log('Servidor detenido..');
    server.close(() => {
        console.log('Conexiones cerradas correctamente...');
        process.exit(0);
    });
});

process.on('SIGTERM', () => {
    console.log('Servidor detenido por el sistema..');
    server.close(() => {
        console.log('Conexiones cerradas correctamente...');
        process.exit(0);
    });
});
