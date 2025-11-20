import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()

import { booksRouter } from './routes/books/base'
import { metricsRouter } from './routes/books/metrics'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.use('/api/books', booksRouter)
app.use('/api/books/metrics', metricsRouter)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export { app }
