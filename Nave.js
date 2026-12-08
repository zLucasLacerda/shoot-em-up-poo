class Nave extends Entidade {
  #velocidade;
  #mira;
  #energia;
  #energiaMaxima;
  #cooldown;
  #ultimoTiro;
  #invencivelAte;
  #tiroRapidoAte;
  #escudoAte;
  #spriteBala;

  constructor(x, y, l, a, vel, mira, energia, sprite = null, spriteBala = null) {
    super(x, y, l, a, sprite);
    this.#velocidade = vel;
    this.#mira = mira;
    this.#energia = energia;
    this.#energiaMaxima = energia;
    this.#cooldown = 280;
    this.#ultimoTiro = 0;
    this.#invencivelAte = 0;
    this.#tiroRapidoAte = 0;
    this.#escudoAte = 0;
    this.#spriteBala = spriteBala;
  }

  show() {
    const agora = millis();
    if (this.estaInvencivel() && Math.floor(agora / 80) % 2 === 0) {
      return;
    }

    push();
    if (this.temEscudo()) {
      noFill();
      stroke("#38bdf8");
      strokeWeight(3);
      ellipse(
        this.getPosX() + this.getLargura() / 2,
        this.getPosY() + this.getAltura() / 2,
        this.getLargura() + 18,
        this.getAltura() + 18
      );
    }

    if (this.getSprite()) {
      super.show();
    } else {
      noStroke();
      fill("#38bdf8");
      const cx = this.getPosX() + this.getLargura() / 2;
      const topY = this.getPosY();
      const botY = this.getPosY() + this.getAltura();
      triangle(
        cx,
        topY,
        this.getPosX(),
        botY,
        this.getPosX() + this.getLargura(),
        botY
      );
      fill("#e0f2fe");
      ellipse(cx, topY + this.getAltura() * 0.55, 10, 14);
    }
    pop();
  }

  mover(sentido) {
    const novoX = constrain(
      this.getPosX() + sentido.dx * this.#velocidade,
      0,
      width - this.getLargura()
    );
    const novoY = constrain(
      this.getPosY() + sentido.dy * this.#velocidade,
      0,
      height - this.getAltura()
    );
    this.setPosX(novoX);
    this.setPosY(novoY);
  }

  atirar() {
    const agora = millis();
    const cooldownAtual = this.temTiroRapido()
      ? this.#cooldown * 0.45
      : this.#cooldown;

    if (agora - this.#ultimoTiro < cooldownAtual) {
      return [];
    }

    this.#ultimoTiro = agora;

    const larguraBala = this.#spriteBala ? 24 : 6;
    const alturaBala = this.#spriteBala ? 28 : 16;
    const centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    const topoY = this.getPosY() - alturaBala * 0.7;

    if (this.temTiroRapido()) {
      const velY = 9;
      const velLateral = 2.2;
      const anguloLateral = Math.atan2(velLateral, velY);

      return [
        new Bala(
          centroX,
          topoY,
          larguraBala,
          alturaBala,
          velY,
          12,
          "#facc15",
          "player",
          this.#spriteBala,
          0,
          0
        ),
        new Bala(
          centroX - 16,
          topoY + 8,
          larguraBala,
          alturaBala,
          velY,
          10,
          "#facc15",
          "player",
          this.#spriteBala,
          -velLateral,
          -anguloLateral
        ),
        new Bala(
          centroX + 16,
          topoY + 8,
          larguraBala,
          alturaBala,
          velY,
          10,
          "#facc15",
          "player",
          this.#spriteBala,
          velLateral,
          anguloLateral
        ),
      ];
    }

    return [
      new Bala(
        centroX,
        topoY,
        larguraBala,
        alturaBala,
        8,
        10,
        "#00f0ff",
        "player",
        this.#spriteBala,
        0,
        0
      ),
    ];
  }

  receberDano(dano) {
    const agora = millis();
    if (agora < this.#invencivelAte || this.temEscudo()) {
      return false;
    }

    this.#energia = max(0, this.#energia - dano);
    this.#invencivelAte = agora + 800;
    return true;
  }

  recuperarEnergia(valor) {
    this.#energia = min(this.#energiaMaxima, this.#energia + valor);
  }

  ativarTiroRapido(duracaoMs = 8000) {
    this.#tiroRapidoAte = millis() + duracaoMs;
  }

  ativarEscudo(duracaoMs = 7000) {
    this.#escudoAte = millis() + duracaoMs;
  }

  estaInvencivel() {
    return millis() < this.#invencivelAte;
  }

  temTiroRapido() {
    return millis() < this.#tiroRapidoAte;
  }

  temEscudo() {
    return millis() < this.#escudoAte;
  }

  tempoRestanteTiroRapido() {
    return max(0, Math.ceil((this.#tiroRapidoAte - millis()) / 1000));
  }

  tempoRestanteEscudo() {
    return max(0, Math.ceil((this.#escudoAte - millis()) / 1000));
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setMira(m) {
    this.#mira = m;
  }

  getMira() {
    return this.#mira;
  }

  getEnergia() {
    return this.#energia;
  }

  setEnergia(x) {
    this.#energia = constrain(x, 0, this.#energiaMaxima);
  }

  getEnergiaMaxima() {
    return this.#energiaMaxima;
  }

  setEnergiaMaxima(maxEnergia) {
    this.#energiaMaxima = maxEnergia;
  }

  setCooldown(ms) {
    this.#cooldown = ms;
  }

  getCooldown() {
    return this.#cooldown;
  }

  setUltimoTiro(ms) {
    this.#ultimoTiro = ms;
  }

  getUltimoTiro() {
    return this.#ultimoTiro;
  }

  setSpriteBala(spriteBala) {
    this.#spriteBala = spriteBala;
  }

  getSpriteBala() {
    return this.#spriteBala;
  }
}
