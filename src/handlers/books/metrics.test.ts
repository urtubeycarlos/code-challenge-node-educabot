import { describe, it, expect, vi } from 'vitest'
import metricsHandler from './metrics'
import { Book } from '../../models/book'

describe('metricsHandler', () => {
  const mockBooks: Book[] = [
    { id: 1, name: 'Book 1', author: 'Author 1', unitsSold: 100, price: 20 },
    { id: 2, name: 'Book 2', author: 'Author 2', unitsSold: 200, price: 15 },
    { id: 3, name: 'Book 3', author: 'Author 1', unitsSold: 300, price: 25 }
  ]

  const mockProviderInstance = {
    getBooks: vi.fn()
  }

  beforeEach(() => {
    mockProviderInstance.getBooks.mockReset();
    mockProviderInstance.getBooks.mockResolvedValue(mockBooks);
  })

  describe('getMeanUnitsSold', () => {
    it('returns the mean units sold when no author is provided', async () => {
      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getMeanUnitsSold()

      expect(mockProviderInstance.getBooks).toHaveBeenCalled()
      // (100 + 200 + 300) / 3 = 200
      expect(result).toBe(200)
    })

    it('returns the mean units sold for a given author', async () => {
      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getMeanUnitsSold('Author 1')

      // (100 + 300) / 2 = 200
      expect(result).toBe(200)
    })

    it('returns 0 when author has no matching books', async () => {
      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getMeanUnitsSold('NonExistent')

      expect(result).toBe(0)
    })

    it('returns 0 when provider returns an empty list', async () => {
      mockProviderInstance.getBooks.mockResolvedValue([])

      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getMeanUnitsSold()

      expect(result).toBe(0)
    })

    it('rounds values that are almost integers (e.g. 249.00003 → 249)', async () => {
      mockProviderInstance.getBooks.mockResolvedValue([
        { id: 1, name: 'X', author: 'A', unitsSold: 249.00003, price: 10 }
      ])

      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getMeanUnitsSold()

      expect(result).toBe(249)
    })

    it('rounds down when decimal < 0.5', async () => {
      mockProviderInstance.getBooks.mockResolvedValue([
        { id: 1, name: 'X', author: 'A', unitsSold: 10, price: 1 },
        { id: 2, name: 'Y', author: 'A', unitsSold: 11, price: 1 }
      ])
      // average = 10.5 → ceil (>= .5) → 11

      const handler = metricsHandler(mockProviderInstance)
      const result = await handler.getMeanUnitsSold()

      expect(result).toBe(11)
    })

    it('rounds down when decimal < 0.5', async () => {
      mockProviderInstance.getBooks.mockResolvedValue([
        { id: 1, name: 'X', author: 'A', unitsSold: 10, price: 1 },
        { id: 2, name: 'Y', author: 'A', unitsSold: 9, price: 1 }
      ])
      // average = 9.5 → ceil → 10
      const handler = metricsHandler(mockProviderInstance)
      const result = await handler.getMeanUnitsSold()

      expect(result).toBe(10)
    })
  })

  describe('getCheapestBook', () => {
    it('returns the book with the lowest price', async () => {
      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getCheapestBook()

      expect(mockProviderInstance.getBooks).toHaveBeenCalled()
      expect(result).toEqual(mockBooks[1]) // price: 15
    })

    it('returns null when provider returns empty list', async () => {
      mockProviderInstance.getBooks.mockResolvedValue([])

      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getCheapestBook()

      expect(result).toBeNull()
    })

    it('handles ties by returning the first cheapest occurrence', async () => {
      mockProviderInstance.getBooks.mockResolvedValue([
        { id: 1, name: 'A', author: 'X', unitsSold: 10, price: 10 },
        { id: 2, name: 'B', author: 'X', unitsSold: 20, price: 10 }
      ])

      const handler = metricsHandler(mockProviderInstance)

      const result = await handler.getCheapestBook()

      expect(result).toEqual({
        id: 1, name: 'A', author: 'X', unitsSold: 10, price: 10
      })
    })
  })
})