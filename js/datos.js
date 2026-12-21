/* =====================================================================
   CUADERNO DEL CLUB DEL AUGUREY · datos
   Es el único archivo con contenido: miembros, aventuras, textos y mapa.

   Estados (como en la hoja de cronología): "Finalizado", "Abierto", "Inactivo".
   En el nido: Finalizado = pichón, Abierto = huevo, Inactivo = nido vacío.
   Dibujos de cada miembro: img/ID_1.webp (parado), ID_2 (ojos cerrados),
   ID_3 (saludando), ID_4 (retrato de busto).
   ===================================================================== */

const FORO = "https://hp-avada-kedavra.foroactivo.com";

const MIEMBROS = [
  { id: "hana", nombre: "Hana Park", color: "#7E5BB0", ficha: "/t35865-park-hana",
    linea: "Sanadora en San Mungo y ex Hufflepuff. Planifica todo, odia las sorpresas y daría lo que fuera por los suyos." },
  { id: "woojin", nombre: "Woojin Moon", color: "#2E5E4E", ficha: "/t36688-woojin-moon",
    linea: "Semigigante de más de dos metros, ex Ravenclaw y controlador de plagas en el Ministerio. Tímido, paciente y protector." },
  { id: "elizabeth", nombre: "Elizabeth Atkinson", color: "#4F7FBF", ficha: "/t37678-elizabeth-atkinson",
    linea: "Ex Ravenclaw y pocionista. Tímida y callada, hasta que le preguntan por herbología o pociones." },
  { id: "coraline", nombre: "Coraline Baskerville", color: "#D88AA0", ficha: "/t36640-coraline-baskerville",
    linea: "Hufflepuff de séptimo. Mediadora y resiliente: elige ver lo bueno aunque el mundo no se lo haga fácil." },
  { id: "amanda", nombre: "Amanda Goldgrasp", color: "#D9B84A", ficha: "/t35963-amanda-goldgrasp",
    linea: "Semiduende de Hufflepuff, de tercero. No habla, pero se hace entender con su cuaderno, sus gestos y sus manos siempre ocupadas." },
  { id: "kaelen", nombre: "Kaelen Baker", color: "#C9822E", ficha: "/t36191-18-kaelen-baker",
    linea: "Hufflepuff criado en las calles de Liverpool. Duro por fuera, aprendió a buscarse la vida desde chico." },
  { id: "jennifer", nombre: "Jennifer Harrison", color: "#2F3E6E", ficha: "/t35433-jennifer-harrison",
    linea: "Ravenclaw de séptimo, de sangre pura y criada en Francia. Encantadora cuando se lo propone y difícil de convencer con un no." },
  { id: "max", nombre: "Maximilian Jackson", corto: "Max", color: "#B23A3A", ficha: "/t37399-maximilian-jackson-lewis",
    linea: "Gryffindor de sexto, chico de campo de Bibury. Energía de sobra, una travesura bajo la manga y buen corazón." },
  { id: "alain", nombre: "Alain D. Balsan", color: "#7A1F3D", ficha: "/t35932-balsan-alain-dionysos",
    linea: "Heredero Balsan y Gryffindor de séptimo, de París. Seguro de sí mismo, coqueto y bueno en muchas cosas, aunque él dice que excelente en ninguna." },
  { id: "dalhee", nombre: "Dal Hee Sung", corto: "Dal Hee", color: "#E07A5F", ficha: "/t33663-dal-hee-sung",
    linea: "Ex Hufflepuff nacida en Corea. Competitiva, impaciente y friolenta: siempre lleva abrigo." }
];

/* Cronología, en orden. "con" = miembros del club; "otros" = otros personajes.
   "tema" = enlace al foro (si falta, no se muestra el botón). */
const AVENTURAS = [
  { nombre: "Daehan Minguk", estado: "Finalizado", tipo: "Libre", cuando: "7 de julio de 2032", lugar: "Corea del Sur",
    con: ["hana", "elizabeth"],
    trama: "Hana y Eli se van de vacaciones a Corea: Eli conoce a la familia de Hana, salen de compras y toman juntas una clase de cocina." },
  { nombre: "Los Hijos del Silencio", estado: "Finalizado", tipo: "Misión", cuando: "24 de julio de 2032", lugar: "Staffa, Escocia",
    con: ["hana", "elizabeth"], tema: "/t36276-mision-los-hijos-del-silencio",
    trama: "Una expedición a la isla de Staffa se complica cuando la magia del faro se desestabiliza. Hana casi pierde un brazo y la experiencia las une." },
  { nombre: "La Biblioteca del Tiempo", estado: "Finalizado", tipo: "Oficial", cuando: "agosto de 2032", lugar: "Nimara",
    con: ["amanda", "elizabeth"],
    trama: "Amanda y Eli buscan la biblioteca de un cuento popular y descubren que existe, aunque su saber tiene un precio muy alto." },
  { nombre: "¿El Club del Augurey?", estado: "Finalizado", tipo: "Libre", cuando: "1 de octubre de 2032", lugar: "Terrenos de Hogwarts",
    con: ["hana", "kaelen", "woojin", "coraline"], otros: ["Persefone", "Athanasius"],
    trama: "La primera reunión del club iba a ser una tarde de estudio, pero termina en el Bosque Prohibido, con un hallazgo terrible y una huida." },
  { nombre: "Hogwarts and Dungeons", estado: "Abierto", tipo: "Libre", cuando: "15 de octubre de 2032", lugar: "La Sala de Menesteres",
    con: ["hana", "kaelen", "woojin", "elizabeth", "amanda"], otros: ["Dae"],
    trama: "El club festeja el cumpleaños de Coraline con un juego de mesa que los arrastra a otra realidad, donde cada uno se vuelve un personaje." },
  { nombre: "¡Es una Fiesta!", estado: "Inactivo", tipo: "Gesta", cuando: "30 de octubre de 2032", lugar: "Casa de los Gritos",
    con: ["kaelen", "jennifer", "hana", "amanda", "elizabeth", "coraline"], otros: ["Woojin (como PNJ)"],
    trama: "Fiesta de Halloween en la Casa de los Gritos. Kaelen y Jenni acaban de empezar a salir, y a Cora no le cae nada bien." },
  { nombre: "El estudio de Miss Morgana Blair", estado: "Finalizado", tipo: "Misión", cuando: "noviembre de 2032", lugar: "Hogwarts",
    con: ["elizabeth", "hana", "coraline", "woojin"], tema: "/t36833-mision-el-estudio-de-miss-morgana-blair",
    trama: "En una convención de Herbología faltan dos figuras de la exposición. Investigando, encuentran una transformación maldita y un despacho escondido." },
  { nombre: "Vacaciones Familiares", estado: "Finalizado", tipo: "Oficial", cuando: "diciembre de 2032", lugar: "Bermudas",
    con: ["hana", "woojin"], otros: ["Seokjin"],
    trama: "De vacaciones en las Bermudas, Hana y Woojin destapan una red de estafas de una mujer que se hace pasar por otros con pociones, y con Seokjin la detienen." },
  { nombre: "Baile de Fin de Curso", estado: "Finalizado", tipo: "Acontecimiento", cuando: "junio de 2033", lugar: "Terrenos de Hogwarts",
    con: ["elizabeth", "amanda", "kaelen", "jennifer", "coraline"], otros: ["Samael"],
    trama: "El baile de fin de curso termina a los golpes después de un choque entre Cora y Kaelen, mientras Eli y Samael comparten un momento mágico." },
  { nombre: "Brány Pahy", estado: "Abierto", tipo: "Libre", cuando: "verano de 2033", lugar: "Casa de Matej",
    con: ["amanda", "elizabeth", "jennifer", "coraline", "hana", "dalhee"], otros: ["Matej"],
    trama: "Matej invita a las chicas del Augurey a pasar el verano en su casa, y las ya graduadas Eli y Hana se suman para descansar y planear lo que viene." },
  { nombre: "5 O'clock tea", estado: "Abierto", tipo: "Libre", cuando: "8 de octubre de 2033", lugar: "Hogwarts",
    con: ["coraline", "alain"],
    trama: "Tomando el té, Coraline invita a Alain a sumarse al club. Después se animan a explorar el pasadizo al despacho de Morgana Blair." },
  { nombre: "Mare, per terram", estado: "Abierto", tipo: "Libre", cuando: "13 de octubre de 2033", lugar: "Una playa muggle",
    con: ["hana", "max", "amanda", "coraline", "kaelen", "jennifer"],
    trama: "Kaelen, que había desaparecido después del baile, invita a todos a una playa muggle para festejar su graduación en el ejército británico e intentar hacer las paces." },
  { nombre: "Velvet Bacanal", estado: "Finalizado", tipo: "Libre", cuando: "15 de octubre de 2033", lugar: "Sala de Menesteres",
    con: ["coraline", "max", "alain"],
    trama: "Alain organiza la fiesta de inicio del curso 2033/34 y termina peleado con un Ravenclaw. Max y Cora intervienen." },
  { nombre: "1er partido de la liga de quidditch 2033/2034", estado: "Finalizado", tipo: "Libre", cuando: "16 de octubre de 2033", lugar: "Campo de Quidditch",
    con: ["jennifer", "coraline", "max", "amanda", "kaelen"],
    trama: "Miembros del club juegan en los dos equipos del partido inaugural. Hufflepuff gana por 20 puntos en el último minuto." },
  { nombre: "Un puñetazo por 20 puntos", estado: "Abierto", tipo: "Libre", cuando: "16 de octubre de 2033", lugar: "Campo de Quidditch",
    con: ["coraline", "kaelen", "max"],
    trama: "Después del partido, Max se toma como algo personal un golpe de Kaelen a Tessa. Se arma la pelea y Cora intenta separarlos." },
  { nombre: "Lacrimae Aurorae", estado: "Finalizado", tipo: "Oficial", cuando: "diciembre de 2033", lugar: "Bastión Woodcraft",
    con: ["hana", "woojin"],
    trama: "Hana estudia las hadas del Bastión mientras Woojin revisa una plaga de doxys. Juntos descubren a unos furtivos que usaban un cebo nuevo." },
  { nombre: "Magic Chef", estado: "Abierto", tipo: "Acontecimiento", cuando: "febrero de 2034", lugar: "Hogsmeade",
    con: ["max", "amanda", "jennifer", "elizabeth"], tema: "/t37947-magic-chef-acontecimiento",
    trama: "El club compite en un concurso de cocina por etapas. Jenni y Max ya tienen club de fans." },
  { nombre: "Festival de Invierno", estado: "Abierto", tipo: "Libre", cuando: "febrero de 2034", lugar: "Hogsmeade",
    con: ["max", "elizabeth", "hana", "coraline", "alain"],
    trama: "Hogsmeade se llena de food trucks de Magic Chef para el festival de invierno, y cada uno anda con sus propios planes." },
  { nombre: "Ratas en el Laberinto", estado: "Abierto", tipo: "Misión", cuando: "24 de marzo de 2034", lugar: "Mansión Ashenhall",
    con: ["hana", "elizabeth"], tema: "/t38018-ratas-en-el-laberinto-mision",
    trama: "Hana y Eli entran, junto a otros, en la mansión Ashenhall para averiguar qué está pasando ahí." }
];

/* Lo que dice el augurey en la página «Nosotros». Borrador: cambialo a gusto. */
const DIALOGO = [
  "¡Bienvenidos al Club del Augurey! Empezamos como un grupo de estudio en Hogwarts, en octubre de 2032.",
  "La primera reunión terminó en el Bosque Prohibido. Desde entonces, cada vez que nos juntamos pasa algo.",
  "Somos diez: algunos ya se graduaron y otros siguen en el castillo, pero el club sigue igual.",
  "Más abajo está nuestro nido: cada aventura es uno. Los pichones ya terminaron, los huevos siguen abiertos."
];

/* Mapa: cada nivel tiene su dibujo (img/NOMBRE.webp), las zonas que se agrandan y los pines.
   Posiciones en porcentaje del dibujo: [izquierda, arriba]. */
const MAPA = {
  mundo: { nombre: "El mundo", img: "mapa_mundo",
    zonas: [["uk", "Reino Unido", 45.5, 25.5]],
    pines: [["Daehan Minguk", 86, 37, "Corea del Sur"],
            ["Vacaciones Familiares", 32, 43.5, "Las Bermudas"]] },
  uk: { nombre: "Reino Unido", img: "mapa_uk", padre: "mundo",
    zonas: [["escocia", "Escocia", 48, 21]], pines: [] },
  escocia: { nombre: "Escocia", img: "mapa_escocia", padre: "uk",
    zonas: [["hogwarts", "Hogwarts y Hogsmeade", 36, 32]],
    pines: [["Los Hijos del Silencio", 14, 52, "La isla de Staffa"],
            ["Ratas en el Laberinto", 74, 36, "Mansión Ashenhall, Highlands"]] },
  hogwarts: { nombre: "Hogwarts y Hogsmeade", img: "mapa_hogwarts", padre: "escocia", zonas: [],
    pines: [["Hogwarts and Dungeons", 27, 17, "La Sala de Menesteres"],
            ["Velvet Bacanal", 40, 23, "La Sala de Menesteres"],
            ["5 O'clock tea", 33, 32, "Hogwarts"],
            ["El estudio de Miss Morgana Blair", 66, 44, "Hogwarts, en la convención de Herbología"],
            ["Baile de Fin de Curso", 40, 52, "Terrenos de Hogwarts"],
            ["1er partido de la liga de quidditch 2033/2034", 52, 24, "Campo de Quidditch"],
            ["Un puñetazo por 20 puntos", 60, 31, "Campo de Quidditch"],
            ["¿El Club del Augurey?", 80, 24, "Terrenos de Hogwarts y el Bosque Prohibido"],
            ["¡Es una Fiesta!", 90, 52, "La Casa de los Gritos"],
            ["Magic Chef", 68, 70, "Hogsmeade"],
            ["Festival de Invierno", 80, 79, "Hogsmeade"]] }
};
