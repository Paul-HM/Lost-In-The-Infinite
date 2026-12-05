
// ESCENA FINAL: "LO LOGRASTE!"
// Se muestra al vencer al jefe del nivel 4, antes de los creditos.


loadSprite("tierra", IMG_TIERRA);

scene("final", () => {
  ponerMusica(musicaCalma);   
  crearFondo();   
  
  

  const puntos = estadoJuego.puntos;
  const vidas = Math.max(estadoJuego.vidas, 0);


  const momentos = [
    { lineas: ["El jefe final ha caido..."],
      tamano: 8, color: [0.7, 0.8, 1], duracion: 4, velocidad: 20 },
    { lineas: ["El agujero de gusano se abre", "una ultima vez..."],
      tamano: 8, color: [0.7, 0.8, 1], duracion: 4.5, velocidad: 70 },
    { lineas: ["La nave acelera hacia la luz!"],
      tamano: 10, color: [1, 1, 1], duracion: 4, velocidad: 280, evento: "nave" },
    { lineas: ["Y entonces... la ven."],
      tamano: 10, color: [0.5, 1, 0.7], duracion: 5, velocidad: 40, evento: "tierra" },
    { lineas: ["Tras cruzar dimensiones caoticas,", "la tripulacion por fin esta en casa."],
      tamano: 8, color: [0.8, 0.9, 1], duracion: 6, velocidad: 15 },
    { lineas: ["LO LOGRASTE!"],
      tamano: 22, color: [1, 0.85, 0.3], duracion: 9999, velocidad: 8, evento: "fin" },

    
  ];


  const Y_TEXTO = height() * 0.2;  

  let paso = -1;
  let tiempo = 0;
  let tTotalFin = 0;
  let textos = [];
  let completas = [];

  let naveFinal = null;
  let tierra = null;
  let tTierra = 0;
  let enFin = false;



  //Efectos
  function destello() {
    const f1 = add([rect(width(), height()), pos(0, 0), color(1, 1, 1, 0.9)]);
    wait(0.12, () => destroy(f1));
    wait(0.3, () => {
      const f2 = add([rect(width(), height()), pos(0, 0), color(1, 1, 1, 0.5)]);
      wait(0.18, () => destroy(f2));
    });


  }

  function aparecerNave() {
    naveFinal = add([
      sprite("nave"),
      pos(width() * 0.12, height() * 0.6),
      origin("center"),
      scale(1.6),
    ]);


  }

  function aparecerTierra() {
    destello();
    tierra = add([
      sprite("tierra"),
      pos(width() * 0.8, height() * 0.6),
      origin("center"),
      scale(0.5),
    ]);


  }

  function mostrarPantallaFinal() {
    enFin = true;

    add([
      text("Puntos finales: " + puntos, 12),
      pos(width() / 2, Y_TEXTO + 34),
      origin("center"),
      color(1, 1, 0.7),
    ]);


    add([
      text("Vidas restantes: " + vidas, 8),
      pos(width() / 2, Y_TEXTO + 54),
      origin("center"),
      color(1, 0.6, 0.6),
    ]);


    add([
      text("ENTER = Ver creditos", 8),
      pos(width() / 2, height() - 18),
      origin("center"),
      color(0.7, 0.8, 1),
    ]);


    destello();
  }

  //Mostrar un momento
  function mostrarMomento(numero) {
    for (let i = 0; i < textos.length; i++) destroy(textos[i]);
    textos = [];
    completas = [];


    const m = momentos[numero];
    velocidadFondo = m.velocidad;
    const espacio = m.tamano + 8;



    for (let i = 0; i < m.lineas.length; i++) {
      const y = Y_TEXTO - ((m.lineas.length - 1) * espacio) / 2 + i * espacio;


      const t = add([
        text(m.lineas[i].substring(0, 1), m.tamano),
        pos(width() / 2, y),
        origin("center"),
        color(m.color[0], m.color[1], m.color[2]),
      ]);


      textos.push(t);
      completas.push(m.lineas[i]);
    }


    if (m.evento === "nave") aparecerNave();
    if (m.evento === "tierra") aparecerTierra();
    if (m.evento === "fin") mostrarPantallaFinal();
  }



  //Control del tiempo
  action(() => {
    tiempo += dt();

    if (paso === -1 || tiempo > momentos[paso].duracion) {
      paso++;
      tiempo = 0;
      mostrarMomento(paso);
    }



    // Maquina de escribir:
    const letras = Math.floor(tiempo * 25) + 1;
    for (let i = 0; i < textos.length; i++) {
      textos[i].text = completas[i].substring(0, letras);
    }



    // La nave avanza hacia la luz con un balanceo suave
    if (naveFinal) {
      naveFinal.pos.x = Math.min(width() * 0.5, naveFinal.pos.x + 14 * dt());
      naveFinal.pos.y = height() * 0.6 + Math.sin(time() * 2) * 4;
    }



    // La Tierra se va acercando
    if (tierra) {
      tTierra += dt();
      const s = Math.min(3.4, 0.5 + tTierra * 0.3);
      tierra.scale = vec2(s, s);
    }



    // Si nadie pulsa nada, pasa a los creditos sola
    if (enFin) {
      tTotalFin += dt();

      if (tTotalFin > 14) go("creditos");
    }

  });



  add([
    text("ESC = Saltar", 6),
    pos(width() / 2, height() - 6),
    origin("center"),
    color(0.5, 0.5, 0.5),
  ]);

  keyPress("enter", () => {

    if (enFin) go("creditos");
  });
  
  keyPress("escape", () => go("creditos"));
});
