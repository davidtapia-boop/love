const messages = [
    "Te amo muchisimo ❤️",
    "Gracias por estar en mi vida ❤️‍🩹",
    "Mi persona favorita 💕",
    "Juntos por siempre 💖",
    "Tu y yo, forever ❣️",
    "Eres lo mejor que me ha pasdado 😍",
    "Los momentos a tu lado son magicos ✨",
    "Mi corazon es tuyo ❤️‍🩹",
    "Mi coshita hermosa 💝",
    "Hagamos que funcione 🥺",
    "Te amo musho mushito coshi 💗",
];

function createTextBubble() {
    const bubble = document.createElement("div");
    bubble.className = "text-bubble";
    bubble.innerText = messages[Math.floor(Math.random() * messages.length)];

    const maxLeft = window.innerWidth - 200;
    const maxTop = window.innerHeight - 60;  
    const left = Math.random() * maxLeft;
    const top = Math.random() * maxTop;

    bubble.style.position = "absolute";
    bubble.style.left = left + "px";
    bubble.style.top = top + "px";

    const container = document.getElementById("bubbles-text");
    container.appendChild(bubble);

}

    setTimeout(() => {
        const rect = bubble.getBoundingClientRect();

        if (rect.right > window.innerWidth) {
            const newLeft = window.innerWidth - rect.width - 10;
            bubble.style.left = `${newLeft}px`;
        }

        if (rect.bottom > window.innerHeight) {
            const newTop = window.innerHeight - rect.height - 10;
            bubble.style.top = `${newTop}px`;
        }

        if (rect.left < 0) {
            bubble.style.left = "10px";
        }

        if (rect.top < 0) {
            bubble.style.top = "10px";
        }
    }, 10);

    setTimeout(() => {
        bubble.remove();
    }, 8000);


setInterval(createTextBubble, 500);