
// ============================================================
// NÓS DOIS — UMA AVENTURA SEM FIM
// CENÁRIOS E IDENTIDADE VISUAL
// ============================================================


// ============================================================
// PALETA DE CORES
// ============================================================

const PALETA = {
    grama: "#91b17b",
    gramaEscura: "#74965e",

    madeira: "#92684a",
    madeiraClara: "#c49a6c",
    madeiraEscura: "#624936",

    parede: "#e8d5b5",
    telhado: "#a96352",

    vidro: "#92bdc8",
    luz: "#ffe3a0",

    sombra: "#52674d"
};


// ============================================================
// FUNÇÕES AUXILIARES
// ============================================================

function pixel(x, y, w, h, color) {

    drawRect(x, y, w, h, color);

}


function polygon(points, color) {

    ctx.beginPath();

    ctx.moveTo(
        points[0][0],
        points[0][1]
    );

    for (let i = 1; i < points.length; i++) {

        ctx.lineTo(
            points[i][0],
            points[i][1]
        );

    }

    ctx.closePath();

    ctx.fillStyle = color;

    ctx.fill();

}


function circle(x, y, radius, color) {

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        radius,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = color;

    ctx.fill();

}


function drawLabel(x, y, text, size = 10) {

    ctx.font = `bold ${size}px monospace`;

    ctx.textAlign = "center";

    ctx.fillStyle = "#fff0d6";

    ctx.fillText(text, x, y);

}


// ============================================================
// ÁRVORES DETALHADAS
// ============================================================

function drawDetailedTree(x, y, pink = false) {

    const dark = pink
        ? "#a85f7c"
        : "#365e43";

    const medium = pink
        ? "#d58fa7"
        : "#528151";

    const light = pink
        ? "#efb6c5"
        : "#79a568";

    // Sombra
    pixel(x - 17, y + 12, 34, 7, "#71895d");

    // Tronco
    pixel(x - 5, y - 3, 10, 23, "#79553f");
    pixel(x - 2, y, 3, 17, "#ad8057");

    // Folhagem
    pixel(x - 12, y - 39, 24, 8, dark);
    pixel(x - 22, y - 31, 44, 28, dark);
    pixel(x - 16, y - 3, 32, 9, dark);

    pixel(x - 18, y - 29, 36, 22, medium);
    pixel(x - 11, y - 36, 22, 28, medium);

    pixel(x - 13, y - 28, 13, 10, light);
    pixel(x + 3, y - 32, 10, 8, light);
    pixel(x - 8, y - 15, 20, 6, light);

    // Detalhes
    pixel(x - 16, y - 12, 4, 4, light);
    pixel(x + 13, y - 19, 4, 4, light);

}


// ============================================================
// JANELAS
// ============================================================

function drawWindow(x, y, width = 24, height = 25) {

    // Moldura
    pixel(
        x - 3,
        y - 3,
        width + 6,
        height + 6,
        "#755744"
    );

    // Vidro iluminado
    pixel(x, y, width, height, "#ffe3a0");

    // Reflexo
    pixel(x + 3, y + 3, 5, height - 6, "#fff0c8");

    // Divisórias
    pixel(
        x + width / 2 - 1,
        y,
        3,
        height,
        "#936f50"
    );

    pixel(
        x,
        y + height / 2 - 1,
        width,
        3,
        "#936f50"
    );

    // Peitoril
    pixel(
        x - 5,
        y + height,
        width + 10,
        4,
        "#b58d66"
    );

}


// ============================================================
// PORTAS
// ============================================================

function drawDoor(x, y, width = 26, height = 42) {

    pixel(x - 3, y - 3, width + 6, height + 3, "#634936");

    pixel(x, y, width, height, "#9a7050");

    pixel(x + 4, y + 4, width - 8, height - 8, "#ad805b");

    pixel(x + width - 7, y + height / 2, 3, 4, "#e8c278");

    pixel(x - 4, y + height, width + 8, 5, "#a69b8b");

}


// ============================================================
// CASAS EM PIXEL ART
// ============================================================

function drawHouse(x, y, options = {}) {

    const width = options.width || 120;
    const height = options.height || 78;

    const wall = options.wall || "#e6cfaa";
    const roof = options.roof || "#a96352";

    // Sombra da construção
    pixel(
        x + 10,
        y + height + 8,
        width + 10,
        12,
        "#71875e"
    );

    // Parede
    pixel(x, y, width, height, wall);

    // Base
    pixel(x, y + height - 7, width, 7, "#aa937a");

    // Telhado
    polygon(
        [
            [x - 12, y + 8],
            [x + width / 2, y - 46],
            [x + width + 12, y + 8]
        ],
        roof
    );

    // Textura do telhado
    ctx.save();

    ctx.beginPath();

    ctx.moveTo(x - 12, y + 8);

    ctx.lineTo(x + width / 2, y - 46);

    ctx.lineTo(x + width + 12, y + 8);

    ctx.closePath();

    ctx.clip();

    for (let row = 0; row < 7; row++) {

        pixel(
            x - 12,
            y - 43 + row * 8,
            width + 24,
            2,
            "#00000018"
        );

        for (let col = 0; col < 12; col++) {

            pixel(
                x + col * 14 + (row % 2) * 7,
                y - 43 + row * 8,
                2,
                7,
                "#00000015"
            );

        }

    }

    ctx.restore();

    // Acabamento do telhado
    pixel(x - 12, y + 5, width + 24, 6, "#704c3e");

    // Chaminé
    pixel(x + width - 30, y - 40, 13, 27, "#936b58");

    pixel(x + width - 33, y - 43, 19, 5, "#795443");

    // Janelas
    drawWindow(x + 12, y + 23);

    drawWindow(x + width - 36, y + 23);

    // Porta
    drawDoor(
        x + width / 2 - 13,
        y + height - 42
    );

}


// ============================================================
// CAIXAS DE MUDANÇA
// ============================================================

function drawBox(x, y, size = 20) {

    pixel(x + 3, y + 3, size, size, "#776c50");

    pixel(x, y, size, size, "#b88b57");

    pixel(x, y, size, 5, "#d4ad75");

    pixel(
        x + size / 2 - 3,
        y,
        6,
        size,
        "#e5c491"
    );

    pixel(x + 3, y + size - 7, 6, 4, "#785b40");

}


// ============================================================
// VASOS DE FLORES
// ============================================================

function drawFlowerPot(x, y, color = "#e9a0b7") {

    pixel(x - 8, y, 16, 5, "#ac7356");

    pixel(x - 6, y + 5, 12, 10, "#bf8665");

    pixel(x - 4, y - 12, 3, 12, "#4f7b4c");

    pixel(x + 3, y - 9, 3, 9, "#4f7b4c");

    pixel(x - 8, y - 15, 9, 7, color);

    pixel(x + 1, y - 12, 9, 7, color);

}


// ============================================================
// LANTERNAS
// ============================================================

function drawLantern(x, y) {

    // Poste
    pixel(x - 2, y - 22, 4, 37, "#665849");

    // Base
    pixel(x - 7, y + 12, 14, 4, "#665849");

    // Lanterna
    pixel(x - 8, y - 38, 16, 17, "#51483d");

    pixel(x - 5, y - 35, 10, 11, "#ffe3a0");

    pixel(x - 10, y - 41, 20, 4, "#51483d");

    pixel(x - 10, y - 21, 20, 4, "#51483d");

}


// ============================================================
// ENERGÉTICO DE MANGA
// ============================================================

function drawEnergyDrink(x, y) {

    pixel(x - 4, y - 8, 8, 17, "#e5a63c");

    pixel(x - 4, y - 9, 8, 3, "#c4c8c8");

    pixel(x - 4, y + 7, 8, 2, "#c4c8c8");

    pixel(x - 2, y - 5, 4, 8, "#f9da67");

    pixel(x + 1, y - 2, 2, 4, "#62984b");

}


// ============================================================
// MERCADINHO
// ============================================================

function drawMarket(x, y) {

    // Fachada
    pixel(x + 8, y + 8, 180, 100, "#71875e");

    pixel(x, y, 180, 100, "#e6d4b2");

    // Telhado
    pixel(x - 8, y - 22, 196, 26, "#a96552");

    pixel(x - 8, y - 25, 196, 5, "#c3836b");

    // Placa
    pixel(x + 25, y + 8, 130, 22, "#50704e");

    drawLabel(
        x + 90,
        y + 23,
        "MERCADINHO",
        12
    );

    // Toldo listrado
    for (let i = 0; i < 12; i++) {

        const color = i % 2 === 0
            ? "#c77368"
            : "#f2e0bd";

        pixel(
            x + i * 15,
            y + 36,
            15,
            18,
            color
        );

    }

    // Vitrines
    drawWindow(x + 15, y + 62, 42, 28);

    drawWindow(x + 123, y + 62, 42, 28);

    // Entrada
    drawDoor(x + 75, y + 58, 30, 42);

    // Caixas de frutas
    drawBox(x + 10, y + 110, 24);

    drawBox(x + 38, y + 110, 24);

    for (let i = 0; i < 4; i++) {

        circle(
            x + 15 + (i % 2) * 10,
            y + 115 + Math.floor(i / 2) * 9,
            4,
            "#e4a63c"
        );

        circle(
            x + 43 + (i % 2) * 10,
            y + 115 + Math.floor(i / 2) * 9,
            4,
            "#92a94e"
        );

    }

    drawEnergyDrink(x + 80, y + 115);

    drawFlowerPot(x + 172, y + 110);

}


// ============================================================
// REFERÊNCIA MARVEL — MARTELO
// ============================================================

function drawHammer(x, y) {

    pixel(x - 3, y, 6, 22, "#815b40");

    pixel(x - 4, y + 20, 8, 4, "#51473e");

    pixel(x - 13, y - 12, 26, 15, "#84949d");

    pixel(x - 10, y - 10, 20, 4, "#b7c3c9");

    pixel(x - 13, y, 26, 3, "#63757f");

}


// ============================================================
// REFERÊNCIA MARVEL — ESCUDO
// ============================================================

function drawShield(x, y) {

    circle(x, y, 14, "#b34f50");

    circle(x, y, 11, "#e5dfcf");

    circle(x, y, 8, "#b34f50");

    circle(x, y, 5, "#56799b");

    // Estrela central
    polygon(
        [
            [x, y - 4],
            [x + 1, y - 1],
            [x + 4, y - 1],
            [x + 2, y + 1],
            [x + 3, y + 4],
            [x, y + 2],
            [x - 3, y + 4],
            [x - 2, y + 1],
            [x - 4, y - 1],
            [x - 1, y - 1]
        ],
        "#ffffff"
    );

}


// ============================================================
// CINEMA
// ============================================================

function drawCinema(x, y, time) {

    pixel(x + 8, y + 8, 190, 100, "#71875e");

    pixel(x, y, 190, 100, "#b9a7b5");

    // Telhado
    pixel(x - 8, y - 18, 206, 22, "#66546d");

    // Letreiro
    pixel(x + 22, y + 8, 146, 25, "#514454");

    drawLabel(
        x + 95,
        y + 25,
        "CINEMA",
        16
    );

    // Luzes do letreiro
    for (let i = 0; i < 15; i++) {

        const active = (
            i + Math.floor(time / 350)
        ) % 3 !== 0;

        pixel(
            x + 25 + i * 10,
            y + 5,
            4,
            4,
            active ? "#ffe5a1" : "#b19b78"
        );

    }

    // Cartazes
    pixel(x + 15, y + 46, 34, 42, "#594c5c");

    pixel(x + 18, y + 49, 28, 36, "#657c9c");

    drawHammer(x + 32, y + 64);

    pixel(x + 141, y + 46, 34, 42, "#594c5c");

    pixel(x + 144, y + 49, 28, 36, "#dac7ac");

    drawShield(x + 158, y + 66);

    // Entrada
    pixel(x + 66, y + 44, 58, 56, "#65505d");

    pixel(x + 71, y + 49, 23, 51, "#91b0bd");

    pixel(x + 97, y + 49, 22, 51, "#91b0bd");

    // Tapete
    pixel(x + 64, y + 100, 62, 20, "#ae6470");

}


// ============================================================
// RESTAURANTE
// ============================================================

function drawRestaurant(x, y) {

    pixel(x, y, 100, 65, "#e5c7a1");

    pixel(x - 5, y - 15, 110, 18, "#9a684f");

    pixel(x + 10, y + 8, 80, 15, "#745844");

    drawLabel(x + 50, y + 19, "BISTRÔ", 10);

    drawWindow(x + 8, y + 32, 22, 24);

    drawDoor(x + 40, y + 30, 23, 35);

    drawWindow(x + 72, y + 32, 20, 24);

    // Mesa externa
    circle(x + 20, y + 87, 12, "#815e43");

    circle(x + 20, y + 84, 12, "#c6a076");

    pixel(x + 17, y + 80, 6, 6, "#f4dfbc");

    // Cadeiras
    pixel(x, y + 78, 7, 12, "#90694d");

    pixel(x + 34, y + 78, 7, 12, "#90694d");

}


// ============================================================
// MILKSHAKE DE CHOCOMENTA
// ============================================================

function drawMilkshake(x, y) {

    polygon(
        [
            [x - 8, y - 12],
            [x + 8, y - 12],
            [x + 5, y + 10],
            [x - 5, y + 10]
        ],
        "#b3d8b4"
    );

    pixel(x - 9, y - 14, 18, 4, "#f4e8d4");

    pixel(x - 1, y - 23, 3, 12, "#e6a3b2");

    pixel(x - 4, y - 6, 3, 3, "#775442");

    pixel(x + 2, y, 3, 3, "#775442");

}


// ============================================================
// TELEFONE PRETO
// ============================================================

function drawBlackPhone(x, y) {

    pixel(x - 12, y - 4, 24, 15, "#343339");

    pixel(x - 10, y - 9, 20, 5, "#222229");

    pixel(x - 13, y - 6, 6, 8, "#222229");

    pixel(x + 7, y - 6, 6, 8, "#222229");

    circle(x, y + 3, 5, "#68666b");

    circle(x, y + 3, 2, "#29292d");

}


// ============================================================
// CARRO
// ============================================================

function drawCar(x, y, color = "#d5d9d8") {

    // Sombra
    pixel(x + 3, y + 5, 60, 27, "#758367");

    // Rodas
    pixel(x + 8, y - 3, 12, 7, "#38383c");

    pixel(x + 40, y - 3, 12, 7, "#38383c");

    pixel(x + 8, y + 23, 12, 7, "#38383c");

    pixel(x + 40, y + 23, 12, 7, "#38383c");

    // Carroceria
    pixel(x, y, 60, 26, color);

    pixel(x + 5, y + 3, 50, 20, "#edf0e8");

    // Vidros
    pixel(x + 14, y + 3, 10, 20, "#7899a6");

    pixel(x + 37, y + 3, 10, 20, "#7899a6");

    // Teto
    pixel(x + 24, y + 4, 13, 18, color);

    // Faróis
    pixel(x + 56, y + 3, 4, 6, "#ffe8aa");

    pixel(x + 56, y + 17, 4, 6, "#ffe8aa");

    // Lanternas traseiras
    pixel(x, y + 3, 3, 6, "#bc5555");

    pixel(x, y + 17, 3, 6, "#bc5555");

}


// ============================================================
// MOTO
// ============================================================

function drawMotorcycle(x, y) {

    // Pneus
    circle(x - 15, y + 5, 9, "#35373b");

    circle(x + 17, y + 5, 9, "#35373b");

    // Rodas
    circle(x - 15, y + 5, 4, "#a3a8aa");

    circle(x + 17, y + 5, 4, "#a3a8aa");

    // Chassi
    pixel(x - 15, y, 32, 4, "#777c80");

    // Motor
    pixel(x - 5, y - 2, 13, 11, "#666b70");

    // Tanque
    pixel(x + 1, y - 12, 17, 10, "#ad5353");

    // Banco
    pixel(x - 15, y - 10, 16, 5, "#34343a");

    // Guidão
    pixel(x + 15, y - 19, 3, 13, "#777c80");

    pixel(x + 11, y - 20, 10, 3, "#34343a");

    // Farol
    pixel(x + 19, y - 12, 5, 7, "#ffe2a0");

}


// ============================================================
// LIVROS
// ============================================================

function drawBooks(x, y) {

    pixel(x, y, 24, 7, "#668ca5");

    pixel(x + 2, y + 2, 20, 3, "#f4e8d3");

    pixel(x + 3, y - 7, 24, 7, "#ae777b");

    pixel(x + 5, y - 5, 20, 3, "#f4e8d3");

    pixel(x - 2, y - 14, 24, 7, "#7b9a69");

    pixel(x, y - 12, 20, 3, "#f4e8d3");

}


// ============================================================
// MESA COM DOCES
// ============================================================

function drawDessertTable(x, y) {

    pixel(x - 20, y, 40, 8, "#b38a60");

    pixel(x - 17, y + 8, 5, 13, "#78583f");

    pixel(x + 12, y + 8, 5, 13, "#78583f");

    // Prato
    pixel(x - 15, y - 3, 30, 5, "#f0e8da");

    // Doces
    for (let i = 0; i < 4; i++) {

        circle(
            x - 10 + i * 7,
            y - 6,
            4,
            "#80533f"
        );

        pixel(
            x - 11 + i * 7,
            y - 8,
            2,
            2,
            "#c69a78"
        );

    }

}


// ============================================================
// HARRY POTTER — CORUJA
// ============================================================

function drawOwl(x, y) {

    pixel(x - 7, y - 10, 14, 17, "#eee9df");

    pixel(x - 9, y - 14, 18, 11, "#f8f5ed");

    pixel(x - 10, y - 9, 5, 13, "#c9c8c1");

    pixel(x + 5, y - 9, 5, 13, "#c9c8c1");

    // Olhos
    circle(x - 4, y - 9, 3, "#d9b25d");

    circle(x + 4, y - 9, 3, "#d9b25d");

    pixel(x - 5, y - 10, 2, 2, "#373438");

    pixel(x + 3, y - 10, 2, 2, "#373438");

    // Bico
    pixel(x - 1, y - 5, 3, 3, "#b68b43");

    // Pés
    pixel(x - 5, y + 7, 3, 3, "#a48b65");

    pixel(x + 2, y + 7, 3, 3, "#a48b65");

}


// ============================================================
// HARRY POTTER — CARTA LACRADA
// ============================================================

function drawLetter(x, y) {

    pixel(x, y, 22, 15, "#e6d4ae");

    polygon(
        [
            [x, y],
            [x + 11, y + 8],
            [x + 22, y]
        ],
        "#c6b48d"
    );

    circle(x + 11, y + 8, 3, "#a74b4c");

}


// ============================================================
// HARRY POTTER — CACHECOL
// ============================================================

function drawScarf(x, y) {

    for (let i = 0; i < 6; i++) {

        pixel(
            x + i * 5,
            y,
            5,
            8,
            i % 2 === 0 ? "#9e454a" : "#dcb65e"
        );

    }

    pixel(x + 23, y + 8, 7, 13, "#9e454a");

    pixel(x + 23, y + 13, 7, 4, "#dcb65e");

}


// ============================================================
// ONE PIECE — CHAPÉU DE PALHA
// ============================================================

function drawStrawHat(x, y) {

    pixel(x - 17, y, 34, 6, "#ad8c49");

    pixel(x - 15, y - 3, 30, 7, "#e3c47a");

    pixel(x - 9, y - 13, 18, 13, "#e8cd8a");

    pixel(x - 9, y - 4, 18, 4, "#b64e50");

    pixel(x - 5, y - 11, 9, 2, "#f5e0a4");

}


// ============================================================
// BARRIL DE MADEIRA
// ============================================================

function drawBarrel(x, y) {

    pixel(x - 12, y - 13, 24, 27, "#79563d");

    pixel(x - 10, y - 11, 20, 23, "#b28657");

    pixel(x - 5, y - 11, 2, 23, "#89613f");

    pixel(x + 4, y - 11, 2, 23, "#89613f");

    pixel(x - 12, y - 8, 24, 4, "#686763");

    pixel(x - 12, y + 6, 24, 4, "#686763");

}


// ============================================================
// THE BIG BANG THEORY — SÍMBOLO DE ÁTOMO
// ============================================================

function drawAtom(x, y) {

    ctx.save();

    ctx.translate(x, y);

    ctx.strokeStyle = "#8ac8ce";

    ctx.lineWidth = 2;

    for (let i = 0; i < 3; i++) {

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            15,
            6,
            i * Math.PI / 3,
            0,
            Math.PI * 2
        );

        ctx.stroke();

    }

    circle(0, 0, 3, "#f2d78e");

    ctx.restore();

}


// ============================================================
// THE BIG BANG THEORY — SOFÁ
// ============================================================

function drawSofa(x, y) {

    // Encosto
    pixel(x, y, 65, 18, "#987659");

    pixel(x + 4, y + 4, 57, 12, "#b89574");

    // Assentos
    for (let i = 0; i < 3; i++) {

        pixel(
            x + 5 + i * 19,
            y + 17,
            17,
            13,
            "#c3a080"
        );

    }

    // Braços
    pixel(x - 3, y + 12, 9, 22, "#9c795c");

    pixel(x + 59, y + 12, 9, 22, "#9c795c");

    // Base
    pixel(x, y + 30, 65, 6, "#795b46");

    // Almofada do lugar reservado
    pixel(x + 8, y + 7, 12, 10, "#809ca5");

}


// ============================================================
// SHREK — CEBOLAS
// ============================================================

function drawOnion(x, y) {

    pixel(x - 1, y - 11, 3, 7, "#739253");

    pixel(x - 5, y - 5, 10, 4, "#e4cfac");

    pixel(x - 8, y - 1, 16, 9, "#e8d7b6");

    pixel(x - 5, y + 8, 10, 3, "#bfa785");

    pixel(x - 3, y, 2, 7, "#c7b18e");

    pixel(x + 3, y, 2, 7, "#c7b18e");

}


// ============================================================
// SHREK — PLACA DO PÂNTANO
// ============================================================

function drawSwampSign(x, y) {

    pixel(x - 3, y, 6, 32, "#79543a");

    pixel(x - 35, y - 15, 70, 26, "#76543c");

    pixel(x - 32, y - 12, 64, 20, "#aa8055");

    drawLabel(x, y - 3, "MEU", 8);

    drawLabel(x, y + 6, "PÂNTANO", 8);

}


// ============================================================
// SHREK — CABANA
// ============================================================

function drawSwampHut(x, y) {

    // Área de vegetação úmida
    ctx.beginPath();

    ctx.ellipse(
        x + 45,
        y + 45,
        100,
        62,
        0,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#778b59";

    ctx.fill();

    // Pequena cabana
    drawHouse(
        x,
        y,
        {
            width: 95,
            height: 65,
            wall: "#a28a65",
            roof: "#65784a"
        }
    );

    // Trepadeiras
    for (let i = 0; i < 8; i++) {

        pixel(
            x + 3 + (i % 2) * 4,
            y + i * 6,
            5,
            8,
            "#607e47"
        );

    }

    // Cebolas
    drawOnion(x + 10, y + 78);

    drawOnion(x + 30, y + 83);

    drawOnion(x + 50, y + 76);

}


// ============================================================
// PÁSSAROS AZUIS — RIO
// ============================================================

function drawBlueBird(x, y, other = false) {

    const color = other
        ? "#568eaa"
        : "#387ca7";

    pixel(x - 6, y - 7, 12, 15, color);

    pixel(x - 5, y - 12, 11, 9, color);

    pixel(x - 8, y - 4, 6, 11, "#285f91");

    pixel(x + 2, y + 7, 4, 11, "#285f91");

    pixel(x + 3, y - 9, 4, 4, "#f3eee2");

    pixel(x + 5, y - 8, 2, 2, "#31343a");

    pixel(x + 6, y - 5, 5, 4, "#bba06a");

}


// ============================================================
// CORAÇÕES EM PIXEL ART
// ============================================================

function drawPixelHeart(x, y, color = "#e9a0b7") {

    pixel(x - 6, y - 5, 5, 4, color);

    pixel(x + 1, y - 5, 5, 4, color);

    pixel(x - 7, y - 1, 14, 4, color);

    pixel(x - 5, y + 3, 10, 3, color);

    pixel(x - 3, y + 6, 6, 2, color);

    pixel(x - 1, y + 8, 2, 2, color);

}


// ============================================================
// REGIÃO 1 — ONDE TUDO COMEÇOU
// ============================================================

function drawChapterOne() {

    // Mercadinho próximo à primeira placa
    drawMarket(440, 1640);

    drawFlowerPot(680, 1605);

    drawFlowerPot(710, 1610);

    // Referências de Harry Potter
    drawDetailedTree(95, 1630);

    drawOwl(95, 1590);

    drawLetter(260, 1595);

    drawScarf(300, 1598);

    drawLantern(380, 1490);

}


// ============================================================
// REGIÃO 2 — O PRIMEIRO ENCONTRO
// ============================================================

function drawChapterTwo(time) {

    // Cinema
    drawCinema(465, 1115, time);

    // Restaurante
    drawRestaurant(800, 1190);

    // Referência Marvel
    drawShield(675, 1230);

    drawLantern(510, 1350);

    drawLantern(700, 1350);

    drawFlowerPot(460, 1350);

    drawFlowerPot(740, 1235);

}


// ============================================================
// REGIÃO 3 — O PRIMEIRO BEIJO
// ============================================================

function drawChapterThree(time) {

    drawHouse(
        65,
        875,
        {
            width: 120,
            height: 78,
            wall: "#dfc4a7",
            roof: "#946454"
        }
    );

    // Carro
    drawCar(55, 1050);

    // Objetos da lembrança
    drawMilkshake(320, 1050);

    drawBlackPhone(350, 1060);

    // Referência One Piece
    drawBarrel(375, 900);

    drawStrawHat(375, 880);

    // Corações flutuantes
    for (let i = 0; i < 3; i++) {

        const offset = Math.sin(
            time / 500 + i
        ) * 5;

        drawPixelHeart(
            220 + i * 20,
            950 + offset,
            "#edb0c1"
        );

    }

    drawLantern(320, 940);

}


// ============================================================
// REGIÃO 4 — A MUDANÇA
// ============================================================

function drawChapterFour() {

    drawHouse(
        535,
        735,
        {
            width: 140,
            height: 85,
            wall: "#e5d3ae",
            roof: "#a16c54"
        }
    );

    // Caixas de mudança
    drawBox(545, 840, 24);

    drawBox(575, 845, 19);

    drawBox(602, 838, 27);

    drawFlowerPot(640, 840);

    drawFlowerPot(670, 840);

    // Referências de The Big Bang Theory
    drawSofa(470, 850);

    drawAtom(505, 825);

    drawLantern(720, 760);

}


// ============================================================
// REGIÃO 5 — NOSSAS CONQUISTAS
// ============================================================

function drawChapterFive(time) {

    drawHouse(
        290,
        390,
        {
            width: 150,
            height: 90,
            wall: "#e9d7b6",
            roof: "#9d6d59"
        }
    );

    // Conquistas do casal
    drawMotorcycle(310, 520);

    drawBooks(360, 515);

    drawDessertTable(420, 520);

    drawFlowerPot(290, 490);

    drawFlowerPot(435, 490);

    // Pássaros do filme Rio
    const birdOffset = Math.sin(time / 600) * 3;

    drawBlueBird(130, 410 + birdOffset);

    drawBlueBird(155, 410 - birdOffset, true);

    drawLantern(245, 455);

}


// ============================================================
// REGIÃO ESPECIAL — O PÂNTANO
// ============================================================

function drawShrekArea() {

    drawSwampHut(45, 240);

    drawSwampSign(130, 350);

    drawDetailedTree(35, 220);

    drawDetailedTree(160, 220);

    drawDetailedTree(45, 365);

    // Mais algumas cebolas
    drawOnion(90, 365);

    drawOnion(110, 375);

}


// ============================================================
// ÁGUA ANIMADA
// ============================================================

function drawAnimatedLake(time) {

    ctx.save();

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

    ctx.fillStyle = "#4e7889";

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

    ctx.fillStyle = "#6b9fad";

    ctx.fill();

    ctx.clip();

    // Ondulações
    for (let i = 0; i < 45; i++) {

        const x = 590 + (i * 37) % 260;

        const y = 55 + (i * 19) % 190;

        const movement = Math.sin(
            time / 900 + i
        ) * 5;

        pixel(
            x + movement,
            y,
            8 + i % 12,
            2,
            "#9dc4ca"
        );

    }

    // Reflexo da lua
    for (let i = 0; i < 9; i++) {

        const width = 24 + Math.sin(i) * 12;

        const offset = Math.sin(
            time / 700 + i
        ) * 4;

        pixel(
            720 - width / 2 + offset,
            90 + i * 12,
            width,
            3,
            "#e5ddaf"
        );

    }

    ctx.restore();

}


// ============================================================
// REGIÃO FINAL — NOSSO FUTURO
// ============================================================

function drawFinalArea(time) {

    drawAnimatedLake(time);

    // Árvore especial
    drawDetailedTree(365, 100, true);

    drawDetailedTree(340, 135, true);

    drawDetailedTree(400, 65, true);

    // Banco próximo ao lago
    drawBench(565, 150);

    drawFlowerPot(540, 170, "#efb6c5");

    drawFlowerPot(590, 170, "#efb6c5");

    // Lanternas
    drawLantern(430, 175);

    drawLantern(540, 75);

    // Coração decorativo
    drawPixelHeart(
        480,
        65 + Math.sin(time / 500) * 4,
        "#f2b6c7"
    );

}


// ============================================================
// VAGA-LUMES E PARTÍCULAS
// ============================================================

function drawFireflies(time) {

    for (let i = 0; i < 35; i++) {

        const x = 300 + (i * 67) % 550;

        const y = 30 + (i * 43) % 340;

        const moveX = Math.sin(
            time / 1300 + i
        ) * 14;

        const moveY = Math.cos(
            time / 1600 + i
        ) * 9;

        const alpha = (
            Math.sin(time / 450 + i) + 1
        ) / 2;

        ctx.globalAlpha = alpha * 0.2;

        circle(
            x + moveX,
            y + moveY,
            6,
            "#ffe3a0"
        );

        ctx.globalAlpha = alpha;

        pixel(
            x + moveX,
            y + moveY,
            2,
            2,
            "#fff1b5"
        );

    }

    ctx.globalAlpha = 1;

}


// ============================================================
// BORBOLETAS ANIMADAS
// ============================================================

function drawButterflies(time) {

    for (let i = 0; i < 12; i++) {

        const x = 250 + (i * 83) % 500;

        const y = 1000 + (i * 57) % 650;

        const moveX = Math.sin(
            time / 1200 + i
        ) * 20;

        const moveY = Math.cos(
            time / 900 + i
        ) * 12;

        const wing = Math.max(
            1,
            Math.round(
                Math.abs(Math.sin(time / 100)) * 4
            )
        );

        pixel(
            x + moveX - wing,
            y + moveY,
            wing,
            4,
            "#efb1c2"
        );

        pixel(
            x + moveX + 1,
            y + moveY,
            wing,
            4,
            "#efb1c2"
        );

        pixel(
            x + moveX,
            y + moveY,
            1,
            5,
            "#74564a"
        );

    }

}


// ============================================================
// ILUMINAÇÃO PROGRESSIVA
// ============================================================

function drawLighting() {

    // Quanto mais avança, mais escuro fica.
    const progress = clamp(
        (1700 - player.y) / 1580,
        0,
        1
    );

    // Luz quente do entardecer
    if (progress > 0.15 && progress < 0.75) {

        const warmth = Math.sin(
            progress * Math.PI
        ) * 0.12;

        ctx.fillStyle = `rgba(234, 155, 91, ${warmth})`;

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

    // Escurecimento gradual
    const darkness = Math.max(
        0,
        (progress - 0.45) / 0.55
    ) * 0.32;

    ctx.fillStyle = `rgba(28, 35, 77, ${darkness})`;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}


// ============================================================
// VEGETAÇÃO APRIMORADA
// ============================================================


// ============================================================
// CONFIGURAÇÕES DA VEGETAÇÃO
// ============================================================

const VEGETATION_CONFIG = {

    // Espaço adicional ao redor das construções
    margemConstrucoes: 18,

    // Distância mínima entre as árvores
    distanciaEntreArvores: 48,

    // Distância mínima entre árvores e caminho
    distanciaDoCaminho: 75,

    // Dimensões máximas das árvores
    larguraArvore: 44,
    alturaCopa: 39,
    alturaTronco: 20

};


// ============================================================
// ÁREAS PROTEGIDAS DO CENÁRIO
// ============================================================

const PROTECTED_AREAS = [

    // CAPÍTULO 1 — Mercadinho
    {
        nome: "Mercadinho",
        x: 425,
        y: 1610,
        width: 225,
        height: 175
    },

    // Referências de Harry Potter
    {
        nome: "Harry Potter",
        x: 65,
        y: 1550,
        width: 65,
        height: 105
    },

    {
        nome: "Carta e cachecol",
        x: 245,
        y: 1580,
        width: 100,
        height: 45
    },

    // CAPÍTULO 2 — Cinema
    {
        nome: "Cinema",
        x: 450,
        y: 1090,
        width: 225,
        height: 155
    },

    // Restaurante
    {
        nome: "Restaurante",
        x: 785,
        y: 1165,
        width: 130,
        height: 140
    },

    // CAPÍTULO 3 — Casa do primeiro beijo
    {
        nome: "Primeiro beijo",
        x: 45,
        y: 820,
        width: 160,
        height: 155
    },

    // Carro estacionado
    {
        nome: "Carro",
        x: 40,
        y: 1035,
        width: 90,
        height: 60
    },

    // Milkshake e telefone
    {
        nome: "Milkshake e telefone",
        x: 300,
        y: 1020,
        width: 75,
        height: 65
    },

    // Referência de One Piece
    {
        nome: "One Piece",
        x: 350,
        y: 855,
        width: 50,
        height: 75
    },

    // CAPÍTULO 4 — Nossa primeira casa
    {
        nome: "Nossa primeira casa",
        x: 515,
        y: 680,
        width: 185,
        height: 210
    },

    // Sofá e símbolo do átomo
    {
        nome: "The Big Bang Theory",
        x: 450,
        y: 800,
        width: 100,
        height: 100
    },

    // CAPÍTULO 5 — Casa das conquistas
    {
        nome: "Casa das conquistas",
        x: 270,
        y: 335,
        width: 200,
        height: 225
    },

    // Pássaros azuis
    {
        nome: "Rio",
        x: 105,
        y: 380,
        width: 75,
        height: 65
    },

    // REGIÃO ESPECIAL — Shrek
    {
        nome: "Pantano",
        x: 0,
        y: 165,
        width: 205,
        height: 240
    },

    // REGIÃO FINAL — Lago
    {
        nome: "Lago",
        x: 570,
        y: 30,
        width: 300,
        height: 245
    },

    // Árvores especiais do encontro final
    {
        nome: "Jardim final",
        x: 305,
        y: 15,
        width: 130,
        height: 155
    },

    // Banco e decoração final
    {
        nome: "Encontro final",
        x: 415,
        y: 35,
        width: 200,
        height: 175
    }

];


// ============================================================
// VERIFICAR SOBREPOSIÇÃO DE RETÂNGULOS
// ============================================================

function rectanglesOverlap(rectA, rectB) {

    return (

        rectA.x < rectB.x + rectB.width &&

        rectA.x + rectA.width > rectB.x &&

        rectA.y < rectB.y + rectB.height &&

        rectA.y + rectA.height > rectB.y

    );

}


// ============================================================
// VERIFICAR SE UMA ÁRVORE INVADE UMA ÁREA
// ============================================================

function treeOverlapsProtectedArea(tree) {

    const config = VEGETATION_CONFIG;

    // Considera a árvore inteira:
    // copa, tronco e sombra.

    const treeBounds = {

        x: tree.x - config.larguraArvore / 2,

        y: tree.y - config.alturaCopa,

        width: config.larguraArvore,

        height: config.alturaCopa +
            config.alturaTronco

    };

    return PROTECTED_AREAS.some((area) => {

        const margin = config.margemConstrucoes;

        const protectedBounds = {

            x: area.x - margin,

            y: area.y - margin,

            width: area.width + margin * 2,

            height: area.height + margin * 2

        };

        return rectanglesOverlap(
            treeBounds,
            protectedBounds
        );

    });

}


// ============================================================
// VERIFICAR SE UMA FLOR INVADE UMA ÁREA
// ============================================================

function flowerOverlapsProtectedArea(flower) {

    const flowerBounds = {

        x: flower.x - 4,

        y: flower.y - 4,

        width: 10,

        height: 12

    };

    return PROTECTED_AREAS.some((area) => {

        return rectanglesOverlap(
            flowerBounds,
            area
        );

    });

}


// ============================================================
// ORGANIZAR AS ÁRVORES DO MAPA
// ============================================================

function organizeTrees() {

    const organizedTrees = [];

    for (const tree of trees) {

        // Impede árvores sobre construções
        if (treeOverlapsProtectedArea(tree)) {

            continue;

        }

        // Impede árvores muito próximas da trilha
        const pathDistance = distanceToRoute(

            tree.x,

            tree.y,

            route.length - 1

        );

        if (
            pathDistance <
            VEGETATION_CONFIG.distanciaDoCaminho
        ) {

            continue;

        }

        // Impede árvores sobrepostas entre si
        const tooClose = organizedTrees.some((other) => {

            const treeDistance = Math.hypot(

                tree.x - other.x,

                tree.y - other.y

            );

            return (

                treeDistance <
                VEGETATION_CONFIG.distanciaEntreArvores

            );

        });

        if (tooClose) {

            continue;

        }

        // Adiciona a árvore aprovada
        organizedTrees.push({

            x: tree.x,

            y: tree.y,

            pink: (

                tree.y < 500 ||

                Math.floor(tree.x) % 7 === 0

            )

        });

    }

    // Organiza a profundidade das árvores
    organizedTrees.sort((a, b) => {

        return a.y - b.y;

    });

    return organizedTrees;

}


// ============================================================
// ORGANIZAR AS FLORES
// ============================================================

function organizeFlowers() {

    return flowers.filter((flower) => {

        return !flowerOverlapsProtectedArea(
            flower
        );

    });

}


// ============================================================
// PREPARAR VEGETAÇÃO DEFINITIVA
// ============================================================

// Executado apenas uma vez ao carregar o jogo.
// Evita recalcular as colisões a cada quadro.

const organizedTrees = organizeTrees();

const organizedFlowers = organizeFlowers();


// ============================================================
// VEGETAÇÃO APRIMORADA
// ============================================================

function drawEnhancedVegetation() {

    // Desenha as flores primeiro
    for (const flower of organizedFlowers) {

        if (!isVisible(flower.x, flower.y)) {

            continue;

        }

        drawFlower(

            flower.x,

            flower.y,

            flower.color

        );

    }

    // Desenha as árvores organizadas
    for (const tree of organizedTrees) {

        if (!isVisible(tree.x, tree.y)) {

            continue;

        }

        drawDetailedTree(

            tree.x,

            tree.y,

            tree.pink

        );

    }

}


// ============================================================
// TEXTURA DO CAMINHO
// ============================================================

function drawPathDetails() {

    for (let i = 0; i < 900; i++) {

        const x = (i * 137) % CONFIG.larguraMapa;

        const y = (i * 193) % CONFIG.alturaMapa;

        if (!isVisible(x, y, 10)) {
            continue;
        }

        const pathDistance = distanceToRoute(
            x,
            y,
            route.length - 1
        );

        if (pathDistance < 30) {

            pixel(
                x,
                y,
                2 + i % 3,
                2,
                i % 2 === 0
                    ? "#d1b58d"
                    : "#f0d8af"
            );

        }

    }

}


// ============================================================
// DESENHAR TODAS AS REGIÕES
// ============================================================

function drawCustomScenery(time) {

    drawChapterOne();

    drawChapterTwo(time);

    drawChapterThree(time);

    drawChapterFour();

    drawChapterFive(time);

    drawShrekArea();

    drawFinalArea(time);

}


// ============================================================
// SUBSTITUIÇÃO DA RENDERIZAÇÃO ORIGINAL
// ============================================================

// Mantém a movimentação, as colisões,
// as memórias e a câmera do game.js.
//
// Apenas a função de desenho é substituída.

draw = function (time) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.save();

    ctx.translate(
        -Math.round(camera.x),
        -Math.round(camera.y)
    );

    // Terreno
    drawGrass();

    drawPaths();

    drawPathDetails();

    // Vegetação
    drawEnhancedVegetation();

    // Cenários personalizados
    drawCustomScenery(time);

    // Efeitos ambientais
    drawButterflies(time);

    // Placas de memória
    drawMemorySpots();

    // Personagem do encontro final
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

    // Personagem principal
    drawPerson(
        player.x,
        player.y,
        false,
        animation,
        player.direction
    );

    ctx.restore();

    // Iluminação sobre a tela
    drawLighting();

    ctx.save();

    ctx.translate(
        -Math.round(camera.x),
        -Math.round(camera.y)
    );

    // Vaga-lumes após a iluminação
    drawFireflies(time);

    // Indicador de interação
    drawInteractionIndicator(time);

    ctx.restore();

};
