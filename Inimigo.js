class Inimigo extends Nave {
  #pontos;
  #direcaoX;
  #intervaloTiro;
  #ultimoTiroInimigo;
  #danoColisao;

  constructor(x, y, l, a, vel, energia, pontos = 10, sprite = null) {
    super(x, y, l, a, vel, Globais.SUL, energia, sprite);
    this.#pontos = pontos;
    this.#direcaoX = random([-1.5, 1.5]);
    this.#intervaloTiro = random(1800, 3200);
    this.#ultimoTiroInimigo = millis() + random(0, 1200);
    this.#danoColisao = 20;
  }

  show() {
    if (this.getSprite()) {
      image(
        this.getSprite(),
        this.getPosX(),
        this.getPosY(),
        this.getLargura(),
        this.getAltura()
      );
      return;
    }

    push();
    noStroke();
    fill("#ef4444");
    const cx = this.getPosX() + this.getLargura() / 2;
    const topY = this.getPosY();
    const botY = this.getPosY() + this.getAltura();
    triangle(
      this.getPosX(),
      topY,
      this.getPosX() + this.getLargura(),
      topY,
      cx,
      botY
    );
    fill("#fca5a5");
    rect(cx - 5, topY + 6, 10, 10, 2);
    pop();
  }

  automover() {
    this.setPosY(this.getPosY() + this.getVelocidade());
    let novoX = this.getPosX() + this.#direcaoX;

    if (novoX <= 0 || novoX >= width - this.getLargura()) {
      this.#direcaoX *= -1;
      novoX = constrain(novoX, 0, width - this.getLargura());
    }
    this.setPosX(novoX);

    if (this.getPosY() > height + this.getAltura()) {
      this.reposicionarTopo();
    }
  }

  reposicionarTopo() {
    this.setPosX(random(10, width - this.getLargura() - 10));
    this.setPosY(random(-120, -this.getAltura()));
  }

  atirarInimigo(spriteBala = null) {
    const agora = millis();
    if (agora - this.#ultimoTiroInimigo < this.#intervaloTiro) {
      return [];
    }

    this.#ultimoTiroInimigo = agora;
    const larguraBala = 8;
    const alturaBala = 16;
    const centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    const baseY = this.getPosY() + this.getAltura();

    return [
      new Bala(
        centroX,
        baseY,
        larguraBala,
        alturaBala,
        5,
        15,
        "#ff4d4d",
        "inimigo",
        spriteBala
      ),
    ];
  }

  static gerarOnda(quantidade, larguraTela, velocidadeBase = 1.8, sprite = null) {
    const lista = [];
    const largura = 44;
    const altura = 44;
    const espaco = (larguraTela - 40) / max(1, quantidade);

    for (let i = 0; i < quantidade; i++) {
      const x = constrain(20 + i * espaco + random(0, 15), 10, larguraTela - largura - 10);
      const y = random(-180, -40);
      const vel = velocidadeBase + random(0, 0.9);
      lista.push(new Inimigo(x, y, largura, altura, vel, 20, 10, sprite));
    }
    return lista;
  }

  getPontos() {
    return this.#pontos;
  }

  setPontos(p) {
    this.#pontos = p;
  }

  getDirecaoX() {
    return this.#direcaoX;
  }

  setDirecaoX(dx) {
    this.#direcaoX = dx;
  }

  getDanoColisao() {
    return this.#danoColisao;
  }

  setDanoColisao(d) {
    this.#danoColisao = d;
  }
}
