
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

// =====================================
// EXISTING TWO-SONG MUSIC CODE
// =====================================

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

// =====================================
// SHOW PAGES
// =====================================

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

// =====================================
// 1. WELCOME PAGE
// =====================================

document.getElementById("openBtn").addEventListener("click", () => {
    showPage("letterPage");
});

// =====================================
// 2. APOLOGY LETTER
// =====================================

document.getElementById("letterNextBtn").addEventListener("click", () => {
    showPage("congratsPage");

    // Start the existing two songs.
    startBackgroundMusic();
});

// =====================================
// 3. CONGRATULATIONS
// =====================================

document.getElementById("memoriesStartBtn").addEventListener("click", () => {
    showPage("envelopePage");
});

// =====================================
// 4. SECRET ENVELOPE
// =====================================

document.getElementById("openEnvelopeBtn").addEventListener("click", () => {
    document.getElementById("envelopeMessage").style.display = "block";
    document.getElementById("openEnvelopeBtn").style.display = "none";
});

document.getElementById("envelopeNextBtn").addEventListener("click", () => {
    showPage("photoPage1");
});

// =====================================
// 5. PHOTO NEXT BUTTONS
// =====================================

document.querySelectorAll(".photoNextBtn").forEach(button => {
    button.addEventListener("click", () => {
        const nextPage = button.dataset.next;

        if (photoPages.includes(nextPage)) {
            showPage(nextPage);
        }
    });
});

// =====================================
// 6. NEW YEAR COUNTDOWN
// =====================================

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
