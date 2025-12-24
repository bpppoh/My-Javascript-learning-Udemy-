'use strict' ;

const againButton = document.querySelector('.again')
const numberLabel = document.querySelector('.number')
const guessInputBox = document.querySelector('.guess')
const checkButton = document.querySelector('.check')
const messageLabel = document.querySelector('.message')
const scoreLabel = document.querySelector('.score')
const highScoreLabel = document.querySelector('.highscore')
const body = document.querySelector('body')

let playAllow = true
let number
let highScore = 0
let score = 20

const randomNumber = () => {
    number = Math.trunc(Math.random() * 20) + 1
    console.log("Number got random !!")
    console.log(`number is ${number}`)
}
const updateHighScore = (score) => {
    if (score > highScore) {
        console.log("High score has been updated !")
        console.log(`New high score is ${highScore}`)
        highScore = score
        highScoreLabel.textContent = highScore
    }
}
const updateScore = () => {
    scoreLabel.textContent = score
}
const changeBackgroundColor = (color) => {
    body.style.backgroundColor = color
}
const changeNumberLabel = (msg) => {
    numberLabel.textContent = msg
}


randomNumber()
checkButton.addEventListener('click',() => {
    if(playAllow) {
        let guessValue = Number(guessInputBox.value)
        let message
        if (guessValue == '') {
            message = "🚫 Invalid number input"
        } else {
            if (guessValue === number) {
                updateHighScore(score)
                message = "🎉 Correct Number!"
                changeBackgroundColor('#60b347')
                changeNumberLabel(number)
                playAllow = false
            } else if (guessValue > number) {
                message = "📈 Too high !"
                score--
            } else {
                message = "📈 Too low !"
                score--
            }
        }
        if (score <= 0) {
            playAllow = false
            message = '😭 You lose !'
            changeBackgroundColor('#921818')
            changeNumberLabel(number)
        }
        guessInputBox.value = ''
        console.log(message)
        updateScore()
        messageLabel.textContent = message
    } else {
        messageLabel.textContent = "Please Click again button or press R"
    }
})
document.addEventListener('keydown',(e) => {
    if (e.key === 'Enter') {
        console.log("Enter got pressed")
        checkButton.click()
    } else if (e.key === 'r') {
        console.log("r got pressed")
        againButton.click()
    }
})

againButton.addEventListener('click',() => {
    randomNumber()
    changeBackgroundColor('#222')
    messageLabel.textContent = 'Start guessing...'
    score = 20
    updateScore()
    guessInputBox.value = ''
    changeNumberLabel('?')
    playAllow = true
})