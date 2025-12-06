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


function getCard() {
    drawBtn.removeAttribute("disabled")
    drawBtn.classList.remove("disabled")
    ComputerScore = 0 
    userScore = 0
    winnerMessage.innerText= `Game of War`;
    showUserScore.innerText = `score: 0`
    showCompScore.innerText = `score: 0`
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    .then(res => res.json())
    .then(data => {
        remainingCards.innerText = `Remaining Cards: ${data.remaining}`
        deckId = data.deck_id       
    })
}

btn.addEventListener("click", getCard)

drawBtn.addEventListener("click", () => {
    let url = `https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`
    fetch(url)
    .then(res=> {
       return res.json()
    })

    .then(data => { 
         document.getElementById("remaining-cards").innerText = `Remaining Cards: ${data.remaining}`
        if (data.remaining == 0) {
            winnerMessage.innerText = winner;
            drawBtn.setAttribute("disabled", "disabled")
            drawBtn.classList.add("disabled")
        }
        return data.cards
    })

    .then((cardArr) => {
        document.getElementById("card1").innerHTML = `<img src=${cardArr[0].image}  id="card1"  class="img">`
        document.getElementById("card2").innerHTML = `<img src=${cardArr[1].image}  id="card2" class="img">`
        let card1 = {
            value: `${cardArr[0].value}`
        }
        let card2 = {
            value: `${cardArr[1].value}`
        }
        return [card1, card2]
    })

    .then(([card1, card2]) => {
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
        else if (i1 < i2) {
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
        


        return [userScore, ComputerScore]
    })
    
    .then(([userScore, ComputerScore]) => {
        showUserScore.innerText = `Your score: ${userScore}`
        showCompScore.innerText = `Comp Score: ${ComputerScore}`
    })  
})









