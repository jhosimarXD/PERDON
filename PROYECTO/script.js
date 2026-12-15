for (let i = 0; i < 20; i++) {
    let corazon = document.createElement("div");

    corazon.className = "corazon";
    corazon.innerHTML = "♥";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.animationDelay =
        Math.random() * 5 + "s";

    corazon.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    document.body.appendChild(corazon);
}