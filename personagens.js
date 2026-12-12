
// ============================================================
// NÓS DOIS — UMA AVENTURA SEM FIM
// PERSONAGENS PERSONALIZADOS — VERSÃO 3
// ============================================================


// ============================================================
// CONFIGURAÇÕES DOS PERSONAGENS
// ============================================================

const PERSONAGENS = {

    esposa: {

        altura: 32,

        pele: "#c9956e",
        peleClara: "#d2a17c",
        peleEscura: "#ac7956",

        cabelo: "#292321",
        cabeloClaro: "#493a33",
        cabeloEscuro: "#211c1c",

        camisa: "#eab5c7",
        camisaClara: "#f6d0dd",
        camisaEscura: "#ce91aa",

        calca: "#29292e",
        calcaClara: "#393940",

        sapato: "#202126",

        cabeloLongo: true,
        oculos: false,
        barba: false,
        relogio: false

    },

    marido: {

        altura: 36,

        pele: "#edc4a5",
        peleClara: "#f1cbae",
        peleEscura: "#ce9e80",

        cabelo: "#674536",
        cabeloClaro: "#805a45",
        cabeloEscuro: "#50352c",

        camisa: "#25262b",
        camisaClara: "#37383e",
        camisaEscura: "#191a1e",

        calca: "#303138",
        calcaClara: "#43454c",

        sapato: "#202126",

        cabeloLongo: false,
        oculos: true,
        barba: true,
        relogio: true

    }

};


// ============================================================
// CONFIGURAÇÕES GERAIS
// ============================================================

const CHARACTER_CONFIG = {

    // Tamanho geral dos personagens
    escala: 1,

    // Velocidade da animação
    velocidadeCaminhada: 110,

    // Intervalo entre piscadas
    intervaloPiscada: 4500,

    // Duração da piscada
    duracaoPiscada: 130,

    // Animação quando parado
    respiracao: true,

    // Movimento do cabelo
    movimentoCabelo: true

};


// ============================================================
// FUNÇÃO AUXILIAR — DESENHAR PIXELS
// ============================================================

function characterPixel(x, y, width, height, color) {

    ctx.fillStyle = color;

    ctx.fillRect(

        Math.round(x),

        Math.round(y),

        width,

        height

    );

}


// ============================================================
// SOMBRA DO PERSONAGEM
// ============================================================

function drawCharacterShadow(config) {

    ctx.save();

    ctx.globalAlpha = 0.23;

    ctx.fillStyle = "#29352b";

    ctx.beginPath();

    ctx.ellipse(

        0,

        1,

        config.cabeloLongo ? 8 : 9,

        3,

        0,

        0,

        Math.PI * 2

    );

    ctx.fill();

    ctx.restore();

}


// ============================================================
// CALCULAR ANIMAÇÕES
// ============================================================

function getCharacterAnimation(walking, other) {

    const time = performance.now();

    const phase = other ? 1200 : 0;

    const step = walking

        ? Math.round(

            Math.sin(

                time /
                CHARACTER_CONFIG.velocidadeCaminhada

            ) * 2

        )

        : 0;

    const breathing = (

        !walking &&
        CHARACTER_CONFIG.respiracao

    )

        ? Math.round(

            (Math.sin((time + phase) / 600) + 1) / 2

        )

        : 0;

    const blinking = (

        (time + phase) %
        CHARACTER_CONFIG.intervaloPiscada

    ) < CHARACTER_CONFIG.duracaoPiscada;

    const hairMovement = (

        walking &&
        CHARACTER_CONFIG.movimentoCabelo

    )

        ? Math.round(

            Math.sin(time / 130)

        )

        : 0;

    return {

        step,

        breathing,

        blinking,

        hairMovement

    };

}


// ============================================================
// PERNAS — VISTA FRONTAL E TRASEIRA
// ============================================================

function drawCharacterLegs(config, animation) {

    const extra = config.altura - 32;

    const legHeight = 6 + extra;

    const legY = -legHeight;

    const leftStep = animation.step;

    const rightStep = -animation.step;

    // Cintura

    characterPixel(

        -5, legY - 2,

        10, 3,

        config.calca

    );

    // Perna esquerda

    characterPixel(

        -5, legY + leftStep,

        4, legHeight,

        config.calca

    );

    characterPixel(

        -5, legY + leftStep,

        1, legHeight - 1,

        config.calcaClara

    );

    // Perna direita

    characterPixel(

        1, legY + rightStep,

        4, legHeight,

        config.calca

    );

    characterPixel(

        1, legY + rightStep,

        1, legHeight - 1,

        config.calcaClara

    );

    // Sapato esquerdo

    characterPixel(

        -6, leftStep - 1,

        5, 2,

        config.sapato

    );

    // Sapato direito

    characterPixel(

        1, rightStep - 1,

        5, 2,

        config.sapato

    );

}


// ============================================================
// PERNAS — VISTA LATERAL
// ============================================================

function drawSideLegs(config, animation) {

    const extra = config.altura - 32;

    const legHeight = 6 + extra;

    const legY = -legHeight;

    const step = animation.step;

    // Perna distante

    characterPixel(

        -2 - step,

        legY,

        4,

        legHeight,

        "#202126"

    );

    characterPixel(

        -2 - step,

        -1,

        6,

        2,

        config.sapato

    );

    // Perna próxima

    characterPixel(

        -2 + step,

        legY,

        4,

        legHeight,

        config.calca

    );

    characterPixel(

        -2 + step,

        legY,

        1,

        legHeight,

        config.calcaClara

    );

    characterPixel(

        -2 + step,

        -1,

        6,

        2,

        config.sapato

    );

}


// ============================================================
// CORPO — VISTA FRONTAL E TRASEIRA
// ============================================================

function drawCharacterBody(config, animation, direction) {

    const extra = config.altura - 32;

    const bodyY = -14 - extra;

    const step = animation.step;

    // Pescoço

    characterPixel(

        -2,

        bodyY - 3,

        4,

        4,

        config.pele

    );

    // Camisa

    characterPixel(

        -6,

        bodyY,

        12,

        8,

        config.camisa

    );

    // Iluminação da camisa

    characterPixel(

        -5,

        bodyY + 1,

        2,

        6,

        config.camisaClara

    );

    // Sombra lateral

    characterPixel(

        4,

        bodyY + 1,

        2,

        7,

        config.camisaEscura

    );

    // Gola

    if (direction === "down") {

        characterPixel(

            -2,

            bodyY,

            4,

            1,

            config.camisaEscura

        );

    }

    // Manga esquerda

    characterPixel(

        -9,

        bodyY + step,

        3,

        5,

        config.camisa

    );

    // Braço esquerdo

    characterPixel(

        -9,

        bodyY + 5 + step,

        3,

        5,

        config.pele

    );

    // Manga direita

    characterPixel(

        6,

        bodyY - step,

        3,

        5,

        config.camisa

    );

    // Braço direito

    characterPixel(

        6,

        bodyY + 5 - step,

        3,

        5,

        config.pele

    );

    // Relógio no pulso esquerdo

    if (config.relogio) {

        const wristX = direction === "up" ? -9 : 6;

        const wristStep = direction === "up"
            ? step
            : -step;

        characterPixel(

            wristX,

            bodyY + 8 + wristStep,

            3,

            2,

            "#555b60"

        );

        characterPixel(

            wristX + 1,

            bodyY + 8 + wristStep,

            1,

            1,

            "#d1d4d5"

        );

    }

}


// ============================================================
// CORPO — VISTA LATERAL
// ============================================================

function drawSideBody(config, animation, direction) {

    const extra = config.altura - 32;

    const bodyY = -14 - extra;

    const step = animation.step;

    // Pescoço

    characterPixel(

        -1,

        bodyY - 3,

        4,

        4,

        config.pele

    );

    // Camisa

    characterPixel(

        -4,

        bodyY,

        9,

        8,

        config.camisa

    );

    // Sombra

    characterPixel(

        -4,

        bodyY + 1,

        2,

        7,

        config.camisaEscura

    );

    // Manga

    characterPixel(

        -2 + step,

        bodyY + 1,

        4,

        5,

        config.camisaClara

    );

    // Braço

    characterPixel(

        -2 + step,

        bodyY + 6,

        3,

        5,

        config.pele

    );

    // Relógio visível pelo lado esquerdo

    if (

        config.relogio &&

        direction === "left"

    ) {

        characterPixel(

            -2 + step,

            bodyY + 9,

            3,

            2,

            "#555b60"

        );

        characterPixel(

            -1 + step,

            bodyY + 9,

            1,

            1,

            "#d1d4d5"

        );

    }

}


// ============================================================
// CABELO FEMININO — BASE
// ============================================================

function drawFemaleHairBack(config, animation) {

    const hairOffset = animation.hairMovement;

    // Parte superior do cabelo

    characterPixel(

        -6, -32,

        12, 6,

        config.cabelo

    );

    // Volume principal

    characterPixel(

        -7, -30,

        14, 15,

        config.cabelo

    );

    // Mechas próximas aos ombros

    characterPixel(

        -7 + hairOffset,

        -21,

        3,

        7,

        config.cabelo

    );

    characterPixel(

        4 + hairOffset,

        -21,

        3,

        7,

        config.cabelo

    );

}


// ============================================================
// ROSTO FEMININO — FRENTE
// ============================================================

function drawFemaleFront(config, animation) {

    drawFemaleHairBack(config, animation);

    // Rosto

    characterPixel(

        -5, -28,

        10, 12,

        config.pele

    );

    characterPixel(

        -4, -27,

        8, 9,

        config.peleClara

    );

    // Mechas laterais

    characterPixel(

        -7, -28,

        2, 14,

        config.cabelo

    );

    characterPixel(

        5, -28,

        2, 14,

        config.cabelo

    );

    // Brilho discreto no cabelo

    characterPixel(

        -5, -31,

        5, 2,

        config.cabeloClaro

    );

    // Olhos

    if (animation.blinking) {

        characterPixel(

            -3, -24,

            2, 1,

            "#302623"

        );

        characterPixel(

            2, -24,

            2, 1,

            "#302623"

        );

    } else {

        characterPixel(

            -3, -24,

            1.5, 1.5,

            "#302623"

        );

        characterPixel(

            2, -24,

            1.5, 1.5,

            "#302623"

        );

    }

    // Sorriso discreto
    // Sem dentes e sem contorno exagerado

    characterPixel(

        -1.5, -19.5,

        3, 0.7,

        "#a66d59"

    );

}


// ============================================================
// CABELO FEMININO — COSTAS
// ============================================================

function drawFemaleBack(config, animation) {

    drawFemaleHairBack(config, animation);

    // Cabelo cobrindo a parte traseira da cabeça

    characterPixel(

        -6, -30,

        12, 15,

        config.cabelo

    );

    // Mechas e iluminação

    characterPixel(

        -5, -29,

        2, 12,

        config.cabeloClaro

    );

    characterPixel(

        -1, -30,

        1, 14,

        config.cabeloClaro

    );

    characterPixel(

        4, -27,

        2, 11,

        config.cabeloEscuro

    );

    // Pontas do cabelo

    characterPixel(

        -6 + animation.hairMovement,

        -17,

        12,

        3,

        config.cabelo

    );

}


// ============================================================
// ROSTO FEMININO — PERFIL
// ============================================================

function drawFemaleSide(config, animation) {

    // Cabelo

    characterPixel(

        -6, -30,

        11, 16,

        config.cabelo

    );

    characterPixel(

        -4, -32,

        9, 5,

        config.cabelo

    );

    // Rosto

    characterPixel(

        0, -28,

        6, 11,

        config.pele

    );

    characterPixel(

        1, -27,

        4, 9,

        config.peleClara

    );

    // Nariz discreto

    characterPixel(

        6, -23,

        1, 2,

        config.pele

    );

    // Olho

    characterPixel(

        3, -24,

        animation.blinking ? 2 : 1.5,

        animation.blinking ? 1 : 1.5,

        "#302623"

    );

    // Sorriso lateral

    characterPixel(

        4, -19.5,

        2, 0.7,

        "#a66d59"

    );

    // Mecha lateral

    characterPixel(

        -3, -28,

        3, 14,

        config.cabelo

    );

    // Brilho do cabelo

    characterPixel(

        -4, -29,

        2, 10,

        config.cabeloClaro

    );

    // Movimento das pontas

    characterPixel(

        -5 + animation.hairMovement,

        -18,

        5,

        4,

        config.cabelo

    );

}


// ============================================================
// CABELO MASCULINO — VERSÃO 3
// ============================================================

function drawMaleHair(config) {

    // Volume superior do corte social

    characterPixel(

        -6, -36,

        12, 5,

        config.cabelo

    );

    characterPixel(

        -7, -34,

        14, 7,

        config.cabelo

    );

    // Iluminação superior

    characterPixel(

        -5, -35,

        8, 2,

        config.cabeloClaro

    );

    // Laterais

    characterPixel(

        -7, -30,

        2, 3,

        config.cabeloEscuro

    );

    characterPixel(

        5, -30,

        2, 3,

        config.cabeloEscuro

    );

}


// ============================================================
// ÓCULOS — VISTA FRONTAL
// ============================================================

function drawFrontGlasses(config, animation) {

    const frameColor = "#303441";

    ctx.save();

    ctx.strokeStyle = frameColor;

    ctx.lineWidth = 0.8;

    // Lente esquerda

    ctx.strokeRect(

        -6, -28,

        5, 4

    );

    // Lente direita

    ctx.strokeRect(

        1, -28,

        5, 4

    );

    ctx.restore();

    // Ponte central

    characterPixel(

        -1, -27,

        2, 0.8,

        frameColor

    );

    // Olhos

    if (animation.blinking) {

        characterPixel(

            -4, -26,

            2, 1,

            "#45372f"

        );

        characterPixel(

            2, -26,

            2, 1,

            "#45372f"

        );

    } else {

        characterPixel(

            -4, -27,

            1, 1.5,

            "#45372f"

        );

        characterPixel(

            3, -27,

            1, 1.5,

            "#45372f"

        );

    }

}


// ============================================================
// BIGODE E BARBA — VERSÃO 3
// ============================================================

function drawMaleFacialHair(config) {

    // Bigode esquerdo

    characterPixel(

        -2.5, -22.5,

        2, 0.8,

        "#90694e"

    );

    // Bigode direito

    characterPixel(

        0.5, -22.5,

        2, 0.8,

        "#90694e"

    );

    // Boca discreta

    characterPixel(

        -1.5, -20.5,

        3, 0.7,

        "#ae7965"

    );

    // Barba concentrada no queixo
    // Sem ligação com o bigode

    characterPixel(

        -1.5, -18.5,

        3, 1.5,

        "#805a45"

    );

}


// ============================================================
// ROSTO MASCULINO — FRENTE
// ============================================================

function drawMaleFront(config, animation) {

    drawMaleHair(config);

    // Rosto

    characterPixel(

        -5, -31,

        10, 14,

        config.pele

    );

    characterPixel(

        -4, -30,

        8, 9,

        config.peleClara

    );

    // Orelhas

    characterPixel(

        -7, -27,

        2, 4,

        config.pele

    );

    characterPixel(

        5, -27,

        2, 4,

        config.pele

    );

    // Óculos

    if (config.oculos) {

        drawFrontGlasses(

            config,

            animation

        );

    }

    // Bigode e barba

    if (config.barba) {

        drawMaleFacialHair(config);

    }

}


// ============================================================
// CABELO MASCULINO — COSTAS
// ============================================================

function drawMaleBack(config) {

    drawMaleHair(config);

    // Parte traseira da cabeça

    characterPixel(

        -6, -31,

        12, 11,

        config.cabelo

    );

    // Degradê discreto na nuca

    characterPixel(

        -5, -23,

        10, 3,

        config.cabeloClaro

    );

    // Nuca

    characterPixel(

        -4, -20,

        8, 3,

        config.pele

    );

    // Orelhas

    characterPixel(

        -7, -27,

        2, 4,

        config.pele

    );

    characterPixel(

        5, -27,

        2, 4,

        config.pele

    );

    // Hastes dos óculos

    characterPixel(

        -7, -28,

        2, 1,

        "#303441"

    );

    characterPixel(

        5, -28,

        2, 1,

        "#303441"

    );

}


// ============================================================
// ROSTO MASCULINO — PERFIL
// ============================================================

function drawMaleSide(config, animation) {

    // Cabelo

    characterPixel(

        -5, -36,

        11, 6,

        config.cabelo

    );

    characterPixel(

        -6, -34,

        12, 9,

        config.cabelo

    );

    characterPixel(

        -4, -35,

        8, 2,

        config.cabeloClaro

    );

    // Rosto

    characterPixel(

        -3, -31,

        9, 14,

        config.pele

    );

    characterPixel(

        -2, -30,

        7, 10,

        config.peleClara

    );

    // Lateral do cabelo

    characterPixel(

        -6, -31,

        3, 7,

        config.cabelo

    );

    // Orelha

    characterPixel(

        -4, -27,

        3, 4,

        config.pele

    );

    // Nariz

    characterPixel(

        6, -24,

        2, 2,

        config.pele

    );

    // Óculos de perfil

    ctx.save();

    ctx.strokeStyle = "#303441";

    ctx.lineWidth = 0.8;

    ctx.strokeRect(

        2, -28,

        5, 4

    );

    ctx.restore();

    // Haste dos óculos

    characterPixel(

        -3, -27,

        5, 1,

        "#303441"

    );

    // Olho

    characterPixel(

        4, -27,

        animation.blinking ? 2 : 1,

        animation.blinking ? 1 : 1.5,

        "#45372f"

    );

    // Bigode

    characterPixel(

        4, -22.5,

        2, 0.8,

        "#90694e"

    );

    // Boca

    characterPixel(

        4, -20.5,

        2, 0.7,

        "#ae7965"

    );

    // Barba no queixo

    characterPixel(

        3, -18.5,

        3, 1.5,

        "#805a45"

    );

}


// ============================================================
// FUNÇÃO PRINCIPAL — DESENHAR PERSONAGEM
// ============================================================

// Mantém a mesma assinatura da função original:
//
// drawPerson(x, y, other, walk, direction)
//
// Isso garante compatibilidade com o game.js
// e com o cenario.js.

drawPerson = function (

    x,

    y,

    other = false,

    walk = 0,

    direction = "down"

) {

    const config = other

        ? PERSONAGENS.marido

        : PERSONAGENS.esposa;

    const walking = (

        !other &&

        player.walking &&

        !paused

    ) || (

        other && walk !== 0

    );

    const animation = getCharacterAnimation(

        walking,

        other

    );

    ctx.save();

    // Posição no mapa

    ctx.translate(

        Math.round(x),

        Math.round(y)

    );

    // Escala do personagem

    ctx.scale(

        CHARACTER_CONFIG.escala,

        CHARACTER_CONFIG.escala

    );

    // Sombra fixa no chão

    drawCharacterShadow(config);

    // VISTA FRONTAL

    if (direction === "down") {

        drawCharacterLegs(

            config,

            animation

        );

        ctx.save();

        ctx.translate(

            0,

            -animation.breathing

        );

        drawCharacterBody(

            config,

            animation,

            direction

        );

        if (config.cabeloLongo) {

            drawFemaleFront(

                config,

                animation

            );

        } else {

            drawMaleFront(

                config,

                animation

            );

        }

        ctx.restore();

    }

    // VISTA TRASEIRA

    else if (direction === "up") {

        drawCharacterLegs(

            config,

            animation

        );

        ctx.save();

        ctx.translate(

            0,

            -animation.breathing

        );

        drawCharacterBody(

            config,

            animation,

            direction

        );

        if (config.cabeloLongo) {

            drawFemaleBack(

                config,

                animation

            );

        } else {

            drawMaleBack(config);

        }

        ctx.restore();

    }

    // VISTAS LATERAIS

    else {

        // Espelha o personagem para a esquerda

        if (direction === "left") {

            ctx.scale(-1, 1);

        }

        drawSideLegs(

            config,

            animation

        );

        ctx.save();

        ctx.translate(

            0,

            -animation.breathing

        );

        drawSideBody(

            config,

            animation,

            direction

        );

        if (config.cabeloLongo) {

            drawFemaleSide(

                config,

                animation

            );

        } else {

            drawMaleSide(

                config,

                animation

            );

        }

        ctx.restore();

    }

    ctx.restore();

};
