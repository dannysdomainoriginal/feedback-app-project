import { __dirname } from "../app.js";
import express from 'express'
import path from 'path'
import { deleteFeedback, getAllFeedback, getFeedbackById, postAFeedback, updateFeedback } from "../controllers/feedbackController.js";

const router = express.Router()

router.get(/^\/(index(.html)?)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'))
})

// serve dashboard
router.get(/^\/dashboard(.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'dashboard.html'))
})


// apis
router
    .get('/api/feedback', getAllFeedback)
    .post('/api/feedback', postAFeedback)
    .get('/api/feedback/:id', getFeedbackById)
    .put('/api/feedback/:id', updateFeedback)
    .delete('/api/feedback/:id', deleteFeedback)

export default router