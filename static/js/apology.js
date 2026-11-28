document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // PAGE ELEMENTS
    // ==============================

    const welcomePage = document.getElementById("welcomePage");
    const bottlePage = document.getElementById("bottlePage");
    const letterPage = document.getElementById("letterPage");


    // ==============================
    // BUTTON ELEMENTS
    // ==============================

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const bottleBtn = document.getElementById("bottleBtn");


    // ==============================
    // TEDDY ELEMENTS
    // ==============================

    const teddy = document.querySelector(".teddy-bear");
    const star = document.querySelector(".glowing-star");


    // ==============================
    // BOTTLE ELEMENTS
    // ==============================

    const messageBottle = document.getElementById("messageBottle");
    const paperPlane = document.getElementById("paperPlane");
    const bottleCaption = document.getElementById("bottleCaption");


    // ==============================
    // MUSIC ELEMENTS
    // ==============================

    const bgMusic = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");


    // ==============================
    // CHECK REQUIRED ELEMENTS
    // ==============================

    if (
        !welcomePage ||
        !bottlePage ||
        !letterPage ||
        !yesBtn ||
        !noBtn ||
        !bottleBtn ||
        !messageBottle ||
        !paperPlane
    ) {
        console.error("Apology website: Required HTML element missing.");
        return;
    }


    // ==============================
    // INITIAL MUSIC SETTINGS
    // ==============================

    if (bgMusic) {

        bgMusic.pause();
        bgMusic.currentTime = 0;
        bgMusic.volume = 0.35;

    }

    // Hide music button until Page 3
    if (musicToggle) {
        musicToggle.style.display = "none";
    }


    // ==============================
    // PAGE NAVIGATION
    // ==============================

    function showPage(page) {

        if (!page) return;

        document.querySelectorAll(".page").forEach(item => {

            item.classList.remove("active");

        });

        page.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // ==============================
    // MUSIC START FUNCTION
    // Music starts only on Page 3
    // ==============================

    function startMusic() {

        if (!bgMusic) {

            console.error("Background music element not found.");
            return;

        }

        if (musicToggle) {
            musicToggle.style.display = "block";
            musicToggle.textContent = "▶ Play Music";
        }

        bgMusic.play()
            .then(() => {

                if (musicToggle) {
                    musicToggle.textContent = "🔊 Music ON";
                }

            })
            .catch(error => {

                console.log("Autoplay was blocked:", error);

                if (musicToggle) {
                    musicToggle.textContent = "▶ Play Music";
                }

            });

    }


    // ==============================
    // MUSIC ON / OFF BUTTON
    // ==============================

    if (musicToggle && bgMusic) {

        musicToggle.addEventListener("click", () => {

            if (bgMusic.paused) {

                bgMusic.play()
                    .then(() => {

                        musicToggle.textContent = "🔊 Music ON";

                    })
                    .catch(error => {

                        console.error("Music playback failed:", error);

                        musicToggle.textContent = "▶ Play Music";

                    });

            } else {

                bgMusic.pause();

                musicToggle.textContent = "🔇 Music OFF";

            }

        });

    }


    // Update button if music is paused or stopped
    if (bgMusic && musicToggle) {

        bgMusic.addEventListener("pause", () => {

            if (musicToggle.style.display !== "none") {
                musicToggle.textContent = "🔇 Music OFF";
            }

        });

        bgMusic.addEventListener("play", () => {

            musicToggle.textContent = "🔊 Music ON";

        });

    }


    // ==============================
    // NO BUTTON MOVEMENT
    // ==============================

    function moveNoButton() {

        const maxX = Math.max(
            10,
            window.innerWidth - noBtn.offsetWidth - 20
        );

        const maxY = Math.max(
            10,
            window.innerHeight - noBtn.offsetHeight - 20
        );

        noBtn.style.position = "fixed";
        noBtn.style.zIndex = "999";

        noBtn.style.left =
            Math.random() * maxX + "px";

        noBtn.style.top =
            Math.random() * maxY + "px";

    }

    noBtn.addEventListener("mouseenter", moveNoButton);

    noBtn.addEventListener("touchstart", event => {

        event.preventDefault();

        moveNoButton();

    });


    // ==============================
    // YES BUTTON - TEDDY ANIMATION
    // ==============================

    yesBtn.addEventListener("click", () => {

        if (yesBtn.disabled) return;

        yesBtn.disabled = true;

        if (teddy) {

            teddy.style.animation =
                "teddyWiggle 0.3s ease-in-out 5";

            teddy.style.transform = "scale(1.15)";

        }

        if (star) {

            star.textContent = "💖";

        }

        setTimeout(() => {

            showPage(bottlePage);

            yesBtn.disabled = false;

        }, 1800);

    });


    // ==============================
    // LETTER REVEAL ANIMATION
    // ==============================

    function revealLetter() {

        const letter = document.querySelector(".letter");

        if (!letter) return;

        letter.classList.remove("letter-reveal");

        void letter.offsetWidth;

        letter.classList.add("letter-reveal");

    }


    // ==============================
    // OPEN BOTTLE
    // SEND PAPER AIRPLANE
    // ==============================

    bottleBtn.addEventListener("click", () => {

        if (bottleBtn.disabled) return;

        bottleBtn.disabled = true;

        bottleBtn.textContent =
            "Sending your message... 💌";

        messageBottle.classList.add("opening");

        if (bottleCaption) {

            bottleCaption.textContent =
                "A little message is on its way to you... ❤️";

        }


        // Paper airplane animation
        setTimeout(() => {

            paperPlane.classList.add("fly");

        }, 400);


        // ==============================
        // OPEN APOLOGY LETTER - PAGE 3
        // ==============================

        setTimeout(() => {

            showPage(letterPage);

            revealLetter();

            // Start music only on Page 3
            startMusic();

        }, 2600);

    });


    // ==============================
    // WEBSITE INITIAL STATE
    // ==============================

    showPage(welcomePage);

    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }

});
