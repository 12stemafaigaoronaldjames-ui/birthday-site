const text =

`Memory Archive Loaded.

Happy Birthday, Love!!!

This portrait was generated using 203 photos.

Every tile is one memory.

I love you ❤️`;

const message =
document.getElementById("message");

const progress =
document.getElementById("progress");

const loadingScreen =
document.getElementById("loading-screen");

const mosaicScreen =
document.getElementById("mosaic-screen");

const mosaicImage =
document.getElementById("mosaic");

const bgMusic =
document.getElementById("bgMusic");


// =======================
// PROGRESS BAR
// =======================

setTimeout(() => {

    progress.style.transition =
    "width 3s linear";

    progress.style.width =
    "100%";

}, 200);


// =======================
// TYPEWRITER EFFECT
// =======================

let index = 0;

function typeWriter(){

    if(index < text.length){

        message.innerHTML +=
        text.charAt(index);

        index++;

        setTimeout(
            typeWriter,
            40
        );
    }
}

setTimeout(
    typeWriter,
    3200
);


// =======================
// FALLING CONFETTI
// =======================

function fallingConfetti(){

    const duration = 5000;

    const animationEnd =
    Date.now() + duration;

    const defaults = {

        startVelocity: 25,

        spread: 360,

        ticks: 120,

        zIndex: 9999
    };

    const interval =
    setInterval(() => {

        const timeLeft =
        animationEnd - Date.now();

        if(timeLeft <= 0){

            clearInterval(interval);

            return;
        }

        confetti({

            ...defaults,

            particleCount: 20,

            origin: {

                x: Math.random(),

                y: -0.1
            }

        });

    }, 150);

}


// =======================
// FADE OUT LOADING SCREEN
// =======================

setTimeout(() => {

    loadingScreen.style.opacity =
    "0";

}, 9000);


// =======================
// REVEAL MOSAIC
// =======================

setTimeout(() => {

    loadingScreen.style.display =
    "none";

    mosaicScreen.style.opacity =
    "1";

    // Start Music

    bgMusic.volume = 0.6;

    bgMusic.play().catch(() => {

        console.log(
            "Autoplay blocked by browser."
        );

    });

    // Confetti

    fallingConfetti();

    // Zoom Controls

    const panzoom =
    Panzoom(
        mosaicImage,
        {

            maxScale: 8,

            minScale: 0.5,

            startScale: 1
        }
    );

    mosaicImage.parentElement
    .addEventListener(
        "wheel",
        panzoom.zoomWithWheel
    );

}, 11000);