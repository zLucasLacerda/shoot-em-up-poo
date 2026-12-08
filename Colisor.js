class Colisor {
  constructor() {}

  static verificar(objeto, rival) {
    const bx = objeto.getPosX();
    const by = objeto.getPosY();
    const lb = objeto.getLargura();
    const ab = objeto.getAltura();
    const rx = rival.getPosX();
    const ry = rival.getPosY();
    const rl = rival.getLargura();
    const ra = rival.getAltura();

    if (typeof collideRectRect === "function") {
      return collideRectRect(bx, by, lb, ab, rx, ry, rl, ra);
    }

    return bx < rx + rl && bx + lb > rx && by < ry + ra && by + ab > ry;
  }

  static verificarLimites(entidade, larguraTela, alturaTela) {
    const x = constrain(entidade.getPosX(), 0, larguraTela - entidade.getLargura());
    const y = constrain(entidade.getPosY(), 0, alturaTela - entidade.getAltura());
    entidade.setPosX(x);
    entidade.setPosY(y);
  }
}