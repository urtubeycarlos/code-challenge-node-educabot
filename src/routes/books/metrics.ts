import { Router } from 'express'
import { Book } from '../../models/book';
import { StatusCodes } from 'http-status-codes';
import metricsHandler from '../../handlers/books/metrics';
import { BooksProvider } from '../../providers/books';
import booksProvider from '../../repositories/booksProvider';

const metricsRouter = Router()
const provider: BooksProvider = booksProvider();
const bookMetricsHandler = metricsHandler(provider);

metricsRouter.get('/cheapest', async (req, res) => {
    try {
        const book: Book | null = await bookMetricsHandler.getCheapestBook();
        if (!book) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: 'No books available' });
        }

        return res.json(book);
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: 'Failed to fetch cheapest book' });
    }
})

metricsRouter.get('/mean-units-sold', async (req, res) => {
    try {
        const { author }: { author?: string } = req.query;
        const meanUnitsSold: number = await bookMetricsHandler.getMeanUnitsSold(author as string);
        if (!meanUnitsSold) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: 'No books available' });
        }

        return res.json({ mean_units_sold: meanUnitsSold });
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: 'Failed to fetch mean units sold' });
    }
})

export { metricsRouter }