
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonArea = document.getElementById("buttonArea");
const message = document.getElementById("message");

function moveNoButton() {
    const area = buttonArea.getBoundingClientRect();
    const button = noBtn.getBoundingClientRect();

    const maxX = area.width - button.width;
    const maxY = area.height - button.height;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
    noBtn.style.right = "auto";
}

noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", function() {
    message.innerHTML =
        "YAAAAAY! ❤️🥰<br>FOREVER WITH YOU, PALANGGA KO! 💍💕";

    yesBtn.style.display = "none";
    noBtn.style.display = "none";
});
