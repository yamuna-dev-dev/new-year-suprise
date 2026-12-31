
const screens = document.querySelectorAll(".screen");

const photoPages = [
    "photoPage1",
    "photoPage2",
    "photoPage3",
    "photoPage4",
    "photoPage5",
    "photoPage6",
    "finalPage"
];

// Both songs
const SONG_IDS = [
    "biC6AhD_c_Y",
    "r2EfPCetekk"
];

let musicPlayers = [];
let playersReady = 0;
let musicRequested = false;

// Create both YouTube players
function createMusicPlayers() {
    if (!window.YT || !YT.Player || musicPlayers.length > 0) {
        return;
    }

    SONG_IDS.forEach((songId, index) => {
        const container = document.createElement("div");

        container.id = "backgroundMusicPlayer" + index;
        container.style.position = "fixed";
        container.style.left = "-9999px";
        container.style.width = "200px";
        container.style.height = "200px";

        document.body.appendChild(container);

        const player = new YT.Player(container.id, {
            width: "200",
            height: "200",
            videoId: songId,

            playerVars: {
                autoplay: 0,
                controls: 0,
                playsinline: 1,
                rel: 0,
                loop: 1,
                playlist: songId
            },

            events: {
                onReady: function(event) {
                    playersReady++;

                    event.target.setVolume(70);

                    console.log("Song " + (index + 1) + " is ready.");

                    if (musicRequested) {
                        event.target.playVideo();
                    }
                },

                onError: function(event) {
                    console.log(
                        "Song " + (index + 1) +
                        " YouTube error:",
                        event.data
                    );
                }
            }
        });

        musicPlayers.push(player);
    });
}

// YouTube API callback
window.onYouTubeIframeAPIReady = function() {
    createMusicPlayers();
};

// Check whether API is already loaded
if (window.YT && window.YT.Player) {
    createMusicPlayers();
}

// Start both songs together
function startBackgroundMusic() {
    musicRequested = true;

    if (playersReady === SONG_IDS.length) {
        musicPlayers.forEach(player => {
            player.playVideo();
        });
    } else {
        console.log("Waiting for both YouTube players to load.");
    }
}

// Show pages without stopping music
function showPage(pageId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

    window.scrollTo(0, 0);
}

// Welcome page
document.getElementById("openBtn").addEventListener("click", () => {
    showPage("letterPage");
});

// Letter page
document.getElementById("letterNextBtn").addEventListener("click", () => {
    showPage("passwordPage");
});

// Password
document.getElementById("passwordBtn").addEventListener("click", () => {
    const password = document.getElementById("mainPassword").value.trim();
    const error = document.getElementById("passwordError");

    if (password === "04291012") {
        error.textContent = "";
        showPage("questionOne");
    } else {
        error.textContent = "Wrong password. Try again!";
    }
});

// First question
document.getElementById("answerOneBtn").addEventListener("click", () => {
    const answer = document.getElementById("answerOne").value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const error = document.getElementById("answerOneError");

    if (answer === "september 27 2026") {
        error.textContent = "";
        showPage("questionTwo");
    } else {
        error.textContent = "Try again mama ❤️";
    }
});

// Second question
document.getElementById("answerTwoBtn").addEventListener("click", () => {
    const answer = document.getElementById("answerTwo").value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const error = document.getElementById("answerTwoError");

    if (answer === "september 18 2026") {
        error.textContent = "";

        // Start both songs after all questions are completed
        startBackgroundMusic();

        showPage("congratsPage");
    } else {
        error.textContent = "Think once more mama 🌸";
    }
});

// Start memories - open envelope first
document.getElementById("memoriesStartBtn").addEventListener("click", () => {
    showPage("envelopePage");
});

// Secret Envelope
document.getElementById("openEnvelopeBtn").addEventListener("click", () => {
    document.getElementById("envelopeMessage").style.display = "block";
    document.getElementById("openEnvelopeBtn").style.display = "none";
});

// Continue to scratch card
document.getElementById("envelopeNextBtn").addEventListener("click", () => {
    showPage("scratchPage");
});

// Scratch card
const scratchCanvas = document.getElementById("scratchCanvas");

if (scratchCanvas) {
    const ctx = scratchCanvas.getContext("2d");
    const scratchNextBtn = document.getElementById("scratchNextBtn");

    scratchCanvas.width = 320;
    scratchCanvas.height = 180;

    // Draw scratch cover
    const gradient = ctx.createLinearGradient(0, 0, 320, 180);
    gradient.addColorStop(0, "#d9a7ff");
    gradient.addColorStop(1, "#8050a8");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Scratch Here ✨", 160, 100);

    let isScratching = false;
    let scratchCount = 0;

    function scratch(e) {
        if (!isScratching) return;

        const rect = scratchCanvas.getBoundingClientRect();

        const x = (e.clientX - rect.left) *
            (scratchCanvas.width / rect.width);

        const y = (e.clientY - rect.top) *
            (scratchCanvas.height / rect.height);

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();

        scratchCount++;

        if (scratchCount > 18) {
            scratchNextBtn.style.display = "inline-block";
        }
    }

    scratchCanvas.addEventListener("pointerdown", (e) => {
        isScratching = true;
        scratchCanvas.setPointerCapture(e.pointerId);
        scratch(e);
    });

    scratchCanvas.addEventListener("pointermove", scratch);

    scratchCanvas.addEventListener("pointerup", () => {
        isScratching = false;
    });

    scratchCanvas.addEventListener("pointercancel", () => {
        isScratching = false;
    });

    scratchNextBtn.addEventListener("click", () => {
        showPage("photoPage1");
    });
}

// Next photo buttons
document.querySelectorAll(".photoNextBtn").forEach(button => {
    button.addEventListener("click", () => {
        const nextPage = button.dataset.next;

        if (photoPages.includes(nextPage)) {
            showPage(nextPage);
        }
    });
});

/* ===== NEW YEAR COUNTDOWN ===== */

function updateNewYearCountdown() {
    const countdown = document.getElementById("newYearCountdown");

    if (!countdown) return;

    const newYear = new Date(2027, 0, 1, 0, 0, 0);
    const now = new Date();
    const difference = newYear - now;

    if (difference <= 0) {
        countdown.textContent = "Happy New Year 2027! 🎉";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    countdown.textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

updateNewYearCountdown();
setInterval(updateNewYearCountdown, 1000);
