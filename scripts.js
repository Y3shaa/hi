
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
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonArea = document.getElementById("buttonArea");
const message = document.getElementById("message");

function moveNoButton() {
    const area = buttonArea.getBoundingClientRect();
    const button = noBtn.getBoundingClientRect();

    const maxX = area.width - button.width;
    const maxY = area.height - button.height;

    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
    noBtn.style.right = "auto";
}

noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", function() {
    buttonArea.style.display = "none";

    message.innerHTML = `
        <div class="love-message">
            <div class="heart">❤️</div>
            <h2>YAAAAAY! 🥹💕</h2>

            <h3>My Forever, Dorenz! ❤️</h3>

            <p>
                Thank you for choosing me and for allowing
                me to be part of your beautiful life.
            </p>

            <p>
                I may not be perfect, and I cannot promise
                that every day will be easy, but I promise
                to keep choosing you, respecting you,
                understanding you, and loving you
                through every season of life.
            </p>

            <p>
                I want to create beautiful memories with you,
                laugh with you, grow with you, and face
                life's challenges together.
            </p>

            <h3>
                It's always you, my palangga ko. ❤️
            </h3>

            <h2>YOU AND ME, FOREVER! 💍</h2>
        </div>
    `;

    message.style.display = "block";
});
