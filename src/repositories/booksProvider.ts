import axios from 'axios'
import { Book } from '../models/book.ts'
import { BooksProvider } from '../providers/books.ts'

const booksProvider = (): BooksProvider => {
  const getBooks = async (): Promise<Book[]> => {
    const { API_URL, API_VERSION } = process.env;
    const booksUrl: string = `${API_URL}/v${API_VERSION}/books`;

    const response = await axios.get(booksUrl);

    if (!response.data || !Array.isArray(response.data)) {
      return [];
    }

    const data = response.data.map((item: any) => ({
      id: item.id,
      name: item.name,
      author: item.author,
      unitsSold: item.units_sold,
      price: item.price
    }));

    return data as Book[]
  }

  return {
    getBooks
  }
}

export default booksProvider
