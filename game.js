
// ========================================
// ELEMENTOS HTML
// ========================================

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

const overlay = document.querySelector("#overlay");
const hint = document.querySelector("#hint");

const photo = document.querySelector("#photo");
const heading = document.querySelector("#heading");
const message = document.querySelector("#message");

const closeButton = document.querySelector("#close");
const interactButton = document.querySelector("#interact");
const soundButton = document.querySelector("#sound");


// ========================================
// CONFIGURAÇÕES DO JOGO
// ========================================

const CONFIG = {
    larguraTela: 480,
    alturaTela: 320,

    larguraMapa: 960,
    alturaMapa: 1800,

    velocidade: 100,

    larguraCaminho: 76,
    distanciaInteracao: 40,

    totalMemorias: 5
};

ctx.imageSmoothingEnabled = false;


// ========================================
// ESTADO DO JOGO
// ========================================

let paused = true;
let finished = false;
let near = -1;
let lastTime = 0;

const visited = new Set();
const keys = new Set();


// ========================================
// PERSONAGEM PRINCIPAL
// ========================================

const player = {
    x: 180,
    y: 1700,

    direction: "up",
    walking: false
};


// ========================================
// CÂMERA
// ========================================

const camera = {
    x: 0,
    y: 0
};


// ========================================
// TRAJETO PRINCIPAL
// ========================================

// Cada coordenada representa um ponto
// do caminho percorrido pela personagem.

const route = [

    { x: 180, y: 1700 },

    { x: 180, y: 1600 },
    { x: 240, y: 1540 },
    { x: 430, y: 1540 },

    // Primeira lembrança
    { x: 650, y: 1540 },

    { x: 760, y: 1480 },
    { x: 780, y: 1370 },
    { x: 720, y: 1290 },

    // Segunda lembrança
    { x: 560, y: 1290 },

    { x: 340, y: 1290 },
    { x: 200, y: 1220 },
    { x: 180, y: 1110 },

    // Terceira lembrança
    { x: 260, y: 1000 },

    { x: 430, y: 960 },
    { x: 650, y: 960 },
    { x: 780, y: 870 },

    // Quarta lembrança
    { x: 780, y: 730 },

    { x: 690, y: 630 },
    { x: 480, y: 630 },
    { x: 260, y: 590 },

    // Quinta lembrança
    { x: 180, y: 470 },

    { x: 220, y: 350 },
    { x: 380, y: 280 },
    { x: 480, y: 200 },

    // Encontro final
    { x: 480, y: 120 }

];


// ========================================
// POSIÇÕES DAS LEMBRANÇAS
// ========================================

const spots = [

    {
        x: 650,
        y: 1540,
        routeIndex: 4
    },

    {
        x: 560,
        y: 1290,
        routeIndex: 8
    },

    {
        x: 260,
        y: 1000,
        routeIndex: 12
    },

    {
        x: 780,
        y: 730,
        routeIndex: 16
    },

    {
        x: 180,
        y: 470,
        routeIndex: 20
    },

    {
        x: 480,
        y: 120,
        routeIndex: 24
    }

];


// ========================================
// FUNÇÕES MATEMÁTICAS
// ========================================

function clamp(value, min, max) {

    return Math.max(
        min,
        Math.min(max, value)
    );

}


function distance(x1, y1, x2, y2) {

    return Math.hypot(
        x2 - x1,
        y2 - y1
    );

}


// ========================================
// DISTÂNCIA ATÉ UM SEGMENTO DO CAMINHO
// ========================================

function distanceToSegment(px, py, start, end) {

    const dx = end.x - start.x;
    const dy = end.y - start.y;

    const lengthSquared = (
        dx * dx + dy * dy
    );

    if (lengthSquared === 0) {

        return distance(
            px,
            py,
            start.x,
            start.y
        );

    }

    let t = (
        (px - start.x) * dx +
        (py - start.y) * dy
    ) / lengthSquared;

    t = clamp(t, 0, 1);

    const closestX = start.x + t * dx;
    const closestY = start.y + t * dy;

    return distance(
        px,
        py,
        closestX,
        closestY
    );

}


// ========================================
// VERIFICAR DISTÂNCIA ATÉ A TRILHA
// ========================================

function distanceToRoute(x, y, limit) {

    let minimum = Infinity;

    for (let i = 0; i < limit; i++) {

        const currentDistance = distanceToSegment(
            x,
            y,
            route[i],
            route[i + 1]
        );

        minimum = Math.min(
            minimum,
            currentDistance
        );

    }

    return minimum;

}


// ========================================
// PRÓXIMA REGIÃO DESBLOQUEADA
// ========================================

function getUnlockedRouteIndex() {

    const nextMemory = Math.min(
        visited.size,
        CONFIG.totalMemorias
    );

    return spots[nextMemory].routeIndex;

}


// ========================================
// VERIFICAR ÁREA CAMINHÁVEL
// ========================================

function canWalk(x, y) {

    if (
        x < 10 ||
        y < 10 ||
        x > CONFIG.larguraMapa - 10 ||
        y > CONFIG.alturaMapa - 10
    ) {

        return false;

    }

    const routeDistance = distanceToRoute(
        x,
        y,
        getUnlockedRouteIndex()
    );

    return routeDistance <= (
        CONFIG.larguraCaminho / 2 - 7
    );

}


// ========================================
// FUNÇÕES AUXILIARES DE DESENHO
// ========================================

function drawRect(x, y, width, height, color) {

    ctx.fillStyle = color;

    ctx.fillRect(
        Math.round(x),
        Math.round(y),
        width,
        height
    );

}


// ========================================
// GERADOR ALEATÓRIO DETERMINÍSTICO
// ========================================

// Mantém as árvores e flores sempre
// nas mesmas posições.

let seed = 20261212;

function random() {

    seed = (
        seed * 1664525 + 1013904223
    ) >>> 0;

    return seed / 4294967296;

}


// ========================================
// GERAR VEGETAÇÃO DO MAPA
// ========================================

const trees = [];
const flowers = [];
const grassDetails = [];

const flowerColors = [
    "#f1a8bb",
    "#f8df9a",
    "#e6d5ee",
    "#fff0d6"
];

function generateEnvironment() {

    const lastIndex = route.length - 1;

    // Detalhes da grama
    for (let i = 0; i < 3500; i++) {

        grassDetails.push({

            x: random() * CONFIG.larguraMapa,
            y: random() * CONFIG.alturaMapa

        });

    }

    // Árvores
    for (let i = 0; i < 500; i++) {

        const x = random() * CONFIG.larguraMapa;
        const y = random() * CONFIG.alturaMapa;

        const routeDistance = distanceToRoute(
            x,
            y,
            lastIndex
        );

        if (routeDistance > 68) {

            trees.push({ x, y });

        }

    }

    // Flores
    for (let i = 0; i < 1200; i++) {

        const x = random() * CONFIG.larguraMapa;
        const y = random() * CONFIG.alturaMapa;

        const routeDistance = distanceToRoute(
            x,
            y,
            lastIndex
        );

        if (
            routeDistance > 43 &&
            routeDistance < 100
        ) {

            flowers.push({

                x,
                y,

                color: flowerColors[
                    Math.floor(
                        random() * flowerColors.length
                    )
                ]

            });

        }

    }

}

generateEnvironment();


// ========================================
// VERIFICAR VISIBILIDADE NA CÂMERA
// ========================================

function isVisible(x, y, margin = 50) {

    return (

        x >= camera.x - margin &&

        x <= camera.x +
            CONFIG.larguraTela + margin &&

        y >= camera.y - margin &&

        y <= camera.y +
            CONFIG.alturaTela + margin

    );

}


// ========================================
// DESENHAR ÁRVORES
// ========================================

function drawTree(x, y) {

    // Sombra
    drawRect(
        x - 14,
        y + 9,
        28,
        8,
        "#789663"
    );

    // Tronco
    drawRect(
        x - 4,
        y,
        8,
        18,
        "#79553f"
    );

    // Folhagem escura
    drawRect(
        x - 18,
        y - 22,
        36,
        30,
        "#365e43"
    );

    // Folhagem intermediária
    drawRect(
        x - 14,
        y - 29,
        28,
        31,
        "#4c8053"
    );

    // Folhagem superior
    drawRect(
        x - 10,
        y - 32,
        20,
        23,
        "#63965e"
    );

    // Iluminação
    drawRect(
        x - 8,
        y - 28,
        12,
        9,
        "#85ad70"
    );

}


// ========================================
// DESENHAR FLORES
// ========================================

function drawFlower(x, y, color) {

    drawRect(
        x,
        y,
        2,
        7,
        "#537c50"
    );

    drawRect(
        x - 3,
        y - 3,
        8,
        6,
        color
    );

    drawRect(
        x,
        y - 1,
        2,
        2,
        "#f9e3a4"
    );

}


// ========================================
// DESENHAR PERSONAGENS
// ========================================

function drawPerson(
    x,
    y,
    other = false,
    walk = 0,
    direction = "down"
) {

    const hairColor = other
        ? "#483a31"
        : "#694538";

    const clothesColor = other
        ? "#6886a3"
        : "#bd7894";

    // Sombra
    drawRect(
        x - 8,
        y + 10,
        16,
        4,
        "#a38e6c"
    );

    // Cabelo
    drawRect(
        x - 7,
        y - 17,
        14,
        16,
        hairColor
    );

    // Rosto
    if (direction !== "up") {

        drawRect(
            x - 5,
            y - 11,
            10,
            9,
            "#efc4a0"
        );

        // Olhos
        drawRect(
            x - 3,
            y - 8,
            2,
            2,
            "#49382f"
        );

        drawRect(
            x + 2,
            y - 8,
            2,
            2,
            "#49382f"
        );

    }

    // Roupa
    drawRect(
        x - 7,
        y - 2,
        14,
        11,
        clothesColor
    );

    // Pernas
    drawRect(
        x - 5,
        y + 9,
        4,
        5 + walk,
        "#49434c"
    );

    drawRect(
        x + 1,
        y + 9,
        4,
        5 - walk,
        "#49434c"
    );

}


// ========================================
// DESENHAR GRAMA
// ========================================

function drawGrass() {

    drawRect(
        camera.x,
        camera.y,
        CONFIG.larguraTela,
        CONFIG.alturaTela,
        "#92b77d"
    );

    for (const detail of grassDetails) {

        if (!isVisible(detail.x, detail.y)) {
            continue;
        }

        drawRect(
            detail.x,
            detail.y,
            2,
            3,
            "#80a66d"
        );

    }

}


// ========================================
// DESENHAR CAMINHO SINUOSO
// ========================================

function traceRoute() {

    ctx.beginPath();

    ctx.moveTo(
        route[0].x,
        route[0].y
    );

    for (let i = 1; i < route.length; i++) {

        ctx.lineTo(
            route[i].x,
            route[i].y
        );

    }

    ctx.lineJoin = "round";
    ctx.lineCap = "round";

}


function drawPaths() {

    // Borda externa do caminho
    traceRoute();

    ctx.strokeStyle = "#bfa37b";

    ctx.lineWidth = (
        CONFIG.larguraCaminho + 10
    );

    ctx.stroke();

    // Interior do caminho
    traceRoute();

    ctx.strokeStyle = "#e6c99b";
    ctx.lineWidth = CONFIG.larguraCaminho;

    ctx.stroke();

}


// ========================================
// DESENHAR LAGO DO ENCONTRO FINAL
// ========================================

function drawLake() {

    ctx.beginPath();

    ctx.ellipse(
        720,
        150,
        140,
        105,
        0,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#6b9fab";

    ctx.fill();

    ctx.beginPath();

    ctx.ellipse(
        720,
        150,
        130,
        95,
        0,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#86bdc7";

    ctx.fill();

    // Reflexos na água
    for (let i = 0; i < 30; i++) {

        const x = 620 + (i * 37) % 200;
        const y = 90 + (i * 19) % 120;

        drawRect(
            x,
            y,
            12,
            2,
            "#afd6d8"
        );

    }

}


// ========================================
// DESENHAR BANCO
// ========================================

function drawBench(x, y) {

    // Encosto
    drawRect(
        x - 18,
        y - 9,
        36,
        8,
        "#8e6345"
    );

    // Assento
    drawRect(
        x - 18,
        y,
        36,
        8,
        "#bd9164"
    );

    // Pés
    drawRect(
        x - 14,
        y + 8,
        5,
        8,
        "#76533c"
    );

    drawRect(
        x + 9,
        y + 8,
        5,
        8,
        "#76533c"
    );

}


// ========================================
// DESENHAR VEGETAÇÃO
// ========================================

function drawVegetation() {

    for (const tree of trees) {

        if (isVisible(tree.x, tree.y)) {

            drawTree(
                tree.x,
                tree.y
            );

        }

    }

    for (const flower of flowers) {

        if (isVisible(flower.x, flower.y)) {

            drawFlower(
                flower.x,
                flower.y,
                flower.color
            );

        }

    }

}


// ========================================
// DESENHAR PLACAS DE MEMÓRIA
// ========================================

function drawMemorySpots() {

    for (let i = 0; i < CONFIG.totalMemorias; i++) {

        // Exibe apenas lembranças já visitadas
        // e a próxima lembrança disponível.

        if (i > visited.size) {
            continue;
        }

        const spot = spots[i];

        if (!isVisible(spot.x, spot.y)) {
            continue;
        }

        const boardColor = visited.has(i)
            ? "#f4ce78"
            : "#fff0d2";

        // Suporte
        drawRect(
            spot.x - 3,
            spot.y,
            6,
            18,
            "#78533d"
        );

        // Moldura
        drawRect(
            spot.x - 15,
            spot.y - 17,
            30,
            20,
            "#805b42"
        );

        // Interior
        drawRect(
            spot.x - 12,
            spot.y - 14,
            24,
            14,
            boardColor
        );

        // Número
        ctx.fillStyle = "#624737";
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";

        ctx.fillText(
            visited.has(i) ? "♥" : i + 1,
            spot.x,
            spot.y - 3
        );

    }

}


// ========================================
// DESENHAR INDICADOR DE INTERAÇÃO
// ========================================

function drawInteractionIndicator(time) {

    if (near < 0 || paused) {
        return;
    }

    const spot = spots[near];

    const floating = Math.sin(
        time / 200
    ) * 3;

    drawRect(
        spot.x - 10,
        spot.y - 38 + floating,
        20,
        15,
        "#fff0d6"
    );

    ctx.fillStyle = "#513d38";
    ctx.font = "bold 12px monospace";
    ctx.textAlign = "center";

    ctx.fillText(
        "E",
        spot.x,
        spot.y - 27 + floating
    );

}


// ========================================
// ATUALIZAR CÂMERA
// ========================================

function updateCamera(deltaTime) {

    const targetX = clamp(

        player.x - CONFIG.larguraTela / 2,

        0,

        CONFIG.larguraMapa -
            CONFIG.larguraTela

    );

    const targetY = clamp(

        player.y - CONFIG.alturaTela / 2,

        0,

        CONFIG.alturaMapa -
            CONFIG.alturaTela

    );

    // Suaviza o acompanhamento da câmera
    const smoothing = Math.min(
        deltaTime * 8,
        1
    );

    camera.x += (
        targetX - camera.x
    ) * smoothing;

    camera.y += (
        targetY - camera.y
    ) * smoothing;

}


// ========================================
// POSICIONAR CÂMERA IMEDIATAMENTE
// ========================================

function resetCamera() {

    camera.x = clamp(

        player.x - CONFIG.larguraTela / 2,

        0,

        CONFIG.larguraMapa -
            CONFIG.larguraTela

    );

    camera.y = clamp(

        player.y - CONFIG.alturaTela / 2,

        0,

        CONFIG.alturaMapa -
            CONFIG.alturaTela

    );

}

resetCamera();


// ========================================
// DESENHAR CENÁRIO COMPLETO
// ========================================

function draw(time) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.save();

    // Aplica a posição da câmera
    ctx.translate(
        -Math.round(camera.x),
        -Math.round(camera.y)
    );

    drawGrass();

    drawPaths();

    drawLake();

    drawVegetation();

    drawBench(570, 150);

    drawMemorySpots();

    // Exibe o personagem final somente
    // após encontrar todas as lembranças.

    if (visited.size === CONFIG.totalMemorias) {

        drawPerson(
            spots[5].x,
            spots[5].y,
            true,
            0,
            "down"
        );

    }

    // Animação de caminhada
    const animation = player.walking && !paused

        ? Math.round(
            Math.sin(time / 80) * 2
        )

        : 0;

    drawPerson(
        player.x,
        player.y,
        false,
        animation,
        player.direction
    );

    drawInteractionIndicator(time);

    ctx.restore();

}


// ========================================
// MOVIMENTAÇÃO DO PERSONAGEM
// ========================================

function updateMovement(deltaTime) {

    let dx = 0;
    let dy = 0;

    if (keys.has("left")) {
        dx -= 1;
    }

    if (keys.has("right")) {
        dx += 1;
    }

    if (keys.has("up")) {
        dy -= 1;
    }

    if (keys.has("down")) {
        dy += 1;
    }

    // Verifica se existe movimento
    player.walking = (
        dx !== 0 || dy !== 0
    );

    if (!player.walking) {
        return;
    }

    // Atualiza direção do personagem
    if (dy < 0) {

        player.direction = "up";

    } else if (dy > 0) {

        player.direction = "down";

    } else if (dx < 0) {

        player.direction = "left";

    } else if (dx > 0) {

        player.direction = "right";

    }

    // Normaliza movimento diagonal
    const length = Math.hypot(dx, dy) || 1;

    dx /= length;
    dy /= length;

    const nextX = player.x + (
        dx * CONFIG.velocidade * deltaTime
    );

    const nextY = player.y + (
        dy * CONFIG.velocidade * deltaTime
    );

    // Colisão horizontal
    if (canWalk(nextX, player.y)) {

        player.x = nextX;

    }

    // Colisão vertical
    if (canWalk(player.x, nextY)) {

        player.y = nextY;

    }

}


// ========================================
// DETECTAR LEMBRANÇAS PRÓXIMAS
// ========================================

function updateInteraction() {

    near = -1;

    for (let i = 0; i < spots.length; i++) {

        // Impede acesso a lembranças futuras
        if (i > visited.size) {
            continue;
        }

        const spot = spots[i];

        const currentDistance = distance(

            player.x,
            player.y,

            spot.x,
            spot.y

        );

        if (
            currentDistance <
            CONFIG.distanciaInteracao
        ) {

            near = i;

            break;

        }

    }

    if (near >= 0) {

        hint.textContent = (
            "Pressione E para interagir: " +
            MEMORIAS[near].titulo
        );

        return;

    }

    if (visited.size === CONFIG.totalMemorias) {

        hint.textContent = (
            "Continue pelo caminho. " +
            "Alguém está esperando por você."
        );

        return;

    }

    hint.textContent = (
        `${visited.size}/5 lembranças encontradas` +
        " · Continue pela trilha."
    );

}


// ========================================
// ABRIR LEMBRANÇA
// ========================================

function showMemory(index) {

    if (
        paused ||
        index < 0 ||
        index > visited.size ||
        index >= MEMORIAS.length
    ) {

        return;

    }

    paused = true;

    keys.clear();

    player.walking = false;

    const memory = MEMORIAS[index];

    if (index < CONFIG.totalMemorias) {

        visited.add(index);

    } else {

        finished = true;

    }

    heading.textContent = memory.titulo;

    message.textContent = memory.texto.trim();

    // Limpa fotografia anterior
    photo.hidden = true;

    photo.onload = null;
    photo.onerror = null;

    photo.removeAttribute("src");

    // Carrega fotografia
    if (memory.foto) {

        photo.onload = () => {

            photo.hidden = false;

        };

        photo.onerror = () => {

            photo.hidden = true;

        };

        photo.src = memory.foto;

    }

    closeButton.textContent = finished

        ? "Continua..."

        : "Continuar caminhada";

    overlay.style.display = "grid";

}


// ========================================
// REINICIAR JOGO
// ========================================

function resetGame() {

    visited.clear();

    keys.clear();

    player.x = route[0].x;
    player.y = route[0].y;

    player.direction = "up";
    player.walking = false;

    near = -1;
    finished = false;

    resetCamera();

}


// ========================================
// FECHAR JANELA
// ========================================

closeButton.addEventListener("click", () => {

    if (finished) {

        heading.textContent = "Continua...";

        message.textContent = (
            "Nossa história continua... ♡"
        );

        photo.hidden = true;

        closeButton.textContent = "Recomeçar";

        resetGame();

        return;

    }

    overlay.style.display = "none";

    paused = false;

});


// ========================================
// MAPEAMENTO DO TECLADO
// ========================================

const keyboardMap = {

    ArrowLeft: "left",
    a: "left",

    ArrowRight: "right",
    d: "right",

    ArrowUp: "up",
    w: "up",

    ArrowDown: "down",
    s: "down"

};


// ========================================
// TECLA PRESSIONADA
// ========================================

window.addEventListener("keydown", (event) => {

    const direction = (

        keyboardMap[event.key] ||

        keyboardMap[event.key.toLowerCase()]

    );

    if (direction) {

        event.preventDefault();

        if (!paused) {

            keys.add(direction);

        }

    }

    if (
        event.key.toLowerCase() === "e" &&
        !event.repeat
    ) {

        showMemory(near);

    }

});


// ========================================
// TECLA SOLTA
// ========================================

window.addEventListener("keyup", (event) => {

    const direction = (

        keyboardMap[event.key] ||

        keyboardMap[event.key.toLowerCase()]

    );

    keys.delete(direction);

});


// ========================================
// PERDA DE FOCO
// ========================================

window.addEventListener("blur", () => {

    keys.clear();

    player.walking = false;

});


// ========================================
// CONTROLES PARA CELULAR
// ========================================

const directionButtons = document.querySelectorAll(
    "[data-dir]"
);

directionButtons.forEach((button) => {

    button.addEventListener("pointerdown", (event) => {

        event.preventDefault();

        button.setPointerCapture(event.pointerId);

        if (!paused) {

            keys.add(button.dataset.dir);

        }

    });

    function releaseDirection() {

        keys.delete(button.dataset.dir);

    }

    button.addEventListener(
        "pointerup",
        releaseDirection
    );

    button.addEventListener(
        "pointercancel",
        releaseDirection
    );

    button.addEventListener(
        "lostpointercapture",
        releaseDirection
    );

});


// ========================================
// BOTÃO DE INTERAÇÃO
// ========================================

interactButton.addEventListener("click", () => {

    showMemory(near);

});


// ========================================
// SISTEMA DE ÁUDIO
// ========================================

let audioContext = null;
let musicTimer = null;
let noteIndex = 0;

const notes = [

    261.63,
    329.63,
    392.00,
    440.00,
    392.00,
    329.63,

    293.66,
    349.23,
    440.00,
    523.25,
    440.00,
    349.23

];


// ========================================
// REPRODUZIR NOTA MUSICAL
// ========================================

function playNote() {

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    const time = audioContext.currentTime;

    oscillator.type = "sine";

    oscillator.frequency.value = notes[
        noteIndex % notes.length
    ];

    noteIndex++;

    gain.gain.setValueAtTime(
        0,
        time
    );

    gain.gain.linearRampToValueAtTime(
        0.055,
        time + 0.08
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        time + 0.7
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(time + 0.75);

}


// ========================================
// ATIVAR OU DESATIVAR MÚSICA
// ========================================

soundButton.addEventListener("click", async () => {

    if (musicTimer !== null) {

        clearInterval(musicTimer);

        musicTimer = null;

        soundButton.textContent = "♫ Música: off";

        return;

    }

    const AudioContextClass = (

        window.AudioContext ||

        window.webkitAudioContext

    );

    if (!AudioContextClass) {

        return;

    }

    try {

        if (!audioContext) {

            audioContext = new AudioContextClass();

        }

        await audioContext.resume();

        noteIndex = 0;

        playNote();

        musicTimer = setInterval(
            playNote,
            620
        );

        soundButton.textContent = "♫ Música: on";

    } catch (error) {

        console.error(
            "Erro ao iniciar áudio:",
            error
        );

    }

});


// ========================================
// LOOP PRINCIPAL
// ========================================

function gameLoop(time) {

    const deltaTime = Math.min(

        (time - lastTime) / 1000,

        0.05

    );

    lastTime = time;

    if (!paused) {

        updateMovement(deltaTime);

        updateCamera(deltaTime);

        updateInteraction();

    }

    draw(time);

    requestAnimationFrame(gameLoop);

}


// ========================================
// INICIALIZAÇÃO DO JOGO
// ========================================

requestAnimationFrame(gameLoop);
