import express from 'express';
import scraperRoutes from './routes/scraperRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Conectamos las rutas usando el prefijo /api exigido por la rúbrica
app.use('/api', scraperRoutes);

app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(` Servidor corriendo con éxito`);
    console.log(` Endpoint activo en: http://localhost:${PORT}/api/scrape`);
    console.log(`=================================================`);
});