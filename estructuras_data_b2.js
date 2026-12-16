// ---------- Nivel B2: estructuras gramaticales ----------
// Un escalon mas arriba de B1: pasiva, estilo indirecto, condicionales 2 y 3,
// clausulas relativas, habitos pasados, causativo y gerundio/infinitivo.
const TEMAS_B2 = [
  { titulo: "1. Voz pasiva y estilo indirecto", estructuras: [
    { patron: "Sujeto + be (is/was) + participio (+ by + agente).", ejemplos: [
      { en: "The report was finished before the deadline.", es: "El informe fue terminado antes de la fecha limite." },
      { en: "My prescription was filled at the pharmacy.", es: "Mi receta fue despachada en la farmacia." },
      { en: "The flight was delayed because of the storm.", es: "El vuelo fue demorado por la tormenta." },
      { en: "The loan was approved last week.", es: "El prestamo fue aprobado la semana pasada." },
      { en: "The roof was repaired by a professional.", es: "El techo fue reparado por un profesional." },
      { en: "The problem was solved quickly by the IT team.", es: "El problema fue resuelto rapido por el equipo de IT." },
    ], preguntas: [
      { patron: "Was/Were ____ + participio?", ejemplos: [
        { en: "Was the report finished on time?", es: "Fue terminado el informe a tiempo?" },
        { en: "Were the tickets refunded?", es: "Fueron reembolsados los pasajes?" },
      ]},
      { patron: "Wasn't/Weren't ____ + participio?", ejemplos: [
        { en: "Wasn't the flight delayed?", es: "No fue demorado el vuelo?" },
        { en: "Weren't the documents sent already?", es: "No fueron enviados los documentos ya?" },
      ]},
    ]},
    { patron: "He/She said (that) + clausula (pasado).", ejemplos: [
      { en: "She said she was feeling better.", es: "Dijo que se sentia mejor." },
      { en: "He said he would call the mechanic.", es: "Dijo que llamaria al mecanico." },
      { en: "My boss said the meeting had been moved to Friday.", es: "Mi jefe dijo que la reunion se habia movido al viernes." },
      { en: "She told me she had already booked the hotel.", es: "Me dijo que ya habia reservado el hotel." },
      { en: "He mentioned that he couldn't pay the rent this month.", es: "Menciono que no podia pagar el alquiler este mes." },
      { en: "My friend said she was going to the gym later.", es: "Mi amiga dijo que iba a ir al gimnasio mas tarde." },
    ], preguntas: [
      { patron: "Did ____ say (that) ____?", ejemplos: [
        { en: "Did she say she was coming?", es: "Dijo ella que venia?" },
        { en: "Did he say he would be late?", es: "Dijo el que iba a llegar tarde?" },
      ]},
      { patron: "Didn't ____ say (that) ____?", ejemplos: [
        { en: "Didn't he say he would call back?", es: "No dijo que iba a devolver la llamada?" },
        { en: "Didn't she say the meeting was cancelled?", es: "No dijo ella que la reunion estaba cancelada?" },
      ]},
    ]},
  ]},
  { titulo: "2. Condicionales 2 y 3", estructuras: [
    { patron: "If + pasado simple, would + verbo.", ejemplos: [
      { en: "If I had more money, I would travel more.", es: "Si tuviera mas dinero, viajaria mas." },
      { en: "If I weren't so busy at work, I would exercise every day.", es: "Si no estuviera tan ocupado en el trabajo, haria ejercicio todos los dias." },
      { en: "If the weather were better, we would go for a hike.", es: "Si el clima fuera mejor, iriamos a hacer una caminata." },
      { en: "If my car worked properly, I wouldn't need a loan.", es: "Si mi auto funcionara bien, no necesitaria un prestamo." },
      { en: "If I lived closer to my family, I would visit more often.", es: "Si viviera mas cerca de mi familia, visitaria mas seguido." },
      { en: "If I knew more English, I would feel more confident at work.", es: "Si supiera mas ingles, me sentiria mas seguro en el trabajo." },
    ], preguntas: [
      { patron: "What would you do if ____?", ejemplos: [
        { en: "What would you do if you won the lottery?", es: "Que harias si te ganaras la loteria?" },
        { en: "What would you do if you lost your job?", es: "Que harias si perdieras tu trabajo?" },
      ]},
      { patron: "Wouldn't you ____ if ____?", ejemplos: [
        { en: "Wouldn't you travel more if you had the chance?", es: "No viajarias mas si tuvieras la oportunidad?" },
        { en: "Wouldn't you feel better if you exercised?", es: "No te sentirias mejor si hicieras ejercicio?" },
      ]},
    ]},
    { patron: "If + pasado perfecto, would have + participio.", ejemplos: [
      { en: "If I had left earlier, I wouldn't have missed the flight.", es: "Si hubiera salido antes, no habria perdido el vuelo." },
      { en: "If she had gone to the doctor sooner, she would have recovered faster.", es: "Si hubiera ido al medico antes, se habria recuperado mas rapido." },
      { en: "If we had saved more, we wouldn't have needed a loan.", es: "Si hubieramos ahorrado mas, no habriamos necesitado un prestamo." },
      { en: "If he had checked the tires, he wouldn't have had a flat.", es: "Si hubiera revisado los neumaticos, no se le habria pinchado una goma." },
      { en: "If I had known about the storm, I would have stayed home.", es: "Si hubiera sabido sobre la tormenta, me habria quedado en casa." },
      { en: "If they had called first, we would have been ready.", es: "Si hubieran llamado antes, habriamos estado listos." },
    ], preguntas: [
      { patron: "Would you have ____ if ____?", ejemplos: [
        { en: "Would you have done the same thing?", es: "Habrias hecho lo mismo?" },
        { en: "Would you have called first?", es: "Habrias llamado antes?" },
      ]},
    ]},
  ]},
  { titulo: "3. Clausulas relativas y habitos pasados", estructuras: [
    { patron: "..., who/which/that ... (clausula relativa)", ejemplos: [
      { en: "The man who fixed my car was very professional.", es: "El hombre que arreglo mi auto fue muy profesional." },
      { en: "My coworker, who just got back from vacation, looks very relaxed.", es: "Mi companero de trabajo, que recien volvio de vacaciones, se ve muy relajado." },
      { en: "The medicine that the doctor gave me worked well.", es: "El medicamento que me dio el medico funciono bien." },
      { en: "The house, which was built in 1950, needs a lot of repairs.", es: "La casa, que fue construida en 1950, necesita muchas reparaciones." },
      { en: "The app that I downloaded keeps crashing.", es: "La aplicacion que descargue se sigue colgando." },
      { en: "My friend, who lives in Spain, is visiting next month.", es: "Mi amiga, que vive en Espana, viene de visita el proximo mes." },
    ]},
    { patron: "I used to / I would + verbo (habito pasado).", ejemplos: [
      { en: "I used to work twelve-hour shifts.", es: "Antes trabajaba turnos de doce horas." },
      { en: "I used to get sick a lot as a kid.", es: "Me enfermaba mucho de chico." },
      { en: "We would spend every summer at the beach.", es: "Pasabamos todos los veranos en la playa." },
      { en: "I used to struggle with money in my twenties.", es: "De joven tenia problemas de dinero." },
      { en: "My grandfather would tell us stories every night.", es: "Mi abuelo nos contaba historias todas las noches." },
      { en: "I used to hang out with my friends every weekend.", es: "Antes salia con mis amigos todos los fines de semana." },
    ], preguntas: [
      { patron: "Did you use to ____?", ejemplos: [
        { en: "Did you use to live here?", es: "Vivias aca antes?" },
        { en: "Did you use to work nights?", es: "Trabajabas de noche antes?" },
      ]},
      { patron: "Didn't you use to ____?", ejemplos: [
        { en: "Didn't you use to play soccer?", es: "No jugabas al futbol antes?" },
        { en: "Didn't you use to live downtown?", es: "No vivias en el centro antes?" },
      ]},
    ]},
  ]},
  { titulo: "4. Causativo y gerundio/infinitivo", estructuras: [
    { patron: "I had/got + objeto + participio.", ejemplos: [
      { en: "I had my car fixed last week.", es: "Hice arreglar mi auto la semana pasada." },
      { en: "I got my eyes checked at the clinic.", es: "Me hice revisar la vista en la clinica." },
      { en: "I'm having my house repainted this month.", es: "Estoy haciendo repintar mi casa este mes." },
      { en: "I had my resume reviewed by a professional.", es: "Hice revisar mi curriculum por un profesional." },
      { en: "I got my phone screen replaced.", es: "Hice cambiar la pantalla de mi telefono." },
      { en: "I had my flight tickets changed.", es: "Hice cambiar mis pasajes de avion." },
    ], preguntas: [
      { patron: "Did you have/get ____ + participio?", ejemplos: [
        { en: "Did you have your car fixed?", es: "Hiciste arreglar tu auto?" },
        { en: "Did you get your hair cut?", es: "Te hiciste cortar el pelo?" },
      ]},
      { patron: "Haven't you had ____ + participio yet?", ejemplos: [
        { en: "Haven't you had your resume reviewed yet?", es: "Todavia no hiciste revisar tu curriculum?" },
        { en: "Haven't you had the roof fixed yet?", es: "Todavia no hiciste arreglar el techo?" },
      ]},
    ]},
    { patron: "verbo + -ing  /  verbo + to + verbo (segun el verbo principal)", ejemplos: [
      { en: "I enjoy working from home.", es: "Disfruto trabajar desde casa." },
      { en: "I decided to see a specialist about my knee.", es: "Decidi ver a un especialista por mi rodilla." },
      { en: "I'm looking forward to traveling next month.", es: "Tengo ganas de viajar el proximo mes." },
      { en: "I avoid spending money on things I don't need.", es: "Evito gastar dinero en cosas que no necesito." },
      { en: "I finally managed to fix the leak myself.", es: "Finalmente logre arreglar la perdida yo mismo." },
      { en: "I can't help worrying about the news lately.", es: "No puedo evitar preocuparme por las noticias ultimamente." },
    ], preguntas: [
      { patron: "Do you enjoy/avoid ____-ing?", ejemplos: [
        { en: "Do you enjoy working from home?", es: "Disfrutas trabajar desde casa?" },
        { en: "Do you avoid spending too much?", es: "Evitas gastar demasiado?" },
      ]},
    ]},
  ]},
];

// ---------- Vocabulario B2: phrasal verbs, idioms y colocaciones ----------
const VOCABULARIO_B2 = [
  { categoria: "Phrasal verbs comunes", palabras: [
    { en: "to come across something", es: "encontrarse con algo por casualidad" },
    { en: "to get over something", es: "superar algo" },
    { en: "to look into something", es: "investigar algo" },
    { en: "to put off something", es: "posponer algo" },
    { en: "to run into someone", es: "encontrarse con alguien por casualidad" },
    { en: "to take after someone", es: "parecerse a alguien (familia)" },
    { en: "to go through something", es: "atravesar/pasar por algo" },
    { en: "to come up with something", es: "ocurrirsele/idear algo" },
  ]},
  { categoria: "Idioms comunes", palabras: [
    { en: "to cost an arm and a leg", es: "costar un ojo de la cara" },
    { en: "to be under the weather", es: "estar un poco enfermo/decaido" },
    { en: "to hit the books", es: "ponerse a estudiar" },
    { en: "to be on the same page", es: "estar de acuerdo / en sintonia" },
    { en: "to call it a day", es: "dejarlo por hoy" },
    { en: "to break the ice", es: "romper el hielo" },
  ]},
  { categoria: "Colocaciones utiles", palabras: [
    { en: "to make a decision", es: "tomar una decision" },
    { en: "to take a risk", es: "tomar un riesgo" },
    { en: "to meet a deadline", es: "cumplir con una fecha limite" },
    { en: "to raise awareness", es: "crear conciencia" },
    { en: "to reach an agreement", es: "llegar a un acuerdo" },
    { en: "to keep in touch", es: "mantenerse en contacto" },
  ]},
  { categoria: "Conectores formales", palabras: [
    { en: "nevertheless", es: "sin embargo / no obstante" },
    { en: "as a result", es: "como resultado" },
    { en: "in spite of", es: "a pesar de" },
    { en: "due to", es: "debido a" },
    { en: "provided that", es: "siempre que / con tal de que" },
    { en: "whereas", es: "mientras que / en cambio" },
  ]},
  { categoria: "Trabajo y negocios", palabras: [
    { en: "a stakeholder", es: "una parte interesada" },
    { en: "to delegate a task", es: "delegar una tarea" },
    { en: "a budget cut", es: "un recorte de presupuesto" },
    { en: "to be understaffed", es: "estar con falta de personal" },
    { en: "to negotiate a contract", es: "negociar un contrato" },
    { en: "a performance review", es: "una evaluacion de desempeno" },
  ]},
  { categoria: "Viajes y turismo", palabras: [
    { en: "a layover", es: "una escala" },
    { en: "to check in / to check out", es: "hacer el check-in / check-out" },
    { en: "a refund", es: "un reembolso" },
    { en: "a tourist trap", es: "una trampa para turistas" },
    { en: "off the beaten path", es: "fuera de los circuitos turisticos comunes" },
    { en: "to book in advance", es: "reservar con anticipacion" },
  ]},
  { categoria: "Tecnologia", palabras: [
    { en: "to back up your files", es: "hacer una copia de seguridad de tus archivos" },
    { en: "a software update", es: "una actualizacion de software" },
    { en: "to go viral", es: "volverse viral" },
    { en: "to troubleshoot", es: "diagnosticar/solucionar un problema tecnico" },
    { en: "a data breach", es: "una filtracion de datos" },
    { en: "user-friendly", es: "facil de usar" },
  ]},
  { categoria: "Dinero y finanzas", palabras: [
    { en: "to live paycheck to paycheck", es: "vivir al dia (sueldo a sueldo)" },
    { en: "to be in debt", es: "estar endeudado" },
    { en: "a down payment", es: "un pago inicial/anticipo" },
    { en: "to invest in something", es: "invertir en algo" },
    { en: "interest rate", es: "tasa de interes" },
    { en: "to save up for something", es: "ahorrar para algo" },
  ]},
];
