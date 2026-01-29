changeBoxColor()

function changeBoxColor() {
    let box = document.querySelector('.firstBox')
    let secondBox = document.querySelector('.secondBox')
    let thirdBox = document.querySelector('.thirdBox')
    let fourthBox = document.querySelector('.fourthBox')
    let fifthBox = document.querySelector('.fifthBox')

    box.classList.add('newFirstBox')
    secondBox.classList.add('newSecondBox')
    thirdBox.classList.add('.newThirdBox')
    fourthBox.classList.add('.newfourthBox')
    fifthBox.classList.add('.newfifthBox')

    box.addEventListener('click', () => {
        box.classList.toggle('newFirstBox')
    })
    secondBox.addEventListener('click', () => {
        secondBox.classList.toggle('newSecondBox')
    })
    thirdBox.addEventListener('click', () => {
        thirdBox.classList.toggle('newThirdBox')
    })
    fourthBox.addEventListener('mouseover', () => {
        fourthBox.classList.toggle('newfourthBox')
    })
    fifthBox.addEventListener('mouseover', () => {
        fifthBox.classList.toggle('newfifthBox')
    })
}