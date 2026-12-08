class Entidade {
  #posX;
  #posY;
  #largura;
  #altura;
  #sprite;

  constructor(x, y, l, a, sprite = null) {
    this.#posX = x;
    this.#posY = y;
    this.#largura = l;
    this.#altura = a;
    this.#sprite = sprite;
  }

  show() {
    if (this.#sprite) {
      image(this.#sprite, this.#posX, this.#posY, this.#largura, this.#altura);
    } else {
      fill("white");
      rect(this.#posX, this.#posY, this.#largura, this.#altura);
    }
  }

  getPosX() {
    return this.#posX;
  }

  setPosX(x) {
    this.#posX = x;
  }

  getPosY() {
    return this.#posY;
  }

  setPosY(y) {
    this.#posY = y;
  }

  getLargura() {
    return this.#largura;
  }

  setLargura(l) {
    this.#largura = l;
  }

  getAltura() {
    return this.#altura;
  }

  setAltura(a) {
    this.#altura = a;
  }

  getSprite() {
    return this.#sprite;
  }

  setSprite(sprite) {
    this.#sprite = sprite;
  }

  getTipo() {
    return this.constructor.name;
  }
}
