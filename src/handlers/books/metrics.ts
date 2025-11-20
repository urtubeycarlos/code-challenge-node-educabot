import { Book } from '../../models/book.ts'
import { BooksProvider } from '../../providers/books.ts';

const metricsHandler = (provider: BooksProvider) => {
  const getMeanUnitsSold = async (author?: string): Promise<number> => {
    let books: Book[] = await provider.getBooks();
    if (books.length === 0) return 0;

    if (author) {
      books = books.filter(book => book.author === author);
      if (books.length === 0) return 0;
    }

    const totalUnitsSold: number = books.reduce((sum, book) => sum + book.unitsSold, 0)
    const average = totalUnitsSold / books.length;

    // Si es prácticamente entero (ej: 249.00003), lo volvemos entero
    if (Math.abs(average - Math.round(average)) < 0.001) {
      return Math.round(average);
    }

    // Si no, lo redondeamos hacia abajo si es menor a .5, o hacia arriba si es mayor o igual a .5
    const decimal = average - Math.floor(average);
    return decimal < 0.5 ? Math.floor(average) : Math.ceil(average);
  }

  const getCheapestBook = async (): Promise<Book | null> => {
    const books: Book[] = await provider.getBooks();
    if (books.length === 0) return null

    return books.reduce((cheapest, book) => {
      return book.price < cheapest.price ? book : cheapest
    }, books[0])
  }

  return {
    getMeanUnitsSold,
    getCheapestBook
  }
}

export default metricsHandler
