class Controles {
  static config = null;
  static teclasPressionadas = new Set();
  static ouvintesAtivos = false;

  constructor() {}

  static carregar(dadosJson) {
    this.config = dadosJson;
    this.inicializarOuvintes();
  }

  static inicializarOuvintes() {
    if (this.ouvintesAtivos || typeof window === "undefined") {
      return;
    }
    this.ouvintesAtivos = true;

    window.addEventListener("keydown", (e) => {
      this.teclasPressionadas.add(e.key.toLowerCase());
      this.teclasPressionadas.add(e.code.toLowerCase());
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }
    });

    window.addEventListener("keyup", (e) => {
      this.teclasPressionadas.delete(e.key.toLowerCase());
      this.teclasPressionadas.delete(e.code.toLowerCase());
    });
  }

  static teclaAtiva(nomeTecla) {
    if (!nomeTecla) return false;
    return this.teclasPressionadas.has(String(nomeTecla).toLowerCase());
  }

  static lerJogador(nomeJogador) {
    const teclas = this.config && this.config[nomeJogador] ? this.config[nomeJogador] : {};
    let dx = 0;
    let dy = 0;
    let tiro = false;

    if (nomeJogador === "jogador1") {
      if (this.teclaAtiva(teclas.esquerda) || this.teclaAtiva("a") || this.teclaAtiva("arrowleft")) {
        dx -= 1;
      }
      if (this.teclaAtiva(teclas.direita) || this.teclaAtiva("d") || this.teclaAtiva("arrowright")) {
        dx += 1;
      }
      if (this.teclaAtiva(teclas.cima) || this.teclaAtiva("w") || this.teclaAtiva("arrowup")) {
        dy -= 1;
      }
      if (this.teclaAtiva(teclas.baixo) || this.teclaAtiva("s") || this.teclaAtiva("arrowdown")) {
        dy += 1;
      }
      tiro =
        this.teclaAtiva(teclas.tiro) ||
        this.teclaAtiva(" ") ||
        this.teclaAtiva("space") ||
        this.teclaAtiva("z");
    } else {
      if (this.teclaAtiva(teclas.esquerda || "j")) {
        dx -= 1;
      }
      if (this.teclaAtiva(teclas.direita || "l")) {
        dx += 1;
      }
      if (this.teclaAtiva(teclas.cima || "i")) {
        dy -= 1;
      }
      if (this.teclaAtiva(teclas.baixo || "k")) {
        dy += 1;
      }
      tiro =
        this.teclaAtiva(teclas.tiro || "+") ||
        this.teclaAtiva("=") ||
        this.teclaAtiva("u");
    }

    return { dx, dy, tiro };
  }
}
