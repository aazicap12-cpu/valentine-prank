const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const catImage = document.getElementById("catImage");

let scale = 1;

// NO button runs away
noBtn.addEventListener("mouseover", () => {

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
});


// YES button clicked
yesBtn.addEventListener("click", () => {

    // Fade out first
    catImage.classList.add("fade-out");

    setTimeout(() => {

        // Change image
        catImage.src = "cutecat02.gif";

        // Fade back in
        catImage.classList.remove("fade-out");

    }, 600);

    // Change text
    document.querySelector("h1").innerText = "Yayyyy ❤️😍";
    document.querySelector("p").innerText = "enik ariyarnn ishattann shooii";

    // Hide NO button
    noBtn.style.display = "none";

    // Slight YES animation
    yesBtn.style.transform = "scale(1.2)";
});