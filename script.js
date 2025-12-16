const forbiddenBtn = document.getElementById('forbidden-btn');
const bgNormal = document.getElementById('bg-normal');
const bgChaos = document.getElementById('bg-chaos');
const mainTitle = document.getElementById('main-title');
const body = document.body;

let isChaosMode = false;

const chaosTitles = [
    "DEMEMİŞTİM",
    "NEDEN TIKLADIN?",
    "GERİ DÖNÜŞ YOK",
    "HATA YAPTIN",
    "BİTTİ ARTIK",
    "KAÇAMAZSIN"
];

const cursorTypes = [
    'pointer',
    'not-allowed',
    'wait',
    'crosshair',
    'none'
];

forbiddenBtn.addEventListener('click', function () {
    if (!isChaosMode) {
        startChaos();
    }
});

function startChaos() {
    isChaosMode = true;

    bgNormal.classList.add('hidden');
    bgChaos.classList.remove('hidden');

    body.classList.add('chaos-active');

    forbiddenBtn.innerText = "YAKALA";
    forbiddenBtn.classList.add('runaway-btn');
    mainTitle.style.animation = 'none';

    runButtonAway();

    setInterval(moveTitleRandomly, 100);

    setInterval(glitchTitleText, 300);

    setInterval(randomizeCursor, 500);

    document.addEventListener('mousemove', function (e) {
        const btnRect = forbiddenBtn.getBoundingClientRect();
        const btnX = btnRect.left + btnRect.width / 2;
        const btnY = btnRect.top + btnRect.height / 2;

        const dist = Math.hypot(e.clientX - btnX, e.clientY - btnY);

        if (dist < 200) {
            runButtonAway();
        }
    });
}

function moveTitleRandomly() {
    const range = 50;
    const x = (Math.random() - 0.5) * range * 2;
    const y = (Math.random() - 0.5) * range * 2;
    const rot = (Math.random() - 0.5) * 10;

    mainTitle.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
}

function glitchTitleText() {
    const randText = chaosTitles[Math.floor(Math.random() * chaosTitles.length)];
    mainTitle.innerText = randText;

    const randColor = Math.random();
    if (randColor < 0.33) mainTitle.style.color = 'red';
    else if (randColor < 0.66) mainTitle.style.color = 'white';
    else mainTitle.style.color = 'black';
}

function randomizeCursor() {
    const randCursor = cursorTypes[Math.floor(Math.random() * cursorTypes.length)];
    body.style.cursor = randCursor;
    forbiddenBtn.style.cursor = randCursor;
}

function runButtonAway() {
    const maxWid = window.innerWidth - forbiddenBtn.offsetWidth;
    const maxHei = window.innerHeight - forbiddenBtn.offsetHeight;

    const newX = Math.random() * maxWid;
    const newY = Math.random() * maxHei;

    forbiddenBtn.style.left = newX + 'px';
    forbiddenBtn.style.top = newY + 'px';
}
