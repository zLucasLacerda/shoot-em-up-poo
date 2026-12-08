let estadoJogo = Globais.ESTADO_ABERTURA;
let player;
let hud;
let inimigos = [];
let municaoPlayer = [];
let balasInimigas = [];
let powerUps = [];
let estrelas = [];

let pontos = 0;
let onda = 1;
let inimigosDerrotados = 0;
let especialSpawnadoNaOnda = false;
let mensagemFeedback = "";
let mensagemFeedbackAte = 0;
let flashDanoAte = 0;

let spriteJogador = null;
let spriteInimigo = null;
let spriteInimigoEspecial = null;
let spriteBalaInimiga = null;

async function setup() {
  createCanvas(Globais.LARGURA_TELA, Globais.ALTURA_TELA);

  try {
    const dadosControles = await loadJSON("controles.json");
    Controles.carregar(dadosControles);
  } catch (e) {
    Controles.inicializarOuvintes();
  }

  try {
    spriteJogador = await loadImage("airplane_02_64x64_000.png");
    spriteInimigo = await loadImage("enemy03_48x48.png");
    spriteInimigoEspecial = await loadImage("airplane_04_64x64_000.png");
    spriteBalaInimiga = await loadImage("enemy_bullet04-2.png");
  } catch (e) {
    // Fallback para formas vetoriais caso algum sprite falhe ao carregar
  }

  inicializarEstrelas();
  reiniciarJogo(false);
}

function inicializarEstrelas() {
  estrelas = [];
  for (let i = 0; i < 70; i++) {
    estrelas.push({
      x: random(0, width),
      y: random(0, height),
      tamanho: random(1, 3),
      velocidade: random(0.6, 2.4),
    });
  }
}

function desenharFundoEstrelado() {
  background(10, 14, 28);
  push();
  noStroke();
  for (const estrela of estrelas) {
    fill(226, 232, 240, 180);
    ellipse(estrela.x, estrela.y, estrela.tamanho, estrela.tamanho);
    estrela.y += estrela.velocidade;
    if (estrela.y > height) {
      estrela.y = 0;
      estrela.x = random(0, width);
    }
  }
  pop();
}

function reiniciarJogo(iniciarDireto = true) {
  player = new Nave(
    width / 2 - 26,
    height - 90,
    52,
    52,
    5,
    Globais.NORTE,
    100,
    spriteJogador
  );
  hud = new Hud(16, 16, 190, 24, "#22c55e", "#ffffff", 100);

  inimigos = [];
  municaoPlayer = [];
  balasInimigas = [];
  powerUps = [];
  pontos = 0;
  onda = 1;
  inimigosDerrotados = 0;
  especialSpawnadoNaOnda = false;
  mensagemFeedback = "";
  mensagemFeedbackAte = 0;
  flashDanoAte = 0;

  inimigos = Inimigo.gerarOnda(4, width, 1.6, spriteInimigo);

  if (iniciarDireto) {
    estadoJogo = Globais.ESTADO_JOGANDO;
  }
}

function draw() {
  desenharFundoEstrelado();

  if (estadoJogo === Globais.ESTADO_ABERTURA) {
    desenharTelaAbertura();
    return;
  }

  if (estadoJogo === Globais.ESTADO_JOGANDO) {
    atualizarJogo();
    return;
  }

  if (estadoJogo === Globais.ESTADO_GAME_OVER) {
    desenharTelaGameOver();
  }
}

function desenharTelaAbertura() {
  push();
  textAlign(CENTER, CENTER);

  fill("#38bdf8");
  textSize(36);
  textStyle(BOLD);
  text("SPACE DEFENDER", width / 2, 130);

  fill("#94a3b8");
  textSize(14);
  textStyle(NORMAL);
  text("Programação Orientada a Objetos em JavaScript", width / 2, 168);

  // Painel de instruções
  fill(15, 23, 42, 220);
  stroke("#334155");
  strokeWeight(1.5);
  rectMode(CENTER);
  rect(width / 2, 340, 440, 230, 12);
  rectMode(CORNER);

  noStroke();
  fill("#f8fafc");
  textSize(16);
  textStyle(BOLD);
  text("COMO JOGAR", width / 2, 255);

  textSize(14);
  textStyle(NORMAL);
  fill("#cbd5e1");
  text("Mover nave: Setas do teclado ou W A S D", width / 2, 290);
  text("Atirar: Tecla Z ou Barra de Espaço", width / 2, 316);

  fill("#22c55e");
  text("● Power-Up Verde: Recupera +25 de Vida", width / 2, 358);
  fill("#facc15");
  text("● Power-Up Amarelo: Tiro Triplo Rápido (8s)", width / 2, 384);
  fill("#38bdf8");
  text("● Power-Up Azul: Escudo Protetor (7s)", width / 2, 410);

  // Botão Iniciar
  const btnX = width / 2 - 120;
  const btnY = 510;
  const btnL = 240;
  const btnA = 52;
  const sobreBotao =
    mouseX >= btnX &&
    mouseX <= btnX + btnL &&
    mouseY >= btnY &&
    mouseY <= btnY + btnA;

  fill(sobreBotao ? "#0284c7" : "#0ea5e9");
  rect(btnX, btnY, btnL, btnA, 10);

  fill("#ffffff");
  textSize(18);
  textStyle(BOLD);
  text("INICIAR JOGO", width / 2, btnY + btnA / 2);

  fill("#94a3b8");
  textSize(12);
  textStyle(NORMAL);
  text("Pressione ENTER ou clique no botão para começar", width / 2, 588);
  pop();
}

function atualizarJogo() {
  if (!player) return;

  const cmd = Controles.lerJogador("jogador1");
  player.mover(cmd);
  player.show();

  if (cmd.tiro) {
    const novasBalas = player.atirar();
    for (const b of novasBalas) {
      municaoPlayer.push(b);
    }
  }

  atualizarMunicaoPlayer();
  atualizarInimigos();
  atualizarBalasInimigas();
  atualizarPowerUps();
  executarColisoes();
  verificarProgressaoOnda();

  if (millis() < flashDanoAte) {
    push();
    noStroke();
    fill(239, 68, 68, 70);
    rect(0, 0, width, height);
    pop();
  }

  hud.show(player.getEnergia(), pontos, onda, player);

  if (millis() < mensagemFeedbackAte && mensagemFeedback) {
    push();
    textAlign(CENTER, CENTER);
    textSize(16);
    textStyle(BOLD);
    fill("#fde047");
    text(mensagemFeedback, width / 2, 75);
    pop();
  }

  if (player.getEnergia() <= 0) {
    estadoJogo = Globais.ESTADO_GAME_OVER;
  }
}

function atualizarMunicaoPlayer() {
  for (let i = municaoPlayer.length - 1; i >= 0; i--) {
    municaoPlayer[i].automover(-1, "y");
    municaoPlayer[i].show();

    if (municaoPlayer[i].foraDaTela()) {
      municaoPlayer.splice(i, 1);
    }
  }
}

function atualizarInimigos() {
  for (const inimigo of inimigos) {
    inimigo.automover();
    inimigo.show();

    const tiros = inimigo.atirarInimigo(spriteBalaInimiga);
    for (const t of tiros) {
      balasInimigas.push(t);
    }
  }
}

function atualizarBalasInimigas() {
  for (let i = balasInimigas.length - 1; i >= 0; i--) {
    balasInimigas[i].automover(1, "y");
    balasInimigas[i].show();

    if (balasInimigas[i].foraDaTela()) {
      balasInimigas.splice(i, 1);
    }
  }
}

function atualizarPowerUps() {
  for (let i = powerUps.length - 1; i >= 0; i--) {
    powerUps[i].automover();
    powerUps[i].show();

    if (powerUps[i].foraDaTela()) {
      powerUps.splice(i, 1);
    }
  }
}

function executarColisoes() {
  // 1. Balas do jogador contra inimigos
  for (let i = municaoPlayer.length - 1; i >= 0; i--) {
    const bala = municaoPlayer[i];
    let balaAcertou = false;

    for (let j = inimigos.length - 1; j >= 0; j--) {
      const inimigo = inimigos[j];
      if (Colisor.verificar(bala, inimigo)) {
        balaAcertou = true;
        inimigo.setEnergia(inimigo.getEnergia() - bala.getDano());

        if (inimigo.getEnergia() <= 0) {
          pontos += inimigo.getPontos();
          inimigosDerrotados++;

          const ehEspecial = inimigo.getTipo() === "InimigoEspecial";
          if (ehEspecial || random() < 0.3) {
            powerUps.push(
              PowerUp.criarAleatorio(
                inimigo.getPosX() + inimigo.getLargura() / 2 - 14,
                inimigo.getPosY()
              )
            );
          }
          inimigos.splice(j, 1);
        }
        break;
      }
    }

    if (balaAcertou) {
      municaoPlayer.splice(i, 1);
    }
  }

  // 2. Balas dos inimigos contra o jogador
  for (let i = balasInimigas.length - 1; i >= 0; i--) {
    const bala = balasInimigas[i];
    if (Colisor.verificar(bala, player)) {
      const sofreuDano = player.receberDano(bala.getDano());
      if (sofreuDano) {
        flashDanoAte = millis() + 180;
        exibirFeedback(`-${bala.getDano()} VIDA!`);
      }
      balasInimigas.splice(i, 1);
    }
  }

  // 3. Colisão direta dos inimigos contra o jogador
  for (let j = inimigos.length - 1; j >= 0; j--) {
    const inimigo = inimigos[j];
    if (Colisor.verificar(inimigo, player)) {
      const sofreuDano = player.receberDano(inimigo.getDanoColisao());
      if (sofreuDano) {
        flashDanoAte = millis() + 240;
        exibirFeedback(`COLISÃO! -${inimigo.getDanoColisao()} VIDA`);
      }
      inimigo.reposicionarTopo();
    }
  }

  // 4. Coleta de Power-Ups pelo jogador
  for (let i = powerUps.length - 1; i >= 0; i--) {
    if (Colisor.verificar(powerUps[i], player)) {
      const msg = powerUps[i].aplicar(player);
      exibirFeedback(msg);
      powerUps.splice(i, 1);
    }
  }
}

function verificarProgressaoOnda() {
  if (inimigos.length === 0) {
    onda++;
    especialSpawnadoNaOnda = false;
    const qtd = min(8, 3 + onda);
    const velBase = min(3.5, 1.5 + onda * 0.2);
    inimigos = Inimigo.gerarOnda(qtd, width, velBase, spriteInimigo);

    if (onda >= 2 && !especialSpawnadoNaOnda) {
      const especial = new InimigoEspecial(
        random(60, width - 124),
        -70,
        64,
        64,
        1.3 + onda * 0.1,
        50 + onda * 15,
        60,
        spriteInimigoEspecial
      );
      inimigos.push(especial);
      especialSpawnadoNaOnda = true;
    }

    exibirFeedback(`ONDA ${onda}!`);
  }
}

function exibirFeedback(texto) {
  mensagemFeedback = texto;
  mensagemFeedbackAte = millis() + 1400;
}

function desenharTelaGameOver() {
  push();
  textAlign(CENTER, CENTER);

  fill("#ef4444");
  textSize(44);
  textStyle(BOLD);
  text("GAME OVER", width / 2, 180);

  fill(15, 23, 42, 225);
  stroke("#475569");
  strokeWeight(1.5);
  rectMode(CENTER);
  rect(width / 2, 340, 380, 170, 12);
  rectMode(CORNER);

  noStroke();
  fill("#f8fafc");
  textSize(18);
  text(`Pontuação Final: ${pontos}`, width / 2, 295);
  fill("#cbd5e1");
  textSize(15);
  textStyle(NORMAL);
  text(`Onda Alcançada: ${onda}`, width / 2, 335);
  text(`Inimigos Derrotados: ${inimigosDerrotados}`, width / 2, 368);

  const btnX = width / 2 - 120;
  const btnY = 470;
  const btnL = 240;
  const btnA = 52;
  const sobreBotao =
    mouseX >= btnX &&
    mouseX <= btnX + btnL &&
    mouseY >= btnY &&
    mouseY <= btnY + btnA;

  fill(sobreBotao ? "#16a34a" : "#22c55e");
  rect(btnX, btnY, btnL, btnA, 10);

  fill("#ffffff");
  textSize(18);
  textStyle(BOLD);
  text("JOGAR NOVAMENTE", width / 2, btnY + btnA / 2);

  fill("#94a3b8");
  textSize(12);
  textStyle(NORMAL);
  text("Pressione ENTER ou R para reiniciar", width / 2, 548);
  pop();
}

function keyPressed(event) {
  if (estadoJogo === Globais.ESTADO_ABERTURA && event.key === "Enter") {
    reiniciarJogo(true);
  } else if (
    estadoJogo === Globais.ESTADO_GAME_OVER &&
    (event.key === "Enter" || event.key === "r" || event.key === "R")
  ) {
    reiniciarJogo(true);
  }
}

function mousePressed() {
  if (estadoJogo === Globais.ESTADO_ABERTURA) {
    const btnX = width / 2 - 120;
    const btnY = 510;
    if (
      mouseX >= btnX &&
      mouseX <= btnX + 240 &&
      mouseY >= btnY &&
      mouseY <= btnY + 52
    ) {
      reiniciarJogo(true);
    }
  } else if (estadoJogo === Globais.ESTADO_GAME_OVER) {
    const btnX = width / 2 - 120;
    const btnY = 470;
    if (
      mouseX >= btnX &&
      mouseX <= btnX + 240 &&
      mouseY >= btnY &&
      mouseY <= btnY + 52
    ) {
      reiniciarJogo(true);
    }
  }
}
