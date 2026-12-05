
//Nave del jugador, disparo, vidas, puntos, Game Over.

//Sprites
loadSprite("nave", IMG_NAVE);
loadSprite("balaJugador", IMG_BALA_JUGADOR);
loadSprite("corazon", IMG_CORAZON);

//Musica
const musicaOleada = new Audio(MUSICA_OLEADA);
const musicaJefe = new Audio(MUSICA_JEFE);
const musicaCalma = new Audio(MUSICA_CALMA);
musicaOleada.loop = true;
musicaJefe.loop = true;
musicaCalma.loop = true;
musicaOleada.volume = 0.35;
musicaJefe.volume = 0.4;
musicaCalma.volume = 0.3;

let musicaActual = null;
let musicaSilenciada = false;

function detenerMusica() {
  if (musicaActual) {
    musicaActual.pause();
    musicaActual.currentTime = 0;
    musicaActual = null;
  }


}

function reintentarAlInteractuar() {

  const reintentar = () => {
    document.removeEventListener("keydown", reintentar);
    document.removeEventListener("mousedown", reintentar);
    if (musicaActual && !musicaSilenciada) {
      const intento = musicaActual.play();
      if (intento && intento.catch) intento.catch(() => {});
    }

  };


  document.addEventListener("keydown", reintentar);
  document.addEventListener("mousedown", reintentar);
}

function ponerMusica(pista) {

  if (pista === musicaActual && !pista.paused) return;  
  detenerMusica();
  musicaActual = pista;


  if (!musicaSilenciada) {
    const intento = pista.play();

    if (intento && intento.catch) intento.catch(() => reintentarAlInteractuar());
  }
}

//Tecla M: silencia o reactiva la musica en cualquier pantalla
window.addEventListener("keydown", (ev) => {
  if (ev.key === "m" || ev.key === "M") alternarMusica();
});

function alternarMusica() {
  musicaSilenciada = !musicaSilenciada;
  if (!musicaActual) return;
  if (musicaSilenciada) {
    musicaActual.pause();
  } else {
    const intento = musicaActual.play();
    if (intento && intento.catch) intento.catch(() => {});
  }
}



//Ajustes
const VEL_NAVE = 170;          
const VEL_BALA_JUGADOR = 400;   
const CADENCIA = 0.18;           
const VIDAS_INICIALES = 3;
const TIEMPO_INVULNERABLE = 1.5; 

const PUNTOS_GOLPE = 10;        
const PUNTOS_MUERTE = 100;      
const PUNTOS_JEFE = 1000;      

const MAX_VIDAS = 5;            
const PRIMER_CORAZON = 6;        
const CADA_CORAZON = 18;        
const CADA_CORAZON_FINAL = 14;  
const PUNTOS_CORAZON_LLENO = 200;



//Estado que viaja entre niveles
let estadoJuego = { vidas: VIDAS_INICIALES, puntos: 0 };
let copiaInicioNivel = null;    
let nivelDeLaCopia = 0;

// La nave actual del jugador (para que otros scripts puedan acceder a ella)
let naveJugador = null;

function prepararEstado(nivel) {
  if (nivel === 1) {
    estadoJuego = { vidas: VIDAS_INICIALES, puntos: 0 };
    copiaInicioNivel = null;
    nivelDeLaCopia = 1;
    return;
  }
  if (nivelDeLaCopia === nivel && copiaInicioNivel) {
    // Reinicio del mismo nivel: recupera vidas y puntos del momento de entrar
    estadoJuego = { vidas: copiaInicioNivel.vidas, puntos: copiaInicioNivel.puntos };


  } else {
    // Entrada nueva al nivel: guardamos como estabamos
    copiaInicioNivel = { vidas: estadoJuego.vidas, puntos: estadoJuego.puntos };
    nivelDeLaCopia = nivel;

  }
}



//FUNCION PRINCIPAL
function crearJugador(opciones) {
  const nivel = opciones.nivel;
  const alGolpear = opciones.alGolpear;

  prepararEstado(nivel);
  ponerMusica(musicaOleada);   



  //La nave
  const nave = add([
    sprite("nave"),
    pos(width() * 0.12, height() / 2),
    origin("center"),
    color(1, 1, 1, 1),
    { invulnerable: false, tInvulnerable: 0, tDisparo: 0 },
    "nave",
  ]);

  //HUD (arriba a la derecha)
  const textoPuntos = add([
    text("PUNTOS: " + estadoJuego.puntos, 8),
    pos(width() - 10, 10),
    origin("topright"),
    color(1, 1, 0.6),
  ]);
  const textoVidas = add([
    text("VIDAS: " + estadoJuego.vidas, 8),
    pos(width() - 10, 22),
    origin("topright"),
    color(1, 0.6, 0.6),
  ]);

  add([
    text("M = MUSICA", 6),
    pos(width() - 10, 36),
    origin("topright"),
    color(0.5, 0.5, 0.5),
  ]);

  function sumarPuntos(cantidad) {
    estadoJuego.puntos += cantidad;
    textoPuntos.text = "PUNTOS: " + estadoJuego.puntos;
  }



  //Movimiento (flechas o WASD)
  const MARGEN = 20;
  function mover(dx, dy) {
    nave.move(dx, dy);
    if (nave.pos.x < MARGEN) nave.pos.x = MARGEN;
    if (nave.pos.x > width() - MARGEN) nave.pos.x = width() - MARGEN;

    if (nave.pos.y < MARGEN) nave.pos.y = MARGEN;
    if (nave.pos.y > height() - MARGEN) nave.pos.y = height() - MARGEN;
  }


  keyDown("left",  () => mover(-VEL_NAVE, 0));
  keyDown("right", () => mover(VEL_NAVE, 0));
  keyDown("up",    () => mover(0, -VEL_NAVE));
  keyDown("down",  () => mover(0, VEL_NAVE));
  keyDown("a", () => mover(-VEL_NAVE, 0));
  keyDown("d", () => mover(VEL_NAVE, 0));
  keyDown("w", () => mover(0, -VEL_NAVE));
  keyDown("s", () => mover(0, VEL_NAVE));



  //Disparo (mantener ESPACIO = fuego continuo)
  function disparar() {
    add([
      sprite("balaJugador"),
      pos(nave.pos.x + 22, nave.pos.y),
      origin("center"),
      "balaJugador",
    ]);


  }
  keyDown("space", () => {
    if (nave.tDisparo <= 0) {
      disparar();
      nave.tDisparo = CADENCIA;
    }
  });



  action("balaJugador", (b) => {
    b.move(VEL_BALA_JUGADOR, 0);
    if (b.pos.x > width() + 20) destroy(b);
  });



  //Temporizadores de la nave (disparo e invulnerabilidad)
  action("nave", (n) => {
    if (n.tDisparo > 0) n.tDisparo -= dt();

    if (n.invulnerable) {
      n.tInvulnerable -= dt();
      n.color = rgba(1, 1, 1, Math.floor(time() * 12) % 2 === 0 ? 0.25 : 1);
      if (n.tInvulnerable <= 0) {
        n.invulnerable = false;
        n.color = rgba(1, 1, 1, 1);
      }
    }
  });



  //Daño a la nave
  function recibirDano() {
    if (nave.invulnerable) return;

    estadoJuego.vidas--;
    textoVidas.text = "VIDAS: " + Math.max(estadoJuego.vidas, 0);

    if (estadoJuego.vidas <= 0) {
      go("perder", { nivel: nivel, puntos: estadoJuego.puntos });
      return;
    }
    nave.invulnerable = true;
    nave.tInvulnerable = TIEMPO_INVULNERABLE;
  }

  //Corazones de ayuda (aparecen mientras hay un jefe)
  function soltarCorazon() {
    const y = rand(height() * 0.15, height() * 0.85);
    add([
      sprite("corazon"),
      pos(width() + 10, y),
      origin("center"),
      { t: 0, base: y },
      "corazon",
    ]);
  }

  action("corazon", (c) => {
    c.t += dt();
    c.move(-55, 0);                             
    c.pos.y = c.base + Math.sin(c.t * 3) * 12;   
    if (c.pos.x < -20) destroy(c);
  });

  //Deteccion del jefe: cambia la musica y suelta corazones
  let jefeVisto = false;
  let jefeDerrotado = false;
  let tCorazon = 0;

  action(() => {
  if (jefeDerrotado) return;

    const lista = get("enemigo");
    let hayJefe = false;
    for (let i = 0; i < lista.length; i++) {
      const e = lista[i];
      if ((e.patron === "jefe" || e.esJefe) && e.vida > 0) {
        hayJefe = true;
        break;
      }
    }

    if (hayJefe && !jefeVisto) {
      jefeVisto = true;
      tCorazon = PRIMER_CORAZON;
      ponerMusica(musicaJefe);
    }

    if (hayJefe) {
      tCorazon -= dt();
      if (tCorazon <= 0) {
        if (get("corazon").length === 0) soltarCorazon();
        tCorazon = nivel === 4 ? CADA_CORAZON_FINAL : CADA_CORAZON;
      }
    }

    // Jefe destruido: silencio para celebrar la victoria
    if (jefeVisto && !hayJefe) {
      jefeDerrotado = true;
      detenerMusica();
    }
  });

  //Colisiones
  collides("balaJugador", "enemigo", (b, e) => {
    destroy(b);
    if (e.vida <= 0) return;           

    const antes = e.vida;
    alGolpear(e);                      


    if (e.vida < antes) sumarPuntos(PUNTOS_GOLPE);  
    if (e.vida <= 0) {
      const esJefe = e.esJefe || e.patron === "jefe";
      sumarPuntos(esJefe ? PUNTOS_JEFE : PUNTOS_MUERTE);
    }
  });


  // Bala enemiga vs nave
  collides("nave", "balaEnemiga", (n, b) => {
    destroy(b);
    recibirDano();
  });


  // Chocar con un enemigo (el enemigo NO muere)
  collides("nave", "enemigo", () => {
    recibirDano();
  });

  // Recoger un corazon: +1 vida (o puntos si ya tienes el maximo)
  collides("nave", "corazon", (n, c) => {
    destroy(c);


    let mensaje = "+1 VIDA";
    if (estadoJuego.vidas < MAX_VIDAS) {
      estadoJuego.vidas++;
      textoVidas.text = "VIDAS: " + estadoJuego.vidas;
    } else {
      sumarPuntos(PUNTOS_CORAZON_LLENO);
      mensaje = "+" + PUNTOS_CORAZON_LLENO;
    }
    const aviso = add([
      text(mensaje, 8),
      pos(n.pos.x, n.pos.y - 20),
      origin("center"),
      color(1, 0.5, 0.6),
    ]);
    wait(0.8, () => destroy(aviso));
  });

  naveJugador = nave;
  return nave;
}


// AVISOS DEL JEFE
function ponerAviso(obj, texto, tipo) {
  obj.text = texto;
  if (tipo === "peligro") {
    obj.color = rgba(1, 0.3, 0.3, 1);
  } else if (tipo === "oportunidad") {
    obj.color = rgba(0.4, 1, 0.5, Math.floor(time() * 5) % 2 === 0 ? 1 : 0.55);
  } else {
    obj.color = rgba(1, 0.85, 0.5, 1);
  }
}


// ESCENA: GAME OVER
scene("perder", ({ nivel = 1, puntos = 0 } = {}) => {
  detenerMusica();
  crearFondo();  

  add([
    text("GAME OVER", 24),
    pos(width() / 2, height() / 2 - 40),
    origin("center"),
    color(1, 0.3, 0.3),
  ]);
  add([
    text("Puntos: " + puntos, 12),
    pos(width() / 2, height() / 2),
    origin("center"),
  ]);
  add([
    text("ENTER = Reintentar nivel " + nivel, 8),
    pos(width() / 2, height() / 2 + 35),
    origin("center"),
    color(0.7, 0.8, 1),
  ]);
  add([
    text("ESC = Ir al inicio", 8),
    pos(width() / 2, height() / 2 + 50),
    origin("center"),
    color(0.5, 0.5, 0.5),
  ]);

  keyPress("enter", () => {

    // Reintenta el nivel donde murio, con 3 vidas y los puntos de entrada a ese nivel
    if (nivel > 1 && copiaInicioNivel) {
      copiaInicioNivel.vidas = VIDAS_INICIALES;

    }


    go("nivel" + nivel);
  });
  
  keyPress("escape", () => go("inicio"));
});
