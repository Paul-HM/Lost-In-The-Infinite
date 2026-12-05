// Configuracion inicial

kaboom({
  global: true,
  fullscreen: true,
  scale: 2,
  debug: true,
  crisp: true,           
  clearColor: [0, 0, 0.05, 1],
});


// CARGA DE SPRITES

loadSprite("fondo", IMG_FONDO);
loadSprite("estrellas", IMG_ESTRELLAS);

const frases = [
  "Pienso, luego existo... pero quien piensa en el vacio?",
  "Somos polvo de estrellas que se pregunta por que",
  "Mirar el infinito es mirarse a uno mismo",
  "El universo no tiene sentido... se lo ponemos nosotros",
];



let velocidadFondo = 8;   

function crearFondo() {
  velocidadFondo = 8;
  
  const escala = Math.max(width() / 272, height() / 160);
  const ancho = 272 * escala;
  const margenY = (height() - 160 * escala) / 2;

  // Capa 1: nebulosa
  add([
    sprite("fondo"),
    pos(width() / 2, height() / 2),
    origin("center"),
    scale(escala),
  ]);

  // Capa 2: velo oscuro
  add([
    rect(width(), height()),
    pos(0, 0),
    color(0, 0, 0, 0.35),
  ]);

  // Capa 3: dos copias de las estrellas, una al lado de la otra,
  // para que al salir una por la izquierda entre la otra
  for (let i = 0; i < 2; i++) {
    add([
      sprite("estrellas"),
      pos(i * ancho, margenY),
      scale(escala),
      "capaEstrellas",
    ]);
  }

  action("capaEstrellas", (capa) => {
    capa.move(-velocidadFondo, 0);
    if (capa.pos.x <= -ancho) {
      capa.pos.x += ancho * 2;
    }
  });
}


// ESCENA: PANTALLA DE INICIO

scene("inicio", () => {
  ponerMusica(musicaCalma);
  crearFondo();

  // Titulo
  add([
    text("Lost in", 24),
    pos(width() / 2, height() / 2 - 60),
    origin("center"),
  ]);
  add([
    text("the infinite", 14),
    pos(width() / 2, height() / 2 - 35),
    origin("center"),
    color(0.6, 0.7, 1),
  ]);

  // Frase que cambia cada 4 segundos
  const frase = add([
    text(frases[0], 8),
    pos(width() / 2, height() / 2),
    origin("center"),
    color(0.8, 0.8, 0.8),
  ]);

  let indice = 0;
  loop(4, () => {
    indice = (indice + 1) % frases.length;
    frase.text = frases[indice];
  });

  // Aviso parpadeante
  const aviso = add([
    text("Presiona ESPACIO para comenzar", 8),
    pos(width() / 2, height() / 2 + 45),
    origin("center"),
  ]);

  let visible = true;
  loop(0.6, () => {
    visible = !visible;
    if (visible) {
      aviso.text = "Presiona ESPACIO para comenzar";
    } else {
      aviso.text = " ";
    }
  });

  // Opcion de creditos
  add([
    text("C = Ir a creditos", 6),
    pos(width() / 2, height() - 20),
    origin("center"),
    color(0.5, 0.5, 0.5),
  ]);

  // Teclas
  keyPress("space", () => {
    go("intro");
  });
  keyPress("c", () => {
    go("creditos");
  });
});


// ESCENA: CREDITOS EN MOVIMIENTO
scene("creditos", () => {
  ponerMusica(musicaCalma);
  crearFondo();

  const lineas = [
    "Lost in the infinite",
    "",
    "Un viaje por el espacio",
    "que se vuelve una pesadilla",
    "",
    "- DISENO, PROGRAMACION E HISTORIA -",
    "Paula Andrea Hernandez Marin y Julian Andres Diaz Torres",
    "",
    "- HERRAMIENTAS -",
    "HTML5, CSS3 y JavaScript",
    "Kaboom.js",
    "",
    "- FONDOS -",
    "Space Background Pack",
    "por Ansimuz (CC0)",
    "",
    "- ASIGNATURA -",
    "Computacion Grafica",
    "Universidad Tecnologica de Pereira",
    "",
    "Gracias por jugar",
  ];

  // Cada linea empieza debajo de la pantalla
  for (let i = 0; i < lineas.length; i++) {
    add([
      text(lineas[i], 8),
      pos(width() / 2, height() + i * 20),
      origin("center"),
      "credito",
    ]);
  }

  // Todas las lineas suben con move()
  action("credito", (linea) => {
    linea.move(0, -30);
  });

  // Cuando pasa suficiente tiempo, regresa al inicio
  let tiempo = 0;
  action(() => {
    tiempo += dt();
    if (tiempo > 30) {
      go("inicio");
    }
  });

  add([
    text("ESC = Volver", 6),
    pos(width() / 2, height() - 10),
    origin("center"),
    color(0.5, 0.5, 0.5),
  ]);

  keyPress("escape", () => {
    go("inicio");
  });
});


// ESCENA: INTRODUCCION

scene("intro", () => {
  // Fondo por capas. Sus estrellas aceleran y frenan con la historia
  
  crearFondo();

  
  const momentos = [
    {
      lineas: ["Una tripulacion volvia a la Tierra", "tras una mision de exploracion exitosa..."],
      tamano: 8, color: [0.7, 0.8, 1], duracion: 6, velocidad: 15,
    },
    { lineas: [], tamano: 8, color: [1, 1, 1], duracion: 2, velocidad: 15 },
    {
      lineas: ["De repente..."],
      tamano: 8, color: [1, 1, 1], duracion: 3.5, velocidad: 15,
    },
    {
      lineas: ["Se siente una fuerza de atraccion inmensa"],
      tamano: 8, color: [1, 1, 1], duracion: 4.5, velocidad: 60,
    },
    {
      lineas: ["Dicha fuerza resulto ser....."],
      tamano: 8, color: [0.8, 0.8, 0.8], duracion: 4, velocidad: 100,
    },
    { lineas: [], tamano: 8, color: [1, 1, 1], duracion: 2.5, velocidad: 100 },
    {
      lineas: ["UN AGUJERO DE GUSANO"],
      tamano: 18, color: [1, 0.2, 0.2], duracion: 4, velocidad: 250,
    },
    {
      lineas: ["A pesar de los esfuerzos de la nave por escapar,", "terminaron siendo absorbidos..."],
      tamano: 8, color: [1, 1, 1], duracion: 5.5, velocidad: 200,
    },
    {
      lineas: ["Fueron llevados a un plano existencial", "con mundos desconocidos..."],
      tamano: 8, color: [0.7, 0.8, 1], duracion: 5.5, velocidad: 40,
    },
    {
      lineas: ["pero, sorpresivamente,", "el radar aun podia leerlos."],
      tamano: 8, color: [0.5, 1, 0.7], duracion: 5, velocidad: 30,
    },
    {
      lineas: ["Todavia tenian la oportunidad", "de volver a su dimension."],
      tamano: 8, color: [0.5, 1, 0.7], duracion: 5, velocidad: 30,
    },
    {
      lineas: ["Pero para lograrlo tendrian que cruzar", "dimensiones CAOTICAS"],
      tamano: 8, color: [1, 0.5, 0.2], duracion: 5.5, velocidad: 80,
    },
    {
      lineas: ["Y su caos ira aumentando conforme mas", "se acerquen a su destino..."],
      tamano: 8, color: [1, 0.3, 0.2], duracion: 5.5, velocidad: 150,
    },
    {
      lineas: ["La pregunta es....."],
      tamano: 10, color: [0.8, 0.8, 0.8], duracion: 4, velocidad: 20,
    },
    { lineas: [], tamano: 8, color: [1, 1, 1], duracion: 2.5, velocidad: 10 },
    {
      lineas: ["PODRAN LOGRARLO?"],
      tamano: 16, color: [1, 1, 1], duracion: 5, velocidad: 10,
    },
  ];

  // Estado de la secuencia de textos
  let paso = -1;            // momento actual
  let tiempo = 0;           // segundos del momento actual
  let textos = [];          // objetos de texto en pantalla
  let completas = [];       // el texto completo de cada linea

  function mostrarMomento(numero) {
    // Quitamos los textos del momento anterior
    for (let i = 0; i < textos.length; i++) {
      destroy(textos[i]);
    }
    textos = [];
    completas = [];

    const m = momentos[numero];
    velocidadFondo = m.velocidad;
    const espacio = m.tamano + 8;

    for (let i = 0; i < m.lineas.length; i++) {
      const y = height() / 2 - ((m.lineas.length - 1) * espacio) / 2 + i * espacio;
      
      const t = add([
        text(m.lineas[i].substring(0, 1), m.tamano),
        pos(width() / 2, y),
        origin("center"),
        color(m.color[0], m.color[1], m.color[2]),
      ]);
      textos.push(t);
      completas.push(m.lineas[i]);
    }
  }

  action(() => {
    tiempo += dt();

    // Cuando se acaba el momento, pasamos al siguiente
    if (paso === -1 || tiempo > momentos[paso].duracion) {
      paso++;
      tiempo = 0;

      if (paso >= momentos.length) {
        go("juego");
        return;
      }
      mostrarMomento(paso);
    }

    // Efecto de maquina de escribir
    const letras = Math.floor(tiempo * 25) + 1;
    for (let i = 0; i < textos.length; i++) {
      textos[i].text = completas[i].substring(0, letras);
    }
  });

  add([
    text("ESC = Saltar", 6),
    pos(width() / 2, height() - 10),
    origin("center"),
    color(0.5, 0.5, 0.5),
  ]);

  keyPress("escape", () => {
    go("juego");
  });
});


// ESCENA: PANTALLA PUENTE ANTES DEL NIVEL 1
scene("juego", () => {
  crearFondo();

  add([
    text("Lo averiguaremos....", 10),
    pos(width() / 2, height() / 2),
    origin("center"),
  ]);

  add([
    text("ESC = Empezar el juego", 6),
    pos(width() / 2, height() - 20),
    origin("center"),
    color(0.5, 0.5, 0.5),
  ]);

  keyPress("escape", () => {
    go("nivel1");
  });
});



start("inicio");