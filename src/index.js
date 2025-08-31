let turn = ranTurn();
document.querySelector('.turn > img').src=`../public/png/${turn}.png`
let gameState = [2, 2, 2, 2, 2, 2, 2, 2, 2]
function ranTurn() {

    return Math.random() > .5 ? 1 : 0
}
console.log('hwllo')

function reset(a=0) {
    gameState = [2, 2, 2, 2, 2, 2, 2, 2, 2]
    Array.from(document.querySelectorAll('.xo')).forEach(e => {
        e.classList.add('opacity-0')
    })
    if(a==1){

        document.querySelector('.main1').classList.toggle('hidden')
        document.querySelector('.main1').classList.toggle('flex')
        document.querySelector('.main2').classList.toggle('hidden')
        document.querySelector('.main2').classList.toggle('flex')
        turn=turn==0?1:0
        let i=turn==1?"X":"O"
        document.querySelector('.main2 > span').innerHTML=`the ${i} has won`
        document.querySelector('.main2 > img').src=`../public/png/${turn}.png`
    }
    
    turn = ranTurn()
    document.querySelector('.turn > img').src=`../public/png/${turn}.png`
}
function win() {

    if (gameState[0] == gameState[1] && gameState[1] == gameState[2] && gameState[1] != 2) {
        reset(1)
    }
    else if (gameState[3] == gameState[4] && gameState[4] == gameState[5] && gameState[4] != 2) {
        reset(1)

    }
    else if (gameState[6] == gameState[7] && gameState[7] == gameState[8] && gameState[8] != 2) {
        reset(1)

    }
    else if (gameState[0] == gameState[3] && gameState[3] == gameState[6] && gameState[0] != 2) {
        reset(1)

    }
    else if (gameState[1] == gameState[4] && gameState[4] == gameState[7] && gameState[7] != 2) {
        reset(1)

    }
    else if (gameState[2] == gameState[5] && gameState[5] == gameState[8] && gameState[2] != 2) {
        reset(1)

    }
    else if (gameState[0] == gameState[4] && gameState[4] == gameState[8] && gameState[0] != 2) {
        reset(1)

    }
    else if (gameState[2] == gameState[4] && gameState[4] == gameState[6] && gameState[2] != 2) {
        reset(1)

    }


}






Array.from(document.querySelectorAll('.xo')).forEach(e => {
    e.addEventListener('click', n => {
        if (gameState[n.target.id] == 2) {
            n.target.src = `../public/png/${turn}.png`
            console.log
            n.target.classList.toggle('opacity-0')
            gameState[n.target.id] = turn
            turn = turn == 0 ? 1 : 0
            document.querySelector('.turn > img').src=`../public/png/${turn}.png`
        }
    })

})

document.querySelector(".replay").addEventListener('click',()=>{
    document.querySelector('.main1').classList.toggle('hidden')
    document.querySelector('.main1').classList.toggle('flex')
    document.querySelector('.main2').classList.toggle('hidden')
    document.querySelector('.main2').classList.toggle('flex')
})
document.querySelector(".restart").addEventListener("click",()=>{
    reset()
})

setInterval(() => {
    win()
}, 100);