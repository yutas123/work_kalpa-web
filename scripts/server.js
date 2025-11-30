import express from 'express'
import path from 'path'

const app = express()
const currentPath = process.cwd()
const rootDirectory = path.join(currentPath, 'dist')
console.log('rootDirectory', rootDirectory)
const port = process.env.PREVIEW_PORT || 3000

app.use(express.static(rootDirectory))

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}/`)
})
