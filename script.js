const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const catImage = document.getElementById("catImage");

let scale = 1;

// Function to move NO button
function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Make YES bigger
    scale += 0.1;
    yesBtn.style.transform = `scale(${scale})`;
}

// Desktop hover
noBtn.addEventListener("mouseover", moveNoButton);

// Mobile touch
noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault();
    moveNoButton();
});

// YES button clicked
yesBtn.addEventListener("click", () => {

    // Fade out current image
    catImage.classList.add("fade-out");

    setTimeout(() => {

        // Change to kissing GIF
        catImage.src = "cutecat02.gif";

        // Fade back in
        catImage.classList.remove("fade-out");

    }, 600);

    // Change text
    document.querySelector("h1").innerText = "Yayyyy ❤️😍";
    document.querySelector("p").innerText = "Enik ariyarnn ishttam aann 😌💘";

    // Hide NO button
    noBtn.style.display = "none";

    // Final YES size
    yesBtn.style.transform = "scale(1.2)";
});
