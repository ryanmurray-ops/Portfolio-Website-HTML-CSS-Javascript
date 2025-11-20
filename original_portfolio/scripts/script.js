// ===== TYPEWRITER EFFECT =====
const phrases = [
    "Hmm… Problem Solver?",
    "Maybe… Team Player?",
    "Quick Learner… I think?",
    "Creative Thinker… could be?",
    "Detail-Oriented… perhaps?",
    "Code Enthusiast… not sure yet?",
    "Here to Collaborate… yes!"
];


const typewriterPhrase = document.getElementById("typewriter");
let phraseIndex = 0;
let charIndex = 0;
let typingSpeed = 300;
let deletingSpeed = 100;
let pauseBetween = 2000;

function typewriterLoop() {
    const currentPhrase = phrases[phraseIndex];

    if(charIndex < currentPhrase.length) {
        typewriterPhrase.textContent += currentPhrase[charIndex];
        charIndex++;
        setTimeout(typewriterLoop, typingSpeed);
    } else {
        // After typing full phrase, wait then start deleting
        setTimeout(deleteText, pauseBetween)
    }
}

function deleteText() {
    const currentPhrase = phrases[phraseIndex];

    if(charIndex > 0) {
        typewriterPhrase.textContent = currentPhrase.slice(0, charIndex - 1);
        charIndex--;
        setTimeout(deleteText, deletingSpeed);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typewriterLoop, typingSpeed)
    }
}


window.addEventListener("load",  typewriterLoop);


// ===== AUTO SLIDER =====
let currentSlide = 1;
const totalSlides = 3;

function changeSlides() {
    currentSlide++;

    if(currentSlide > totalSlides) {
        currentSlide = 1;
    }
    document.getElementById(`slide${currentSlide}`).checked = true;
}

setInterval(changeSlides, 8000) // Change slide every 4 seconds
