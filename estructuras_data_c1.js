// ---------- Nivel C1: estructuras gramaticales avanzadas ----------
// Enfasis, inversion, oraciones hendidas, condicionales mixtos, modales de
// especulacion sobre el pasado, subjuntivo formal y clausulas de participio.
const TEMAS_C1 = [
  { titulo: "1. Enfasis e inversion", estructuras: [
    { patron: "Never/Rarely/Not only + auxiliar + sujeto + verbo (inversion)", ejemplos: [
      { en: "Never have I seen such a disorganized meeting.", es: "Nunca he visto una reunion tan desorganizada." },
      { en: "Not only did he arrive late, but he also forgot the documents.", es: "No solo llego tarde, sino que ademas se olvido los documentos." },
      { en: "Rarely do we get a chance to travel like this.", es: "Pocas veces tenemos la oportunidad de viajar asi." },
      { en: "Under no circumstances should you ignore the doctor's advice.", es: "Bajo ninguna circunstancia deberias ignorar el consejo del medico." },
      { en: "Little did I know that my car would break down that same day.", es: "Poco sabia yo que mi auto se iba a descomponer ese mismo dia." },
    ]},
    { patron: "It is/was + enfasis + that/who ... (oracion hendida)", ejemplos: [
      { en: "It was John who called the meeting, not me.", es: "Fue John quien convoco la reunion, no yo." },
      { en: "What I need right now is more time, not more money.", es: "Lo que necesito ahora es mas tiempo, no mas dinero." },
      { en: "It was the storm that caused the power outage.", es: "Fue la tormenta la que causo el corte de luz." },
      { en: "What really bothers me is how slow the internet is.", es: "Lo que realmente me molesta es lo lento que es el internet." },
      { en: "It was my friend who convinced me to join the gym.", es: "Fue mi amiga quien me convencio de anotarme en el gimnasio." },
    ]},
  ]},
  { titulo: "2. Condicionales mixtos y modales de especulacion", estructuras: [
    { patron: "If + pasado perfecto, would + verbo (resultado presente)", ejemplos: [
      { en: "If I had studied medicine, I would be a doctor now.", es: "Si hubiera estudiado medicina, ahora seria medico." },
      { en: "If she hadn't quit her job, she would be earning more today.", es: "Si no hubiera dejado su trabajo, hoy estaria ganando mas." },
      { en: "If we had saved back then, we wouldn't be struggling financially now.", es: "Si hubieramos ahorrado en ese entonces, ahora no estariamos con problemas financieros." },
      { en: "If he hadn't crashed the car, he would still have his old job as a driver.", es: "Si no hubiera chocado el auto, todavia tendria su antiguo trabajo de chofer." },
      { en: "If I weren't so busy, I would have finished that project by now.", es: "Si no estuviera tan ocupado, ya habria terminado ese proyecto." },
    ], preguntas: [
      { patron: "If + pasado perfecto, would you ____ now?", ejemplos: [
        { en: "If you had taken that job, would you be happier now?", es: "Si hubieras aceptado ese trabajo, serias mas feliz ahora?" },
        { en: "If she hadn't moved, would she still be living here?", es: "Si no se hubiera mudado, todavia viviria aca?" },
      ]},
    ]},
    { patron: "should have / needn't have + participio (especulacion/arrepentimiento)", ejemplos: [
      { en: "You shouldn't have worried so much about the exam.", es: "No deberias haberte preocupado tanto por el examen." },
      { en: "He needn't have brought an umbrella, it didn't rain at all.", es: "No hacia falta que trajera paraguas, no llovio para nada." },
      { en: "I should have called the mechanic before the long trip.", es: "Deberia haber llamado al mecanico antes del viaje largo." },
      { en: "She shouldn't have ignored the pain in her ankle for so long.", es: "No deberia haber ignorado el dolor en el tobillo por tanto tiempo." },
      { en: "We needn't have rushed, the flight was delayed anyway.", es: "No hacia falta que nos apuraramos, el vuelo se demoro igual." },
    ]},
  ]},
  { titulo: "3. Subjuntivo y clausulas de participio", estructuras: [
    { patron: "It's essential/important that + sujeto + verbo base (subjuntivo formal)", ejemplos: [
      { en: "It's essential that he be informed about the changes.", es: "Es esencial que se le informe sobre los cambios." },
      { en: "I suggest that she see a doctor as soon as possible.", es: "Sugiero que vea a un medico lo antes posible." },
      { en: "It's important that everyone arrive on time for the interview.", es: "Es importante que todos lleguen a tiempo a la entrevista." },
      { en: "The manager insisted that the report be finished by Friday.", es: "El gerente insistio en que el informe estuviera terminado para el viernes." },
      { en: "It's crucial that we be honest about the budget problems.", es: "Es crucial que seamos honestos sobre los problemas de presupuesto." },
    ]},
    { patron: "Having + participio, ... / Feeling/Being + adjetivo, ... (clausula de participio)", ejemplos: [
      { en: "Having finished the report, she left the office early.", es: "Habiendo terminado el informe, se fue de la oficina temprano." },
      { en: "Feeling exhausted after the trip, I decided to take a nap.", es: "Sintiendome exhausto despues del viaje, decidi tomar una siesta." },
      { en: "Having lost his job, he started looking for new opportunities.", es: "Habiendo perdido su trabajo, empezo a buscar nuevas oportunidades." },
      { en: "Being new to the city, she didn't know anyone at first.", es: "Siendo nueva en la ciudad, al principio no conocia a nadie." },
      { en: "Having checked the weather forecast, we decided to cancel the hike.", es: "Habiendo revisado el pronostico del clima, decidimos cancelar la caminata." },
    ]},
  ]},
  { titulo: "4. Enfasis con do/does/did y conectores avanzados", estructuras: [
    { patron: "I do/does/did + verbo base (enfasis)", ejemplos: [
      { en: "I do think we should reconsider the budget.", es: "Realmente creo que deberiamos reconsiderar el presupuesto." },
      { en: "She did warn us about the risks beforehand.", es: "Ella si nos advirtio sobre los riesgos de antemano." },
      { en: "He does try his best, even if the results aren't perfect.", es: "El si se esfuerza al maximo, aunque los resultados no sean perfectos." },
      { en: "I did call the mechanic, but he never answered.", es: "Si llame al mecanico, pero nunca contesto." },
    ]},
    { patron: "Notwithstanding / Given that / In light of (conectores formales)", ejemplos: [
      { en: "Notwithstanding the delays, the project was a success.", es: "A pesar de las demoras, el proyecto fue un exito." },
      { en: "Given that the budget is limited, we need to prioritize.", es: "Dado que el presupuesto es limitado, necesitamos priorizar." },
      { en: "In light of the recent storm, the trip has been postponed.", es: "A la luz de la reciente tormenta, el viaje fue pospuesto." },
      { en: "Provided that the car passes inspection, we can leave tomorrow.", es: "Siempre que el auto pase la inspeccion, podemos salir manana." },
    ]},
  ]},
];

// ---------- Vocabulario C1: academico, formal e idiomatico ----------
const VOCABULARIO_C1 = [
  { categoria: "Verbos academicos", palabras: [
    { en: "to assert", es: "afirmar (con firmeza)" },
    { en: "to undermine", es: "socavar / debilitar" },
    { en: "to substantiate", es: "fundamentar / respaldar con pruebas" },
    { en: "to mitigate", es: "mitigar / atenuar" },
    { en: "to reconcile", es: "conciliar / reconciliar" },
    { en: "to constitute", es: "constituir" },
  ]},
  { categoria: "Idioms mas sofisticados", palabras: [
    { en: "to read between the lines", es: "leer entre lineas" },
    { en: "to play devil's advocate", es: "hacer de abogado del diablo" },
    { en: "to be a double-edged sword", es: "ser un arma de doble filo" },
    { en: "to take something with a grain of salt", es: "tomar algo con pinzas" },
    { en: "to be the tip of the iceberg", es: "ser la punta del iceberg" },
  ]},
  { categoria: "Colocaciones formales", palabras: [
    { en: "to draw a conclusion", es: "llegar a una conclusion" },
    { en: "to pose a threat", es: "representar una amenaza" },
    { en: "to exert influence", es: "ejercer influencia" },
    { en: "to bridge the gap", es: "acortar/cerrar la brecha" },
    { en: "to strike a balance", es: "encontrar un equilibrio" },
  ]},
  { categoria: "Verbos de registro profesional", palabras: [
    { en: "to streamline a process", es: "optimizar/simplificar un proceso" },
    { en: "to spearhead a project", es: "liderar/encabezar un proyecto" },
    { en: "to allocate resources", es: "asignar recursos" },
    { en: "to outsource a task", es: "tercerizar una tarea" },
    { en: "to comply with regulations", es: "cumplir con las normativas" },
  ]},
  { categoria: "Adjetivos de matiz preciso", palabras: [
    { en: "ambiguous", es: "ambiguo" },
    { en: "plausible", es: "plausible/verosimil" },
    { en: "comprehensive", es: "exhaustivo/integral" },
    { en: "redundant", es: "redundante/innecesario" },
    { en: "viable", es: "viable" },
  ]},
];
