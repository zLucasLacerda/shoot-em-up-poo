/**
 * Definição de um projétil para o jogo. Herda os atributos de Entidade.
 */
class Bala extends Entidade {
  #velocidade;
  #dano;
  #cor;
  #dono;
  #velocidadeX;
  #angulo;

  constructor(
    x,
    y,
    l,
    a,
    velocidade,
    dano = 10,
    cor = "#00f0ff",
    dono = "player",
    sprite = null,
    velocidadeX = 0,
    angulo = 0
  ) {
    super(x, y, l, a, sprite);
    this.#velocidade = velocidade;
    this.#dano = dano;
    this.#cor = cor;
    this.#dono = dono;
    this.#velocidadeX = velocidadeX;
    this.#angulo = angulo;
  }

  show() {
    push();
    const cx = this.getPosX() + this.getLargura() / 2;
    const cy = this.getPosY() + this.getAltura() / 2;

    if (this.getSprite()) {
      translate(cx, cy);
      rotate(this.#angulo);
      imageMode(CENTER);
      image(this.getSprite(), 0, 0, this.getLargura(), this.getAltura());
      pop();
      return;
    }

    translate(cx, cy);
    rotate(this.#angulo);
    rectMode(CENTER);
    noStroke();
    fill(this.#cor);
    rect(0, 0, this.getLargura(), this.getAltura(), 3);
    fill(255, 255, 255, 200);
    rect(0, 0, max(1, this.getLargura() - 2), max(2, this.getAltura() - 4), 2);
    pop();
  }

  automover(sentido, eixo) {
    if (eixo === "y") {
      this.setPosY(this.getPosY() + sentido * this.#velocidade);
      this.setPosX(this.getPosX() + this.#velocidadeX);
    } else {
      this.setPosX(this.getPosX() + sentido * this.#velocidade);
    }
  }

  foraDaTela() {
    return (
      this.getPosY() < -this.getAltura() ||
      this.getPosY() > height + this.getAltura() ||
      this.getPosX() < -this.getLargura() ||
      this.getPosX() > width + this.getLargura()
    );
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setDano(d) {
    this.#dano = d;
  }

  getDano() {
    return this.#dano;
  }

  setCor(c) {
    this.#cor = c;
  }

  getCor() {
    return this.#cor;
  }

  setDono(dono) {
    this.#dono = dono;
  }

  getDono() {
    return this.#dono;
  }

  setAngulo(ang) {
    this.#angulo = ang;
  }

  getAngulo() {
    return this.#angulo;
  }
}