
let total = 0;
let you;
let mode = 'single';
let turn = ranTurn();
let nam = "nooob"
let roomId;
let winFunBreak = false
document.querySelector('.turn > img').src = `/png/${turn}.png`
let gameState = [2, 2, 2, 2, 2, 2, 2, 2, 2]

function ranTurn() {

    return Math.random() > .5 ? 1 : 0
}


async function screenUpdater() {
    let res = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`)
    res = await res.json()
    gameState = res.gameState
    document.querySelector('.turn > img').src = `/png/${res.turn}.png`
    if (you == 1) {
        
        document.querySelector('.playername').innerHTML = nam
        document.querySelector('.opponentname').innerHTML = res.opponent
        document.querySelector('.wins').innerHTML = res.wins
        document.querySelector('.looses').innerHTML = res.total - res.wins
    }
    else {
        document.querySelector('.playername').innerHTML = nam
        document.querySelector('.opponentname').innerHTML = res.host
        document.querySelector('.wins').innerHTML = res.total - res.wins
        document.querySelector('.looses').innerHTML = res.wins

    }
    res.gameState.forEach((e, key) => {
        if (e != 2 && winFunBreak == false) {
            document.getElementById(`${key}`).src = `/png/${e}.png`
            if (document.getElementById(`${key}`).classList.contains("opacity-0")) {

                document.getElementById(`${key}`).classList.toggle("opacity-0")
            }
        }
    })
    win()

}
async function wait(time) {
    return new Promise((resolve, rejects) => {
        setTimeout(() => {
            resolve('done')
        }, time);
    })
}

async function reset(a = 0) {
    gameState = [2, 2, 2, 2, 2, 2, 2, 2, 2]


    if (mode == "multi") {
        winFunBreak = true;
        total++;
        let res = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`)
        res = await res.json()
        turn = res.turn
        let win = res.wins

        // await wait(1000)
        let obj = {
            ready: false,
            ready1: false,
            ready2: false,
            total: total
        }
        if (turn != 1 && you == 1) {
            obj.wins = win + 1
        }
        let m = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: JSON.stringify(obj)
        })
        m = await m.json();
    }

    Array.from(document.querySelectorAll('.xo')).forEach(e => {
        e.classList.add('opacity-0')
    })
    if (a == 1) {

        document.querySelector('.main2').style.display = "flex"
        document.querySelector('.gameMain').style.display = 'none'
        turn = turn == 0 ? 1 : 0
        let i = turn == 1 ? "X" : "O"
        document.querySelector('.main2 > span').innerHTML = `the ${i} has won`
        document.querySelector('.main2 > img').src = `/png/${turn}.png`
    }


    document.querySelector('.turn > img').src = `/png/${turn}.png`
}
async function win() {
    if (winFunBreak == true) {
        return 0
    }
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


document.querySelector('.enteringName').addEventListener('click', () => {

    nam = document.querySelector('.name').value
    if (nam != '') {
        document.querySelector('.firstMain').style.display = 'none'
        document.querySelector('.secondMain').style.display = 'flex'
    }
})
document.querySelector('.multi').addEventListener('click', () => {
    document.querySelector('.secondMain').style.display = 'none'
    document.querySelector('.thirdMain').style.display = 'flex'

})
document.querySelector('.creat').addEventListener('click', async () => {
    document.querySelector('.thirdMain').style.display = 'none'
    document.querySelector('.fifthMain').style.display = 'flex'
    let id = Math.ceil((100 + (Math.random() * 1000 - 100)))
    document.querySelector('.fifthMain > section > span').innerHTML = id;
    let data = {
        host: nam,
        roomId: id,
        turn: turn
    }
    let m = await fetch('http://127.0.0.1:3000/api/room', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'

        },
        body: JSON.stringify(data)
    })
    m = await m.json();
    let opponent = null
    while (opponent == null) {
        await wait(1000)
        let i = await fetch(`http://127.0.0.1:3000/api/room/${id}`)
        i = await i.json()
        opponent = i.opponent
        if (opponent != null) {
            let ready = false
            while (!ready) {
                await wait(500)
                let j = await fetch(`http://127.0.0.1:3000/api/room/${id}`)
                j = await j.json()
                ready = j.ready
                if (ready) {
                    you = 1;
                    mode = "multi"
                    roomId = id
                    document.querySelector('.fifthMain').style.display = 'none'
                    document.querySelector('.you').style.display = 'flex'
                    document.querySelector('.you > img').src = `/png/${you}.png`
                    await wait(2000)
                    document.querySelector('.you').style.display = 'none'
                    document.querySelector('.gameMain').style.display = 'flex'
                }
            }
        }
    }

})
document.querySelector('.join').addEventListener('click', () => {
    document.querySelector('.thirdMain').style.display = 'none'
    document.querySelector('.fourthMain').style.display = 'flex'
    document.querySelector('.joining').addEventListener('click', async () => {
        let id = document.querySelector('.fourthMain > section > input').value
        if (id != "") {

            let req = await fetch(`http://127.0.0.1:3000/api/room/${id}`)
            req = await req.json()
            if (req == null) {
                console.log('no such room exist')
            }
            else if (req.opponent != null) {
                console.log('room is already full')
            }
            else {
                let m = await fetch(`http://127.0.0.1:3000/api/room/${id}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                        // 'Accept': 'application/json',
                        // 'Content-Type': 'application/json'
                    },
                    // body: JSON.stringify(data)
                    body: JSON.stringify({
                        "opponent": nam,
                        "ready": true
                    })
                })
                m = await m.json();
                if (m.status == "done") {
                    you = 0;
                    mode = 'multi'
                    roomId = req.roomId;
                    document.querySelector('.fourthMain').style.display = 'none'
                    document.querySelector('.you').style.display = 'flex'
                    document.querySelector('.you > img').src = `/png/${you}.png`
                    await wait(2000)
                    document.querySelector('.gameMain').style.display = 'flex'
                    document.querySelector('.you').style.display = 'none'
                }

            }
        }
    })


})
document.querySelector('.single').addEventListener('click', () => {
    document.querySelector('.secondMain').style.display = 'none'
    document.querySelector('.gameMain').sytle.display = 'flex'

})



Array.from(document.querySelectorAll('.xo')).forEach(async e => {
    e.addEventListener('click', async n => {
        if (mode == "single") {

            if (gameState[n.target.id] == 2) {
                n.target.src = `/png/${turn}.png`
                n.target.classList.toggle('opacity-0')
                gameState[n.target.id] = turn
                turn = turn == 0 ? 1 : 0
                document.querySelector('.turn > img').src = `/png/${turn}.png`
            }
        } else {
            let data = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`)
            data = await data.json()
            turn = data.turn;
            let tempState = data.gameState

            if (you == data.turn && data.gameState[n.target.id] == 2) {
                n.target.src = `/png/${you}.png`
                n.target.classList.toggle('opacity-0')
                tempState[n.target.id] = you;
                turn = turn == 0 ? 1 : 0;
                let m = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                        // 'Accept': 'application/json',
                        // 'Content-Type': 'application/json'
                    },
                    // body: JSON.stringify(data)
                    body: JSON.stringify({
                        gameState: tempState,
                        turn: turn
                    })
                })
                m = await m.json();
            }

        }
    })

})

document.querySelector(".replay").addEventListener('click', async () => {
    document.querySelector('.main2').style.display = 'none'
    document.querySelector('.gameMain').style.display = 'flex'
    if (mode == 'multi') {
        document.querySelector('.gameMain').style.filter = 'blur(5px)'
        // document.querySelector('body > span').style.display='flex'
        document.querySelector('body > span').style.display = 'flex'
        let obj = {
            gameState: [2, 2, 2, 2, 2, 2, 2, 2, 2],
            ready: true,
        }
        if (you == 1) {
            obj.ready1 = true
        }
        if (you == 0) {
            obj.ready2 = true
        }
        let m = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: JSON.stringify(obj)
        })
        m = await m.json();
        let ready1 = false
        let ready2 = false
        while (!(ready1 && ready2)) {

            let res = await fetch(`http://127.0.0.1:3000/api/room/${roomId}`)
            res = await res.json()
            ready1 = res.ready1
            ready2 = res.ready2
            if (ready1 == true && ready2 == true) {
                winFunBreak = false
                document.querySelector('.gameMain').style.filter = 'blur(0)'
                document.querySelector('body > span').style.display = 'none'

            }

        }
    }
})
document.querySelector(".restart").addEventListener("click", () => {
    reset()
})

setInterval(async () => {
    if (mode == "multi") {
        screenUpdater()
    }
}, 100);
