import * as cheerio from 'cheerio';
import fs from 'fs/promises';
import path from 'path';

export const scrapeLocalHtml = async () => {
    try {

        const filePath = path.join(process.cwd(), 'data', 'pagina_local.html');
        const htmlContent = await fs.readFile(filePath, 'utf-8');


        if (!htmlContent || htmlContent.trim() === "") {
            throw new Error('El archivo HTML está vacío.');
        }

        const $ = cheerio.load(htmlContent);
        const productos = [];


        $('.producto-tarjeta').each((index, elemento) => {
            const titulo = $(elemento).find('.producto-titulo').text().trim();
            const precio = $(elemento).find('.producto-precio').text().trim();
            const stock = $(elemento).find('.producto-stock').text().trim();
            productos.push({ titulo, precio, stock });
        });

        return productos;
    } catch (error) {
        throw error;
    }
};