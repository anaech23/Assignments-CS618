import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const envResult = dotenv.config({ path: path.resolve(__dirname, '../.env') })

if (envResult.error) {
  console.error('Failed to load .env:', envResult.error)
}

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing after loading .env')
}

import { initDatabase } from './db/init.js'
import { app } from './app.js'

try {
  await initDatabase()
  const PORT = process.env.PORT || 3001
  app.listen(PORT)
  console.info(`express server running on http://localhost:${PORT}`)
} catch (err) {
  console.error('error connecting to database:', err)
}
