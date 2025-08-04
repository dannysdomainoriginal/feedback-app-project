import express from 'express'
import path from 'path'

const app = express()
const PORT = process.env.PORT || 3000

// Recreate __dirname for ES6
import url from 'url'
const __filename = url.fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

// 👇 This line is crucial to parse JSON request bodies
app.use(express.json())

// This line is for my express-fileupload library to handle images in the form
import fileUpload from 'express-fileupload'
app.use(fileUpload())

// parse form encoded data
app.use(express.urlencoded({ extended: false }))

// Serve static files like CSS/JS/images
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads/a', express.static(path.join(__dirname, 'models', 'uploads')));

// serve index page
import root from './routes/feedbackRoutes.js'
app.use('/', root)

app.listen(PORT, () => {
    console.log('Server running on ' + PORT)
})