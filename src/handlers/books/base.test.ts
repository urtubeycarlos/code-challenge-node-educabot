import { describe, it, expect, vi } from 'vitest'
import baseHandler from './base'
import { Book } from '../../models/book'


describe('baseHandler', () => {
    const mockBooks: Book[] = [
        { id: 1, name: 'Book 1', author: 'A', unitsSold: 10, price: 10 },
        { id: 2, name: 'Book 2', author: 'B', unitsSold: 20, price: 20 },
        { id: 3, name: 'Book 3', author: 'A', unitsSold: 30, price: 30 }
    ]

    const mockProviderInstance = {
        getBooks: vi.fn()
    }

    beforeEach(() => {
        mockProviderInstance.getBooks.mockReset();
        mockProviderInstance.getBooks.mockResolvedValue(mockBooks);
    })

    describe('get', () => {
        it('should return all books when no author is provided', async () => {
            const handler = baseHandler(mockProviderInstance)

            const result = await handler.get()

            expect(mockProviderInstance.getBooks).toHaveBeenCalled()
            expect(result).toEqual(mockBooks)
        })

        it('should return only books matching the provided author', async () => {
            const handler = baseHandler(mockProviderInstance)

            const result = await handler.get('A')

            expect(mockProviderInstance.getBooks).toHaveBeenCalled()
            expect(result).toEqual([
                mockBooks[0],
                mockBooks[2]
            ])
        })

        it('should return an empty list if author has no matches', async () => {
            const handler = baseHandler(mockProviderInstance)

            const result = await handler.get('C')

            expect(mockProviderInstance.getBooks).toHaveBeenCalled()
            expect(result).toEqual([])
        })

        it('should return empty when provider returns empty list', async () => {
            mockProviderInstance.getBooks.mockResolvedValue([])

            const handler = baseHandler(mockProviderInstance)
            const result = await handler.get()

            expect(mockProviderInstance.getBooks).toHaveBeenCalled()
            expect(result).toEqual([])
        })
    })
})
