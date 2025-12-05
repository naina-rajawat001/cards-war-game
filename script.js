let btn = document.getElementById("get-card")
let deckId = "";

function getCard() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    .then(res => res.json())
    .then(data => data.data_id)
    
}


btn.addEventListener("click", getCard)