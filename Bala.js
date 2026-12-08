/**
 * Definição de um projétil para o jogo. Herda os atributos de Entidade.
 */
class Bala extends Entidade {
  #velocidade;
  #dano;
  #cor;
  #dono;
  #velocidadeX;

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
    velocidadeX = 0
  ) {
    super(x, y, l, a, sprite);
    this.#velocidade = velocidade;
    this.#dano = dano;
    this.#cor = cor;
    this.#dono = dono;
    this.#velocidadeX = velocidadeX;
  }

  show() {
    if (this.getSprite()) {
      super.show();
      return;
    }

    push();
    noStroke();
    fill(this.#cor);
    rect(
      this.getPosX(),
      this.getPosY(),
      this.getLargura(),
      this.getAltura(),
      3
    );
    fill(255, 255, 255, 200);
    rect(
      this.getPosX() + 1,
      this.getPosY() + 2,
      max(1, this.getLargura() - 2),
      max(2, this.getAltura() - 4),
      2
    );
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
}