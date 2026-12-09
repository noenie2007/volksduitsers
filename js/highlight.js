const regions = document.querySelectorAll('.region');
const map = document.querySelector('.map-container');

let index = 0;
let animationActive = true;
let timeoutIds = [];

/* --- Helpers --- */
function clearTimers() {
    timeoutIds.forEach(id => clearTimeout(id));
    timeoutIds = [];
}

/* --- Animatie per regio ---
   fade-in 4s, fade-out 4s, pauze 4s
*/
function pulseNext() {
    if (!animationActive) return;

    regions.forEach(r => r.classList.remove('pulse'));

    const current = regions[index];
    current.classList.add('pulse');

    // Volgende regio na 1.5s
    timeoutIds.push(setTimeout(() => {
        current.classList.remove('pulse');
        index = (index + 1) % regions.length;
        pulseNext();
    }, 1500));
}

/* --- Animatie control --- */
function stopAnimation() {
    animationActive = false;
    clearTimers();
    regions.forEach(r => r.classList.remove('pulse'));
}

function startAnimation() {
    if (animationActive) return;
    animationActive = true;
    pulseNext();
}

/* --- Events --- */
map.addEventListener('mouseenter', stopAnimation);
map.addEventListener('mouseleave', startAnimation);
map.addEventListener('touchstart', stopAnimation);
map.addEventListener('touchend', startAnimation);

/* --- Start animatie --- */
pulseNext();
