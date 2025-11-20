import { Router } from 'express'
import baseHandler from '../../handlers/books/base'
import { Book } from '../../models/book';
import { StatusCodes } from 'http-status-codes';
import { BooksProvider } from '../../providers/books';
import booksProvider from '../../repositories/booksProvider';

const booksRouter = Router()
const provider: BooksProvider = booksProvider();
const baseBooksHandler = baseHandler(provider);

booksRouter.get('/', async (req, res) => {
    try {
        const { author }: { author?: string } = req.query;
        const books: Book[] = await baseBooksHandler.get(author as string);
        res.json(books)
    } catch (err) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: 'Failed to fetch books' });
    }
})

export { booksRouter }

