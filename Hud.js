class Hud extends Entidade {
  #cor;
  #borda;
  #texto;
  #temTexto;
  #energiaMax;

  constructor(x, y, l, a, cor = "#22c55e", borda = "#ffffff", energiaMax = 100) {
    super(x, y, l, a);
    this.#cor = cor;
    this.#borda = borda;
    this.#texto = "";
    this.#temTexto = false;
    this.#energiaMax = energiaMax;
  }

  show(energiaAtual = 100, pontos = 0, onda = 1, jogador = null) {
    push();
    const x = this.getPosX();
    const y = this.getPosY();
    const l = this.getLargura();
    const a = this.getAltura();
    const proporcao = constrain(energiaAtual / this.#energiaMax, 0, 1);

    let corBarra = "#22c55e";
    if (proporcao <= 0.3) {
      corBarra = "#ef4444";
    } else if (proporcao <= 0.6) {
      corBarra = "#eab308";
    }

    // Fundo da barra de vida
    fill(15, 23, 42, 220);
    stroke(this.#borda);
    strokeWeight(1.5);
    rect(x, y, l, a, 5);

    // Preenchimento proporcional à vida atual
    noStroke();
    fill(corBarra);
    if (proporcao > 0) {
      rect(x + 2, y + 2, max(0, (l - 4) * proporcao), a - 4, 3);
    }

    // Texto de vida
    fill("#ffffff");
    textAlign(LEFT, CENTER);
    textSize(12);
    textStyle(BOLD);
    text(`VIDA: ${Math.ceil(energiaAtual)}/${this.#energiaMax}`, x + 8, y + a / 2);

    // Pontuação e Onda no canto superior direito
    textAlign(RIGHT, TOP);
    textSize(15);
    fill("#f8fafc");
    text(`PONTOS: ${pontos}`, width - 16, y);
    textSize(12);
    fill("#94a3b8");
    text(`ONDA: ${onda}`, width - 16, y + 20);

    // Indicadores de Power-Ups ativos
    if (jogador) {
      let badgeY = y + a + 10;
      textAlign(LEFT, TOP);
      textSize(11);
      if (jogador.temTiroRapido()) {
        fill("#facc15");
        text(`⚡ TIRO TRIPLO: ${jogador.tempoRestanteTiroRapido()}s`, x, badgeY);
        badgeY += 16;
      }
      if (jogador.temEscudo()) {
        fill("#38bdf8");
        text(`🛡 ESCUDO: ${jogador.tempoRestanteEscudo()}s`, x, badgeY);
      }
    }
    pop();
  }

  getCor() {
    return this.#cor;
  }

  setCor(c) {
    this.#cor = c;
  }

  getBorda() {
    return this.#borda;
  }

  setBorda(b) {
    this.#borda = b;
  }

  getEnergiaMax() {
    return this.#energiaMax;
  }

  setEnergiaMax(e) {
    this.#energiaMax = e;
  }
}