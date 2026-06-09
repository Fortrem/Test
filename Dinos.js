let coins = 0;

const coinsText =
document.getElementById("coins");

const btn =
document.getElementById("clickBtn");

const dino =
document.getElementById("mainDino");

btn.addEventListener("click", () => {

    coins++;

    coinsText.textContent = coins;

    dino.classList.add("clicked");

    setTimeout(() => {
        dino.classList.remove("clicked");
    }, 100);

});