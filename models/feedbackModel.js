

class feedback {
    constructor (name, username, password, id, feedbackType, feedback, fileUpload) {
        this.id = id
        this.name = name
        this.username = username
        this.password = password
        this.feedbackType = feedbackType
        this.feedback = feedback
        this.fileUpload = '/uploads/a/' +  fileUpload
        this.timestamp = new Date().toISOString()
        
        // generate a random status
        this.statusGenerator()
    }

    statusGenerator(status) {
        let possibleStatus = ["today", "pending", "reviewed", "resolved"]

        this.status = possibleStatus[Math.floor(Math.random() * possibleStatus.length)]
        if (status) this.status = status
    }
}

export default feedback