function openSidebar() {
    document.getElementById("sidebar").classList.add("active");
    document.getElementById("overlay").classList.add("active");
    document.getElementById("close-btn").classList.add("active");
    document.body.classList.add("no-scroll");
}

function closeSidebar() {
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
    document.getElementById("close-btn").classList.remove("active");
    document.body.classList.remove("no-scroll");
}

function toggleSelect(card) {
    let cards = document.querySelectorAll(".item-card")

    cards.forEach(function(c){
        c.classList.remove("active");
    });

    card.classList.add("active");
}

function togglePayment(header){

    let box = header.parentElement;
    box.classList.toggle("active");

}

function selectPayment(card){

    document.querySelectorAll(".payment-card")
    .forEach(c => c.classList.remove("active"));

    card.classList.add("active");

}

let selectedItem = "";
let selectedPrice = "";

function toggleSelect(card) {
    let cards = document.querySelectorAll(".item-card");

    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    selectedItem = card.querySelector("h5").innerText;
    selectedPrice = card.querySelector("p").innerText;

    updateCheckout();
}

let paymentSelected = false;

function selectPayment(card){
    document.querySelectorAll(".payment-card")
    .forEach(c => c.classList.remove("active"));

    card.classList.add("active");
    paymentSelected = true;

    updateCheckout();
}

function updateCheckout(){
    let bar = document.getElementById("checkoutBar");

    if(selectedItem && paymentSelected){
        bar.classList.add("active");

        document.getElementById("selectedItem").innerText = selectedItem;
        document.getElementById("selectedPrice").innerText = selectedPrice;
    }
}