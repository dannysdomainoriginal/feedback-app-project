import { dom, handleEditButtons } from "./utils.js"

export const showScreen = async (filter: string, param?: string) => {
    try {

        let request = '/api/feedback?feedbackType=' + filter
        if (filter == "all") request = '/api/feedback'

        if (param == 'status') request = '/api/feedback?status=' + filter

        const res = await fetch(request)
        const feed: feedback[] = await res.json()

        const mainContent = dom('.main-content') as HTMLDivElement
        mainContent.innerHTML = ''

        // my templating engine
        mainContent.innerHTML = `

            <h2 class="mb-4">
                ${filter === "all" 
                ? "All Feedbacks" 
                : filter.charAt(0).toUpperCase() + filter.slice(1) + " Feedback"}
            </h2>

            ${feed.map(entry => (

                `<div class="card mb-5" data-id="${entry.id}">
                    <img src="${entry.fileUpload}" alt="Feedback image" class="card-img-top" />
                    <div class="card-body">
                        <h5 class="card-title name">${entry.name}</h5>
                        <h6 class="card-subtitle mb-2 text-muted username">${'@' + entry.username}</h6>
                        <p class="card-text feedback">${entry.feedback}</p>

                        <button
                        class="btn btn-sm btn-outline-primary me-2 edit-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#editModal">
                        <i class="bi bi-pencil"></i> Edit
                        </button>

                        <button class="btn btn-sm btn-outline-danger delete-btn" data-bs-toggle="modal" data-bs-target="#successModal">
                        <i class="bi bi-trash"></i> Delete
                        </button>
                    </div>
                </div>`

            )).join("")}
        
        `
        handleCardDelete()
        handleEditButtons()

    } catch (err) {
        alert(err)
    }
}

export const activateFilters = () => {
    const filterByTypes = dom('#dashboardView .filter-by-type') as NodeListOf<HTMLLIElement>

    [...filterByTypes].forEach(filter => {

        let link = filter.querySelector('a') as HTMLAnchorElement

        link.onclick = (e) => {
            e.preventDefault()
            e.stopPropagation()

            let type = filter.getAttribute("data-filter") as string
            showScreen(type, "type")
        }
    })

    const filterByStatus = dom('#dashboardView .filter-by-status') as NodeListOf<HTMLElement>
    
    [...filterByStatus].forEach(filter => {

        let link = filter.querySelector('a') as HTMLAnchorElement

        link.onclick = (e) => {
            e.preventDefault()
            e.stopPropagation()

            let status = filter.getAttribute("data-filter") as string
            showScreen(status, "status")
        }
    })
}

function handleCardDelete () {
    const cardList = dom('.main-content .card') as NodeListOf<HTMLDivElement>

    [...cardList].forEach(card => {
        
        const deleteBtn = card.querySelector('.delete-btn') as HTMLButtonElement
        const id = card.getAttribute("data-id")

        deleteBtn.onclick = () => {
            deleteBtn.disabled = true;

            fetch('/api/feedback/' + id, {
                method: "DELETE"
            })
                .then(res => {
                    if (!res.ok) throw new Error('Action failed')
                    return res.json()
                })
                .then(data => {
                    console.log(data.message)
                    card.remove()
                })
                .catch(err => {
                    console.log(err.message)
                    deleteBtn.disabled = false;
                })

            
        }
    });
}

export const handleCardUpdate = () => {
    let editForm = dom('#editForm') as HTMLFormElement

    editForm.addEventListener('submit', () => {

        let inputs = editForm.querySelectorAll('.modal-body input, .modal-body textarea') as NodeListOf<HTMLInputElement>
        let [name, username, feedback] = [...inputs].map(input => input.value)
        let id = editForm.getAttribute('target-id')

        fetch('/api/feedback/' + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, username, feedback })
        })
            .then (res => {
                if(!res.ok) throw new Error('Action failed')
                return res.json()
            })
            .then (data => {
                console.log(data.message)
            })
            .catch (err => {
                alert(err.message)
            })
    })
}