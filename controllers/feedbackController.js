import feedbackData from '../models/feedbackData.json' with {type : 'json'}
import fs from 'fs/promises'
import path from 'path'
import { __dirname } from '../app.js'

const feedbackDB = {
    data: feedbackData,
    async setDB(newData) {
        this.data = newData
        await fs.writeFile(path.join(__dirname, 'models', 'feedbackData.json'), JSON.stringify(this.data, null, 4))
    }
}

export const getAllFeedback = (req, res) => {
    const { feedbackType, status } = req.query

    if (feedbackType) {
        const filteredData = feedbackDB.data.filter(item => item.feedbackType == feedbackType)
        return res.json(filteredData)
    }

    if (status) {
        const filteredData = feedbackDB.data.filter(item => item.status == status)
        return res.json(filteredData)
    }

    return res.json(feedbackDB.data)
} 

export const getFeedbackById = (req, res) => {
    const id = req.params.id

    const filtered = feedbackDB.data.find(item => item.id == id)
    if (!filtered) return res.status(404).json({message: "Feedback was not found"})

    console.log(filtered)
    return res.json(filtered)
}

export const updateFeedback = (req, res) => {
    const id = req.params.id

    const updatedArray = [...feedbackDB.data]
    const target  = updatedArray.find(item => item.id === id)

    if (!target) return res.status(404).json({message: "Feedback was not found"})
    if (!req.body) return res.status(404).json({message: "Request body is empty"})
    
    const { name, username, feedback } = req.body
    if (name) target.name = name
    if (username) target.username = username
    if (feedback) target.feedback = feedback

    const index = updatedArray.findIndex(item => item.id == id)
    updatedArray[index] = target

    feedbackDB.setDB(updatedArray)

    console.log(target)

    res.status(200).json(target)
}

export const deleteFeedback = (req, res) => {
    const id = req.params.id

    const target  = feedbackDB.data.find(item => item.id === id)
    if (!target) return res.status(404).json({message: "Feedback was not found"})

    const updatedArray = feedbackDB.data.filter(item => item != target)
    feedbackDB.setDB(updatedArray)

    console.log(target)
    res.status(200).json({message : "Feedback was successfully deleted"})
}


import feedbackClass from '../models/feedbackModel.js'
import { v4 as uuid } from 'uuid'

export const postAFeedback = async (req, res) => {
    
    try {

        const {name, username, password, feedbackType, feedback} = req.body

        const { photo } = req.files

        // Empty field error
        if (
            [name, username, password, feedback, feedbackType, photo].some(item => item == undefined)
        ) return res.status(400).json({message: "All form fields are required"})

        // File type error
        if (!photo.mimetype.startsWith('image/')) {
            return res.status(400).json({ message: 'Only image files are allowed' })
        }

        // File size error
        if (photo.size > 5 * 1024 * 1024) {
            return res.status(400).json({ message: 'File is too large (max 5MB)' })
        }

        const id = uuid()
        const filename = id + '-' + username + path.extname(photo.name)

        // handle the uploaded file
        const filePath = path.join(__dirname, 'models', 'uploads', filename)
        await photo.mv(filePath) // move photo

        const newFeed = new feedbackClass(name, username, password, id, feedbackType, feedback, filename)

        let updatedArray = [...feedbackDB.data, newFeed]
        feedbackDB.setDB(updatedArray)

        return res.status(200).json({message: "Your feedback was successfully added"})

    } catch (err) {
        console.log(err)
    }
}