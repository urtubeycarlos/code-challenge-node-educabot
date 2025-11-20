import { Book } from '../../models/book';
import { BooksProvider } from '../../providers/books';

const baseHandler = (provider: BooksProvider) => {
    const get = async (author?: string): Promise<Book[]> => {
        const books: Book[] = await provider.getBooks();
        if (author) {
            return books.filter(book => book.author === author);
        }

        return books;
    }

    return {
        get,
    }
}

export default baseHandler;