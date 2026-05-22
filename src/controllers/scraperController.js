import { scrapeLocalHtml } from '../services/scraperService.js';

export const getScrapedData = async (req, res) => {
    try {
        const data = await scrapeLocalHtml();

        return res.status(200).json({
            success: true,
            count: data.length,
            data: data
        });
    } catch (error) {

        if (error.code === 'ENOENT') {
            return res.status(404).json({
                success: false,
                message: 'Error en el servidor: El archivo HTML local no fue encontrado.'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Ocurrió un error interno en el servidor.',
            error: error.message
        });
    }
};