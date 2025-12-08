let btn = document.getElementById("get-card")
let drawBtn = document.getElementById("draw-card")
let cardDiv = document.getElementById("card-images")
let winnerMessage = document.getElementById("winner-declaration")
let showUserScore = document.getElementById("user-score")
let showCompScore = document.getElementById("computer-score")
let remainingCards = document.getElementById("remaining-cards")
let deckId 
let winner
let ComputerScore = 0
let userScore = 0   


async function getCard() {
    drawBtn.removeAttribute("disabled")
    drawBtn.classList.remove("disabled")
    ComputerScore = 0 
    userScore = 0
    winnerMessage.innerText= `Game of War`;
    showUserScore.innerText = `score: 0`
    showCompScore.innerText = `score: 0`
    
    const response = await fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    const data = await response.json()
    remainingCards.innerText = `Remaining Cards: ${data.remaining}`
    deckId = data.deck_id       
}

btn.addEventListener("click", getCard)

drawBtn.addEventListener("click", async() => {
    let url = `https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`
    const response = await fetch(url)
    const data = await response.json()
    console.log(data)
    document.getElementById("remaining-cards").innerText = `Remaining Cards: ${data.remaining}`
    if (data.remaining == 0) {
        winnerMessage.innerText = winner;
        drawBtn.setAttribute("disabled", "disabled")
        drawBtn.classList.add("disabled")
    }

    document.getElementById("card1").innerHTML = `<img src=${data.cards[0].image}  id="card1"  class="img">`
    document.getElementById("card2").innerHTML = `<img src=${data.cards[1].image}  id="card2" class="img">`
    let card1 = {
        value: `${data.cards[0].value}`
    }
    let card2 = {
        value: `${data.cards[1].value}`
    }


    let valueArr = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "JACK", "QUEEN", "KING", "ACE"]
    
    let i1 
    let i2

    for (let i= 0; i < valueArr.length; i++) {
        if (valueArr[i] == card1.value) {
            i1 = i
        }
        if (valueArr[i] == card2.value) {
            i2 = i
        }
    }

    if (i1 > i2) {
        ComputerScore++
    }
    else if (i1 == i2) {
        ComputerScore
        userScore
    }
    else {
        userScore++
    }

    if (ComputerScore > userScore) {
        winner = "👎 You loose 👎"
    }
    else if (ComputerScore == userScore) {
        winner = "🎀 It's a Tie 🎀"
    }
    else {
        winner = "🎉 You won 🎉"
    }
    

    showUserScore.innerText = `Your score: ${userScore}`
    showCompScore.innerText = `Comp Score: ${ComputerScore}`

})









