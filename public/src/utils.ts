export const dom = (query: string) => {
    let domObject = document.querySelectorAll(query) 
    if (domObject.length == 1) return domObject[0]

    return domObject
}

export const handleEditButtons = () => {
    const editButtons = dom('.edit-btn') as NodeListOf<HTMLButtonElement>

    var currentCard;
    let editForm = dom('#editForm') as HTMLFormElement

    editButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            let target = e.target as any
            currentCard = target.closest('.card')

            let [name, username, feedback] = editForm.querySelectorAll('.modal-body input, .modal-body textarea') as NodeListOf<HTMLInputElement>

            name.value = currentCard.querySelector('.name').textContent;
            username.value = currentCard.querySelector('.username').textContent.slice(1);
            feedback.value = currentCard.querySelector('.feedback').textContent;

            editForm.setAttribute('target-id', currentCard.getAttribute('data-id'))
            console.log(name, username, feedback, editForm.getAttribute('target-id'))
        })
    });
    
}

