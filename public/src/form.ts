import { dom } from "./utils.js";


const feedbackForm = dom('#feedbackForm') as HTMLFormElement
feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault()
    e.stopPropagation()

    const formData = new FormData(feedbackForm)

    for(const value of formData) {
        console.log(value[0])
    }

    fetch('/api/feedback', {
        method: "POST",
        body: formData
    })
        .then(res => {
            if(!res.ok) throw new Error(`Feedback couldn't send`)
            return res.json()
        })
        .then(data => {
            // activate success message and wipe form values clean

            // alternative method
            console.log(data.message)
            alert('Your form was successfully submitted')
            location.href = "/"
        })
        .catch(err => {
            alert(err.message)
        })
})

// alert('connected')