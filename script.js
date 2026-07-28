const play = document.getElementById("playBtn");
const audio = document.getElementById("voice");

// Get URL Parameters
const params = new URLSearchParams(window.location.search);
const name = params.get("name");
const dob = params.get("dob");

// Today's Date
const today = new Date();
const todayDay = String(today.getDate()).padStart(2, "0");
const todayMonth = String(today.getMonth() + 1).padStart(2, "0");

// Check Birthday
let allow = false;

if (dob) {
    const parts = decodeURIComponent(dob).split("/");

    if (parts.length >= 2) {
        const birthDay = parts[0].padStart(2, "0");
        const birthMonth = parts[1].padStart(2, "0");

        if (birthDay === todayDay && birthMonth === todayMonth) {
            allow = true;
        }
    }
}

if (!allow) {

    document.body.innerHTML = `
        <div style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:Arial;text-align:center;padding:20px;background:#fff8f8;">
            <div>
                <h1>🎂 Birthday Surprise</h1>
                <h2>This surprise is available only on your birthday!</h2>
            </div>
        </div>
    `;

} else {

    // Show Student Name
    document.getElementById("studentName").innerHTML =
        name ? "Dear " + decodeURIComponent(name) : "Dear Student";

    // Show Birthday Date
    document.getElementById("birthdayDate").innerHTML =
        dob ? "🎂 Birthday : " + decodeURIComponent(dob) : "";

    // Play Voice
    play.onclick = () => {
        audio.play();
    };

    // Balloon Animation
    const balloons = ["🎈", "🎈", "🎈", "🎈", "🎈"];

    function createBalloon() {
        const b = document.createElement("div");
        b.className = "balloon";
        b.innerHTML = balloons[Math.floor(Math.random() * balloons.length)];
        b.style.left = Math.random() * 100 + "vw";
        b.style.animationDuration = (4 + Math.random() * 4) + "s";

        document.body.appendChild(b);

        setTimeout(() => {
            b.remove();
        }, 8000);
    }

    setInterval(createBalloon, 500);
}