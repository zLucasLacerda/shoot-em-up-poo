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

  desenharBarra(x, y, l, a, energiaAtual, rotulo) {
    const proporcao = constrain(energiaAtual / this.#energiaMax, 0, 1);

    let corBarra = "#22c55e";
    if (proporcao <= 0.3) {
      corBarra = "#ef4444";
    } else if (proporcao <= 0.6) {
      corBarra = "#eab308";
    }

    fill(15, 23, 42, 220);
    stroke(this.#borda);
    strokeWeight(1.5);
    rect(x, y, l, a, 5);

    noStroke();
    fill(corBarra);
    if (proporcao > 0) {
      rect(x + 2, y + 2, max(0, (l - 4) * proporcao), a - 4, 3);
    }

    fill("#ffffff");
    textAlign(LEFT, CENTER);
    textSize(11);
    textStyle(BOLD);
    text(`${rotulo}: ${Math.ceil(energiaAtual)}/${this.#energiaMax}`, x + 8, y + a / 2);
  }

  show(jogadores = [], pontos = 0, onda = 1) {
    push();
    const x = this.getPosX();
    const y = this.getPosY();
    const l = this.getLargura();
    const a = this.getAltura();

    const lista = Array.isArray(jogadores) ? jogadores : [jogadores];
    let badgeY = y + a + 8;

    if (lista[0]) {
      this.desenharBarra(x, y, l, a, lista[0].getEnergia(), lista.length > 1 ? "P1" : "VIDA");
      if (lista[0].temTiroRapido()) {
        fill("#facc15");
        textAlign(LEFT, TOP);
        textSize(11);
        text(`P1 ⚡ ${lista[0].tempoRestanteTiroRapido()}s`, x, badgeY);
        badgeY += 15;
      }
      if (lista[0].temEscudo()) {
        fill("#38bdf8");
        textAlign(LEFT, TOP);
        textSize(11);
        text(`P1 🛡 ${lista[0].tempoRestanteEscudo()}s`, x, badgeY);
        badgeY += 15;
      }
    }

    if (lista[1]) {
      const y2 = y + a + 8;
      this.desenharBarra(x, y2, l, a, lista[1].getEnergia(), "P2");
      let p2BadgeY = y2 + a + 8;
      if (lista[1].temTiroRapido()) {
        fill("#facc15");
        textAlign(LEFT, TOP);
        textSize(11);
        text(`P2 ⚡ ${lista[1].tempoRestanteTiroRapido()}s`, x, p2BadgeY);
        p2BadgeY += 15;
      }
      if (lista[1].temEscudo()) {
        fill("#38bdf8");
        textAlign(LEFT, TOP);
        textSize(11);
        text(`P2 🛡 ${lista[1].tempoRestanteEscudo()}s`, x, p2BadgeY);
      }
    }

    // Pontuação e Onda no canto superior direito
    textAlign(RIGHT, TOP);
    textSize(15);
    fill("#f8fafc");
    text(`PONTOS: ${pontos}`, width - 16, y);
    textSize(12);
    fill("#94a3b8");
    text(`ONDA: ${onda}`, width - 16, y + 20);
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