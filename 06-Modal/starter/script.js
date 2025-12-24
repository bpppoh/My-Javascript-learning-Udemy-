'use strict';

const modal = document.querySelector('.modal')
const closeModalButton = document.querySelector('.close-modal')
const overlay = document.querySelector('.overlay')

const closeModal = () => {
    modal.classList.add('hidden')
    overlay.classList.add('hidden')
}
const showModal = () => {
    modal.classList.remove('hidden')
    overlay.classList.remove('hidden')
}

const modelList = document.querySelectorAll('.show-modal')
for(let i = 0 ; i < modelList.length ; i++) {
    modelList[i].addEventListener('click',showModal)
}

closeModalButton.addEventListener('click',closeModal())
overlay.addEventListener('click',closeModal)

document.addEventListener('keydown',(e) => {
    if (e.key === 'Escape') {
        console.log("Escape key got pressed !")
        closeModal()
    }
})