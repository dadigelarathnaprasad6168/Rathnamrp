// SCROLL TO SECTION
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}


// FLOATING HEARTS
const heartsContainer = document.getElementById("hearts");

function createFloatingHeart() {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (14 + Math.random() * 22) + "px";
    heart.style.animationDuration = (6 + Math.random() * 7) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);
}

setInterval(createFloatingHeart, 700);




// BIRTHDAY CELEBRATION
document.getElementById("birthdayButton").addEventListener("click", () => {
    launchFireworks(100);
    alert("Happy Birthday, My Beautiful Mansarovar! ❤️🎂");
});


// LOVE LETTER
const envelope = document.getElementById("envelope");
const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");

function openLetter() {
    envelope.classList.add("open");
    letterContent.classList.add("show");
    letterButton.textContent = "Your letter is open ❤️";

    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

letterButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);


// NEW YEAR FIREWORKS
document.getElementById("newYearButton").addEventListener("click", () => {
    launchFireworks(180);
});


// FIREWORKS CANVAS
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let animationRunning = false;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;

    canvas.width = rect.width * pixelRatio;
    canvas.height = rect.height * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);


function launchFireworks(amount = 100) {
    const rect = canvas.getBoundingClientRect();

    for (let i = 0; i < amount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;

        particles.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height * 0.7,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100 + Math.random() * 40,
            color: `hsl(${Math.random() * 360}, 100%, 70%)`,
            size: Math.random() * 3 + 1
        });
    }

    if (!animationRunning) {
        animationRunning = true;
        animateFireworks();
    }
}


function animateFireworks() {
    const rect = canvas.getBoundingClientRect();

    ctx.clearRect(0, 0, rect.width, rect.height);

    particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.035;
        particle.life--;

        ctx.globalAlpha = Math.max(0, particle.life / 120);
        ctx.fillStyle = particle.color;

        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });

    ctx.globalAlpha = 1;

    particles = particles.filter(particle => particle.life > 0);

    if (particles.length > 0) {
        requestAnimationFrame(animateFireworks);
    } else {
        animationRunning = false;
        ctx.clearRect(0, 0, rect.width, rect.height);
    }
}