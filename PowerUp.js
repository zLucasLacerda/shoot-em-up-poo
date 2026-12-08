class PowerUp extends Entidade {
  #tipoPowerUp;
  #valor;
  #velocidade;

  constructor(x, y, tipoPowerUp = "vida", valor = 25, velocidade = 2.2) {
    super(x, y, 28, 28);
    this.#tipoPowerUp = tipoPowerUp;
    this.#valor = valor;
    this.#velocidade = velocidade;
  }

  show() {
    push();
    const cx = this.getPosX() + this.getLargura() / 2;
    const cy = this.getPosY() + this.getAltura() / 2;

    noStroke();
    if (this.#tipoPowerUp === "vida") {
      fill(34, 197, 94, 70);
      ellipse(cx, cy, 34, 34);
      fill("#22c55e");
      ellipse(cx, cy, 26, 26);
      fill("#ffffff");
      rectMode(CENTER);
      rect(cx, cy, 14, 4, 1);
      rect(cx, cy, 4, 14, 1);
      rectMode(CORNER);
    } else if (this.#tipoPowerUp === "tiroRapido") {
      fill(250, 204, 21, 70);
      ellipse(cx, cy, 34, 34);
      fill("#eab308");
      ellipse(cx, cy, 26, 26);
      fill("#1e293b");
      textAlign(CENTER, CENTER);
      textSize(14);
      textStyle(BOLD);
      text("⚡", cx, cy + 1);
    } else {
      fill(56, 189, 248, 70);
      ellipse(cx, cy, 34, 34);
      fill("#0ea5e9");
      ellipse(cx, cy, 26, 26);
      fill("#ffffff");
      textAlign(CENTER, CENTER);
      textSize(13);
      textStyle(BOLD);
      text("S", cx, cy + 1);
    }
    pop();
  }

  automover() {
    this.setPosY(this.getPosY() + this.#velocidade);
  }

  foraDaTela() {
    return this.getPosY() > height + this.getAltura();
  }

  aplicar(jogador) {
    if (this.#tipoPowerUp === "vida") {
      jogador.recuperarEnergia(this.#valor);
      return `+${this.#valor} VIDA!`;
    }
    if (this.#tipoPowerUp === "tiroRapido") {
      jogador.ativarTiroRapido(8000);
      return "TIRO TRIPLO RÁPIDO!";
    }
    jogador.ativarEscudo(7000);
    return "ESCUDO ATIVADO!";
  }

  static criarAleatorio(x, y) {
    const sorteio = random();
    if (sorteio < 0.45) {
      return new PowerUp(x, y, "vida", 25, 2.2);
    }
    if (sorteio < 0.8) {
      return new PowerUp(x, y, "tiroRapido", 8000, 2.4);
    }
    return new PowerUp(x, y, "escudo", 7000, 2.4);
  }

  getTipoPowerUp() {
    return this.#tipoPowerUp;
  }

  setTipoPowerUp(t) {
    this.#tipoPowerUp = t;
  }

  getValor() {
    return this.#valor;
  }

  setValor(v) {
    this.#valor = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }
}
