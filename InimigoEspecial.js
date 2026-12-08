class InimigoEspecial extends Inimigo {
  #energiaMaxima;
  #amplitude;
  #fase;

  constructor(x, y, l = 64, a = 64, vel = 1.4, energia = 60, pontos = 50, sprite = null) {
    super(x, y, l, a, vel, energia, pontos, sprite);
    this.#energiaMaxima = energia;
    this.#amplitude = 2.4;
    this.#fase = random(0, TWO_PI);
    this.setDanoColisao(30);
  }

  show() {
    push();
    if (this.getSprite()) {
      tint(255, 190, 255);
      image(
        this.getSprite(),
        this.getPosX(),
        this.getPosY(),
        this.getLargura(),
        this.getAltura()
      );
      noTint();
    } else {
      noStroke();
      fill("#a855f7");
      const cx = this.getPosX() + this.getLargura() / 2;
      const topY = this.getPosY();
      const botY = this.getPosY() + this.getAltura();
      beginShape();
      vertex(this.getPosX(), topY + 10);
      vertex(cx, topY);
      vertex(this.getPosX() + this.getLargura(), topY + 10);
      vertex(this.getPosX() + this.getLargura() - 8, botY);
      vertex(cx, botY - 8);
      vertex(this.getPosX() + 8, botY);
      endShape(CLOSE);
      fill("#f3e8ff");
      ellipse(cx, topY + this.getAltura() * 0.45, 16, 16);
    }

    // Barra de vida do inimigo especial
    const barraL = this.getLargura();
    const barraA = 6;
    const barraX = this.getPosX();
    const barraY = this.getPosY() - 10;
    const proporcao = constrain(this.getEnergia() / this.#energiaMaxima, 0, 1);

    noStroke();
    fill(30, 30, 40, 220);
    rect(barraX, barraY, barraL, barraA, 2);
    fill("#c084fc");
    rect(barraX, barraY, barraL * proporcao, barraA, 2);
    pop();
  }

  automover() {
    this.setPosY(this.getPosY() + this.getVelocidade());
    const deslocamentoX = Math.sin(frameCount * 0.05 + this.#fase) * this.#amplitude;
    const novoX = constrain(
      this.getPosX() + deslocamentoX,
      0,
      width - this.getLargura()
    );
    this.setPosX(novoX);

    if (this.getPosY() > height + this.getAltura()) {
      this.reposicionarTopo();
    }
  }

  atirarInimigo(spriteBala = null) {
    const balas = super.atirarInimigo(spriteBala);
    if (balas.length === 0) {
      return [];
    }

    const larguraBala = 9;
    const alturaBala = 18;
    const centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    const baseY = this.getPosY() + this.getAltura();

    return [
      new Bala(centroX - 14, baseY, larguraBala, alturaBala, 5.5, 20, "#c084fc", "inimigo", spriteBala, -0.9),
      new Bala(centroX + 14, baseY, larguraBala, alturaBala, 5.5, 20, "#c084fc", "inimigo", spriteBala, 0.9),
    ];
  }

  getEnergiaMaxima() {
    return this.#energiaMaxima;
  }

  setEnergiaMaxima(e) {
    this.#energiaMaxima = e;
  }

  getAmplitude() {
    return this.#amplitude;
  }

  setAmplitude(amp) {
    this.#amplitude = amp;
  }
}
