// ---------- Nivel A2: un escalon mas arriba de A1 ----------
// Pasado simple, planes de futuro (going to / presente continuo con valor
// futuro), comparativos/superlativos y obligacion con "have to". Con esto
// se completa la base antes de pasar a B1.
const TEMAS_A2 = [
  { titulo: "1. Hablar del pasado", estructuras: [
    { patron: "I ____ (pasado) yesterday / last ____.", ejemplos: [
      { en: "I worked yesterday.", es: "Trabaje ayer." },
      { en: "I watched a movie last night.", es: "Mire una pelicula anoche." },
      { en: "I visited my parents last weekend.", es: "Visite a mis padres el fin de semana pasado." },
      { en: "I traveled to Lima last year.", es: "Viaje a Lima el anio pasado." },
      { en: "I studied English last month.", es: "Estudie ingles el mes pasado." },
      { en: "I cooked dinner last night.", es: "Cocine la cena anoche." },
    ], preguntas: [
      { patron: "Did you ____ yesterday?", ejemplos: [
        { en: "Did you work yesterday?", es: "Trabajaste ayer?" },
        { en: "Did she travel last year?", es: "Viajo ella el anio pasado?" },
      ]},
    ]},
    { patron: "I didn't ____ (verbo base).", ejemplos: [
      { en: "I didn't sleep well.", es: "No dormi bien." },
      { en: "I didn't go to work.", es: "No fui al trabajo." },
      { en: "I didn't see the message.", es: "No vi el mensaje." },
      { en: "I didn't have time.", es: "No tuve tiempo." },
      { en: "I didn't finish the report.", es: "No termine el informe." },
      { en: "I didn't call her.", es: "No la llame." },
    ], preguntas: [
      { patron: "Didn't you ____?", ejemplos: [
        { en: "Didn't you finish the report?", es: "No terminaste el informe?" },
        { en: "Didn't he call you back?", es: "No te devolvio la llamada?" },
      ]},
    ]},
    { patron: "When I was ____, I ____ (pasado).", ejemplos: [
      { en: "When I was a child, I lived in the countryside.", es: "Cuando era nino/a, vivia en el campo." },
      { en: "When I was young, I played soccer every day.", es: "Cuando era joven, jugaba al futbol todos los dias." },
      { en: "When I was a student, I studied a lot.", es: "Cuando era estudiante, estudiaba mucho." },
      { en: "When I was in school, I had many friends.", es: "Cuando estaba en la escuela, tenia muchos amigos." },
      { en: "When I was ten, I learned to swim.", es: "Cuando tenia diez anios, aprendi a nadar." },
      { en: "When I was at university, I worked part-time.", es: "Cuando estaba en la universidad, trabajaba medio tiempo." },
    ], preguntas: [
      { patron: "What did you do when you were ____?", ejemplos: [
        { en: "What did you do when you were a child?", es: "Que hacias cuando eras nino/a?" },
        { en: "Where did you live when you were young?", es: "Donde vivias cuando eras joven?" },
      ]},
    ]},
  ]},
  { titulo: "2. Planes y futuro", estructuras: [
    { patron: "I'm going to ____ (verbo) ____ (tiempo futuro).", ejemplos: [
      { en: "I'm going to visit my family next week.", es: "Voy a visitar a mi familia la proxima semana." },
      { en: "I'm going to study tonight.", es: "Voy a estudiar esta noche." },
      { en: "I'm going to buy a new phone soon.", es: "Voy a comprar un telefono nuevo pronto." },
      { en: "I'm going to travel next summer.", es: "Voy a viajar el proximo verano." },
      { en: "I'm going to clean the house tomorrow.", es: "Voy a limpiar la casa manana." },
      { en: "I'm going to start a new job next month.", es: "Voy a empezar un trabajo nuevo el proximo mes." },
    ], preguntas: [
      { patron: "Are you going to ____?", ejemplos: [
        { en: "Are you going to travel next summer?", es: "Vas a viajar el proximo verano?" },
        { en: "Is he going to start a new job?", es: "Va el a empezar un trabajo nuevo?" },
      ]},
    ]},
    { patron: "I'm ____-ing ____ (dia/evento ya organizado).", ejemplos: [
      { en: "I'm meeting my friends on Saturday.", es: "Me voy a juntar con mis amigos el sabado." },
      { en: "I'm having dinner with my family tonight.", es: "Voy a cenar con mi familia esta noche." },
      { en: "I'm flying to Bogota next Monday.", es: "Voy a volar a Bogota el proximo lunes." },
      { en: "I'm starting a course next week.", es: "Voy a empezar un curso la proxima semana." },
      { en: "I'm seeing the doctor tomorrow.", es: "Voy a ver al medico manana." },
      { en: "I'm visiting my grandmother this weekend.", es: "Voy a visitar a mi abuela este fin de semana." },
    ], preguntas: [
      { patron: "What are you doing this weekend?", ejemplos: [
        { en: "What are you doing this weekend?", es: "Que vas a hacer este fin de semana?" },
        { en: "Are you seeing the doctor tomorrow?", es: "Vas a ver al medico manana?" },
      ]},
    ]},
    { patron: "I think it will ____ (verbo base).", ejemplos: [
      { en: "I think it will rain tomorrow.", es: "Creo que va a llover manana." },
      { en: "I think it will be difficult.", es: "Creo que va a ser dificil." },
      { en: "I think it will take two hours.", es: "Creo que va a tardar dos horas." },
      { en: "I think it will be a good opportunity.", es: "Creo que va a ser una buena oportunidad." },
      { en: "I think it will cost a lot of money.", es: "Creo que va a costar mucho dinero." },
      { en: "I think it will help a lot.", es: "Creo que va a ayudar mucho." },
    ], preguntas: [
      { patron: "Do you think it will ____?", ejemplos: [
        { en: "Do you think it will rain tomorrow?", es: "Crees que va a llover manana?" },
        { en: "Do you think it will be expensive?", es: "Crees que va a ser caro?" },
      ]},
    ]},
  ]},
  { titulo: "3. Comparar y describir", estructuras: [
    { patron: "____ is ____er / more ____ than ____.", ejemplos: [
      { en: "My brother is taller than me.", es: "Mi hermano es mas alto que yo." },
      { en: "This city is bigger than my hometown.", es: "Esta ciudad es mas grande que mi ciudad natal." },
      { en: "This job is more interesting than my old one.", es: "Este trabajo es mas interesante que el anterior." },
      { en: "My new phone is faster than the old one.", es: "Mi telefono nuevo es mas rapido que el viejo." },
      { en: "This restaurant is cheaper than that one.", es: "Este restaurante es mas barato que ese." },
      { en: "English is easier than I thought.", es: "El ingles es mas facil de lo que pensaba." },
    ], preguntas: [
      { patron: "Is ____ ____er than ____?", ejemplos: [
        { en: "Is your city bigger than mine?", es: "Es tu ciudad mas grande que la mia?" },
        { en: "Is this restaurant cheaper than that one?", es: "Es este restaurante mas barato que ese?" },
      ]},
    ]},
    { patron: "____ is the ____est / most ____ ____ I know.", ejemplos: [
      { en: "This is the best restaurant I know.", es: "Este es el mejor restaurante que conozco." },
      { en: "He is the tallest person in my family.", es: "El es la persona mas alta de mi familia." },
      { en: "This is the most expensive phone in the store.", es: "Este es el telefono mas caro de la tienda." },
      { en: "That was the worst day of my life.", es: "Ese fue el peor dia de mi vida." },
      { en: "She is the smartest student in the class.", es: "Ella es la estudiante mas inteligente de la clase." },
      { en: "This is the most beautiful place I've visited.", es: "Este es el lugar mas lindo que visite." },
    ], preguntas: [
      { patron: "Is this the best/most ____ you know?", ejemplos: [
        { en: "Is this the best restaurant you know?", es: "Es este el mejor restaurante que conoces?" },
        { en: "Is he the tallest person in your family?", es: "Es el la persona mas alta de tu familia?" },
      ]},
    ]},
    { patron: "I have to ____ (obligacion).", ejemplos: [
      { en: "I have to work tomorrow.", es: "Tengo que trabajar manana." },
      { en: "I have to finish this report today.", es: "Tengo que terminar este informe hoy." },
      { en: "I have to go to the doctor.", es: "Tengo que ir al medico." },
      { en: "I have to clean my room.", es: "Tengo que limpiar mi habitacion." },
      { en: "I have to pay the rent.", es: "Tengo que pagar el alquiler." },
      { en: "I have to study for the exam.", es: "Tengo que estudiar para el examen." },
    ], preguntas: [
      { patron: "Do you have to ____?", ejemplos: [
        { en: "Do you have to work tomorrow?", es: "Tenes que trabajar manana?" },
        { en: "Does she have to study for the exam?", es: "Tiene ella que estudiar para el examen?" },
      ]},
    ]},
  ]},
];

// ---------- Vocabulario por tema (A2) ----------
const VOCABULARIO_A2 = [
  { categoria: "Transporte", palabras: [
    { en: "bus, train, subway", es: "colectivo/bus, tren, subte" },
    { en: "to take the bus", es: "tomar el colectivo" },
    { en: "a ticket", es: "un boleto/pasaje" },
    { en: "to miss the bus", es: "perder el colectivo" },
    { en: "a taxi / a ride-share", es: "un taxi / un viaje compartido" },
    { en: "traffic light", es: "semaforo" },
  ]},
  { categoria: "Clima", palabras: [
    { en: "it's sunny / it's cloudy", es: "hace sol / esta nublado" },
    { en: "it's raining / it's snowing", es: "esta lloviendo / esta nevando" },
    { en: "it's windy", es: "hay viento" },
    { en: "it's hot / it's cold", es: "hace calor / hace frio" },
    { en: "the weather forecast", es: "el pronostico del tiempo" },
  ]},
  { categoria: "Compras y tiendas", palabras: [
    { en: "a receipt", es: "un recibo/ticket" },
    { en: "on sale / a discount", es: "en oferta / un descuento" },
    { en: "to try something on", es: "probarse algo" },
    { en: "a fitting room", es: "un probador" },
    { en: "to return something", es: "devolver algo" },
    { en: "cash / credit card", es: "efectivo / tarjeta de credito" },
  ]},
  { categoria: "Salud basica", palabras: [
    { en: "to have a headache", es: "tener dolor de cabeza" },
    { en: "to have a fever", es: "tener fiebre" },
    { en: "to feel sick", es: "sentirse mal" },
    { en: "to make an appointment", es: "pedir un turno/cita" },
    { en: "a pharmacy", es: "una farmacia" },
    { en: "medicine", es: "medicamento" },
  ]},
  { categoria: "Tecnologia basica", palabras: [
    { en: "to charge the phone", es: "cargar el telefono" },
    { en: "to send a message", es: "enviar un mensaje" },
    { en: "to download an app", es: "descargar una aplicacion" },
    { en: "a password", es: "una contrasena" },
    { en: "to turn on / turn off", es: "prender / apagar" },
  ]},
  { categoria: "Estudios y educacion", palabras: [
    { en: "a classroom", es: "un salon de clases" },
    { en: "homework", es: "tarea" },
    { en: "an exam", es: "un examen" },
    { en: "to pass / to fail", es: "aprobar / reprobar" },
    { en: "a subject", es: "una materia" },
    { en: "to take a course", es: "tomar un curso" },
  ]},
  { categoria: "Viajes basicos", palabras: [
    { en: "a suitcase", es: "una valija" },
    { en: "a passport", es: "un pasaporte" },
    { en: "to book a hotel", es: "reservar un hotel" },
    { en: "a round-trip ticket", es: "un pasaje de ida y vuelta" },
    { en: "to check in", es: "hacer el check-in" },
  ]},
  { categoria: "Emociones basicas", palabras: [
    { en: "excited, nervous", es: "emocionado, nervioso" },
    { en: "bored, surprised", es: "aburrido, sorprendido" },
    { en: "worried, relaxed", es: "preocupado, relajado" },
    { en: "proud", es: "orgulloso" },
  ]},
];
