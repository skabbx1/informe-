import { Router } from 'express';
import { getScrapedData } from '../controllers/scraperController.js';

const router = Router();


router.get('/scrape', getScrapedData);

export default router;