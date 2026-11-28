
// ======================================
// PERSONALISE YOUR BIRTHDAY WEBSITE
// ======================================

const CONFIG = {
    name: "Ch.SAI SRIJA",
    password: "5122008",

    // PHOTOS ARE IN THE SAME FOLDER AS index.html
    heroPhoto: "SRIJA.jpeg",

    birthdayMessage:
        "Wishing you happiness, love, laughter and countless beautiful memories!",

    gifts: [
        {
            icon: "🎁",
            title: "A little surprise",
            message: "Sending you a big virtual hug. 🤗"
        },
        {
            icon: "🎁",
            title: "A special memory",
            message: "This picture always makes me smile.",
            photo: "SRIJA 1.jpeg"
        },
        {
            icon: "🎁",
            title: "A promise",
            message: "May we always keep making wonderful memories! ✨"
        }
    ],

    memories: [
        "SRIJA 2.jpeg",
        "SRIJA 4.jpeg",
        "SRIJA 5.jpeg"
    ],

    letterTitle: "My favourite person",
    letterTo: "Dear bestie,",

    letter: [
        "Happy Birthday! I hope your day is filled with happiness and beautiful surprises.",
        "Thank you for all the wonderful memories, laughs and conversations.",
        "May this new year of your life bring you success, peace and everything you wish for.",
        "Enjoy your special day. Keep smiling and stay amazing! ❤️"
    ],

    signature: "With lots of love ❤️",

    ending:
        "May all the good things you've been waiting for finally find you this year!"
};


// ======================================
// HELPER FUNCTIONS
// ======================================

const $ = (selector) => document.querySelector(selector);

function showScreen(id) {

    document.querySelectorAll(".screen").forEach((screen) => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (id === "s-end") {
        celebrate();
    }
}

function setImage(element, src) {

    if (!element) return;

    element.src = src;

    element.onerror = () => {
        console.error("Image not found:", src);
        element.alt = "Image could not be loaded: " + src;
    };
}


// ======================================
// PASSWORD PAGE
// ======================================

function unlockWebsite() {

    const enteredPassword = $("#passwordInput").value.trim();

    if (enteredPassword === CONFIG.password) {

        $("#passwordError").textContent = "";

        showScreen("s-ask");

    } else {

        $("#passwordError").textContent =
            "Oops! Wrong password. Try again ❤️";
    }
}

$("#enterButton").addEventListener("click", unlockWebsite);

$("#passwordInput").addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        unlockWebsite();
    }

});


// ======================================
// YES AND NO BUTTONS
// ======================================

$("#yesButton").addEventListener("click", () => {
    showScreen("s-excited");
});

$("#noButton").addEventListener("click", () => {
    showScreen("s-angry");
});

$("#tryAgainButton").addEventListener("click", () => {
    showScreen("s-ask");
});

$("#excitedButton").addEventListener("click", () => {
    showScreen("s-gifts");
});


// ======================================
// GIFT BOXES
// ======================================

let openedGifts = new Set();

function createGifts() {

    const giftContainer = $("#gifts");

    giftContainer.innerHTML = "";

    CONFIG.gifts.forEach((gift, index) => {

        const button = document.createElement("button");

        button.className = "gift";
        button.type = "button";
        button.textContent = gift.icon;

        button.setAttribute(
            "aria-label",
            `Open gift ${index + 1}`
        );

        button.addEventListener("click", () => {

            if (openedGifts.has(index)) return;

            openedGifts.add(index);

            button.classList.add("opened");

            $("#modalTitle").textContent = gift.title;
            $("#modalMessage").textContent = gift.message;

            const giftPhoto = $("#modalPhoto");

            if (gift.photo) {

                giftPhoto.hidden = false;

                setImage(giftPhoto, gift.photo);

            } else {

                giftPhoto.removeAttribute("src");
                giftPhoto.hidden = true;
            }

            $("#giftModal").classList.add("show");

            if (openedGifts.size === CONFIG.gifts.length) {

                $("#giftNext").hidden = false;

                $("#giftHint").textContent =
                    "You opened every gift! ❤️";
            }

        });

        giftContainer.appendChild(button);

    });
}

$("#modalClose").addEventListener("click", () => {
    $("#giftModal").classList.remove("show");
});

$("#giftModal").addEventListener("click", (event) => {

    if (event.target === $("#giftModal")) {
        $("#giftModal").classList.remove("show");
    }

});

$("#giftNext").addEventListener("click", () => {

    $("#giftModal").classList.remove("show");

    showScreen("s-bday");

});

createGifts();


// ======================================
// BIRTHDAY PAGE
// ======================================

$("#birthdayName").textContent = CONFIG.name;

$("#birthdayMessage").textContent =
    CONFIG.birthdayMessage;

setImage($("#heroPhoto"), CONFIG.heroPhoto);

$("#birthdayNext").addEventListener("click", () => {
    showScreen("s-wish");
});


// ======================================
// CAKE AND WISH
// ======================================

$("#blowButton").addEventListener("click", () => {

    $("#cake").classList.add("blown");

    $("#blowButton").hidden = true;

    $("#wishNext").hidden = false;

    celebrate();

});

$("#wishNext").addEventListener("click", () => {
    showScreen("s-mem");
});


// ======================================
// PHOTO MEMORIES
// ======================================

function createMemories() {

    const container = $("#memories");

    container.innerHTML = "";

    CONFIG.memories.forEach((src, index) => {

        const frame = document.createElement("div");

        frame.className = "memory";

        const image = document.createElement("img");

        image.src = src;

        image.alt = `Birthday memory ${index + 1}`;

        image.onerror = () => {

            console.error("Memory image not found:", src);

            image.alt = "Photo not found: " + src;
        };

        frame.appendChild(image);

        container.appendChild(frame);

    });
}

createMemories();

$("#memoriesNext").addEventListener("click", () => {
    showScreen("s-letter");
});


// ======================================
// LETTER PAGE
// ======================================

$("#letterTitle").textContent = CONFIG.letterTitle;

$("#letterTo").textContent = CONFIG.letterTo;

$("#letterSignature").textContent = CONFIG.signature;

const letterBody = $("#letterBody");

CONFIG.letter.forEach((paragraph) => {

    const p = document.createElement("p");

    p.textContent = paragraph;

    letterBody.appendChild(p);

});

$("#letterNext").addEventListener("click", () => {
    showScreen("s-end");
});


// ======================================
// FINAL PAGE
// ======================================

$("#endingMessage").textContent = CONFIG.ending;

$("#endingSignature").textContent = CONFIG.signature;


// ======================================
// CONFETTI
// ======================================

function celebrate() {

    const container = $("#confetti");

    const colors = [
        "#f44336",
        "#ff9800",
        "#ffca28",
        "#42a5f5",
        "#ec407a"
    ];

    for (let i = 0; i < 65; i++) {

        const piece = document.createElement("i");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[i % colors.length];

        piece.style.animationDelay =
            Math.random() * 0.8 + "s";

        piece.style.animationDuration =
            2 + Math.random() * 2 + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);

    }
}


// ======================================
// RESTART WEBSITE
// ======================================

$("#restartButton").addEventListener("click", () => {

    openedGifts.clear();

    $("#giftNext").hidden = true;

    $("#giftHint").textContent =
        "Tap each gift box to open it!";

    $("#blowButton").hidden = false;

    $("#wishNext").hidden = true;

    $("#cake").classList.remove("blown");

    $("#passwordInput").value = "";

    $("#passwordError").textContent = "";

    createGifts();

    showScreen("s-lock");

});


// ======================================
// BACKGROUND BIRTHDAY MUSIC
// ======================================

// EXACT MUSIC FILE NAME FROM YOUR SCREENSHOT
const MUSIC_FILE = "my pookie .mpeg";

const birthdayMusic = $("#birthdayMusic");

const musicButton = $("#musicButton");


// MUSIC SETTINGS
birthdayMusic.loop = true;
birthdayMusic.preload = "auto";
birthdayMusic.volume = 0.5;


// PLAY MUSIC
async function playBirthdayMusic() {

    try {

        await birthdayMusic.play();

        musicButton.textContent = "🎵 Music ON";

    } catch (error) {

        musicButton.textContent = "🔇 Tap to Play";

        console.error("Music playback error:", error);

    }
}


// PAUSE MUSIC
function pauseBirthdayMusic() {

    birthdayMusic.pause();

    musicButton.textContent = "🔇 Music OFF";

}


// START MUSIC AFTER FIRST INTERACTION
function startMusicOnFirstInteraction(event) {

    if (event.target.closest("#musicButton")) {
        return;
    }

    document.removeEventListener(
        "click",
        startMusicOnFirstInteraction
    );

    playBirthdayMusic();

}

document.addEventListener(
    "click",
    startMusicOnFirstInteraction
);


// MUSIC ON / OFF BUTTON
musicButton.addEventListener("click", async () => {

    if (birthdayMusic.paused) {

        await playBirthdayMusic();

    } else {

        pauseBirthdayMusic();

    }

});


// UPDATE BUTTON WHEN MUSIC STARTS
birthdayMusic.addEventListener("play", () => {

    musicButton.textContent = "🎵 Music ON";

});


// UPDATE BUTTON WHEN MUSIC PAUSES
birthdayMusic.addEventListener("pause", () => {

    musicButton.textContent = "🔇 Music OFF";

});


// MUSIC ERROR
birthdayMusic.addEventListener("error", () => {

    musicButton.textContent = "⚠️ Music unavailable";

    console.error(
        "Could not load music file:",
        MUSIC_FILE,
        birthdayMusic.error
    );

});
