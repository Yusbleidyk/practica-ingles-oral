// ---------- Nivel C2: estructuras gramaticales de dominio casi nativo ----------
// Esto ya no es "gramatica nueva" en el sentido clasico: son los recursos que
// usa un hablante nativo para sonar preciso, ironico, persuasivo o formal
// segun la situacion. Es el ultimo escalon antes de ser indistinguible de un
// nativo en una conversacion.
const TEMAS_C2 = [
  { titulo: "1. Preferencias y criticas sobre el pasado", estructuras: [
    { patron: "I would rather have + participio... / ... had better have + participio (critica implicita)", ejemplos: [
      { en: "I would rather have known about the delay beforehand.", es: "Hubiera preferido saber de la demora de antemano." },
      { en: "She would rather have stayed quiet than caused a scene at work.", es: "Hubiera preferido quedarse callada antes que armar un escandalo en el trabajo." },
      { en: "He'd better have called the doctor before things got worse.", es: "Mas le valia haber llamado al medico antes de que empeorara." },
      { en: "I would rather have saved that money than spent it on repairs.", es: "Hubiera preferido ahorrar esa plata antes que gastarla en reparaciones." },
      { en: "They'd better have fixed the roof before the storm hit.", es: "Mas les valia haber arreglado el techo antes de que llegara la tormenta." },
    ]},
  ]},
  { titulo: "2. Estructuras eliticas y formales", estructuras: [
    { patron: "Were it not for + sustantivo, ... / Whatever + sustantivo + may be, ...", ejemplos: [
      { en: "Were it not for her quick thinking, the situation could have been much worse.", es: "Si no fuera por su rapidez mental, la situacion podria haber sido mucho peor." },
      { en: "Whatever the outcome may be, we've done everything we could.", es: "Sea cual sea el resultado, hicimos todo lo que pudimos." },
      { en: "Were it not for the traffic, I would have arrived on time.", es: "Si no fuera por el trafico, habria llegado a horario." },
      { en: "Whatever your opinion may be, the decision has already been made.", es: "Sea cual sea tu opinion, la decision ya esta tomada." },
      { en: "Were it not for my friends' support, I wouldn't have gotten through it.", es: "Si no fuera por el apoyo de mis amigos, no lo habria superado." },
    ]},
  ]},
  { titulo: "3. Preguntas retoricas e ironia", estructuras: [
    { patron: "Who would have thought...? / Isn't it just typical that...?", ejemplos: [
      { en: "Who would have thought the flight would be delayed again?", es: "Quien iba a pensar que el vuelo se iba a demorar de nuevo?" },
      { en: "Isn't it just typical that my computer crashes right before the deadline?", es: "No es tipico que mi computadora se cuelgue justo antes de la fecha limite?" },
      { en: "Who would have guessed the mechanic would find three more problems?", es: "Quien iba a adivinar que el mecanico encontraria tres problemas mas?" },
      { en: "Isn't it ironic that I feel sicker after taking the medicine?", es: "No es ironico que me sienta peor despues de tomar el medicamento?" },
      { en: "Who would have imagined the storm would knock out power for a whole week?", es: "Quien iba a imaginar que la tormenta cortaria la luz por una semana entera?" },
    ]},
  ]},
  { titulo: "4. Matizar con distancia (hedging avanzado)", estructuras: [
    { patron: "One might be forgiven for thinking... / It is not entirely inconceivable that...", ejemplos: [
      { en: "One might be forgiven for thinking the project was doomed from the start.", es: "Se podria perdonar pensar que el proyecto estaba condenado desde el principio." },
      { en: "It is not entirely inconceivable that the delay was avoidable.", es: "No es del todo inconcebible que la demora se pudiera haber evitado." },
      { en: "One could be excused for assuming the news was exaggerated.", es: "Se podria disculpar asumir que la noticia estaba exagerada." },
      { en: "It wouldn't be unreasonable to suspect the repair was unnecessary.", es: "No seria irrazonable sospechar que la reparacion era innecesaria." },
      { en: "One might argue that the symptoms were overlooked for too long.", es: "Se podria argumentar que los sintomas fueron ignorados por demasiado tiempo." },
    ]},
  ]},
  { titulo: "5. Lenguaje figurado y understatement", estructuras: [
    { patron: "not exactly ... / far from ... / less than ... (understatement ironico)", ejemplos: [
      { en: "The repair bill was not exactly cheap.", es: "La factura de la reparacion no fue precisamente barata." },
      { en: "Her reaction to the news was far from calm.", es: "Su reaccion a la noticia estuvo lejos de ser tranquila." },
      { en: "The gym session was not exactly a walk in the park.", es: "La sesion de gimnasio no fue precisamente un paseo." },
      { en: "The internet connection has been less than reliable lately.", es: "La conexion a internet ha sido poco confiable ultimamente." },
      { en: "His explanation was far from convincing.", es: "Su explicacion estuvo lejos de ser convincente." },
    ]},
  ]},
  { titulo: "6. Nominalizacion (registro academico/formal)", estructuras: [
    { patron: "The + nominalizacion + of/in + ... (sustantivacion de verbos)", ejemplos: [
      { en: "The implementation of the new policy has resulted in widespread confusion.", es: "La implementacion de la nueva politica resulto en confusion generalizada." },
      { en: "The deterioration of the roof became evident after the storm.", es: "El deterioro del techo se hizo evidente despues de la tormenta." },
      { en: "The postponement of the trip was unavoidable given the circumstances.", es: "La postergacion del viaje fue inevitable dadas las circunstancias." },
      { en: "The resolution of the dispute took longer than expected.", es: "La resolucion de la disputa tomo mas tiempo del esperado." },
      { en: "The accumulation of medical bills put a strain on our finances.", es: "La acumulacion de facturas medicas tenso nuestras finanzas." },
    ]},
  ]},
  { titulo: "7. Concesion avanzada", estructuras: [
    { patron: "For all its/his/her ..., ... / Much as I ..., ...", ejemplos: [
      { en: "For all its flaws, the plan ultimately succeeded.", es: "A pesar de todos sus defectos, el plan finalmente tuvo exito." },
      { en: "Much as I appreciate your help, I think we need a different approach.", es: "Por mas que aprecio tu ayuda, creo que necesitamos un enfoque diferente." },
      { en: "For all her caution, she still ended up in an accident.", es: "A pesar de toda su precaucion, igual termino en un accidente." },
      { en: "Much as I'd like to stay longer, I really have to get going.", es: "Por mas que me gustaria quedarme mas tiempo, realmente tengo que irme." },
      { en: "For all the warnings, nobody expected the storm to be this bad.", es: "A pesar de todas las advertencias, nadie esperaba que la tormenta fuera tan grave." },
    ]},
  ]},
  { titulo: "8. Registro narrativo nativo", estructuras: [
    { patron: "To cut a long story short, ... / Needless to say, ...", ejemplos: [
      { en: "To cut a long story short, we ended up missing the flight entirely.", es: "Para resumir, terminamos perdiendo el vuelo por completo." },
      { en: "Needless to say, the mechanic wasn't surprised by the diagnosis.", es: "Ni hace falta decir que el mecanico no se sorprendio con el diagnostico." },
      { en: "To make a long story short, the whole project had to be redone.", es: "Para no hacerla larga, todo el proyecto se tuvo que rehacer." },
      { en: "Needless to say, the news left everyone speechless.", es: "Ni hace falta decir que la noticia dejo a todos sin palabras." },
      { en: "To cut a long story short, I ended up at the hospital that night.", es: "Para resumir, esa noche termine en el hospital." },
    ]},
  ]},
];

// ---------- Vocabulario C2: precision nativa ----------
const VOCABULARIO_C2 = [
  { categoria: "Verbos de precision nativa", palabras: [
    { en: "to downplay", es: "minimizar / restarle importancia" },
    { en: "to overstate", es: "exagerar / sobredimensionar" },
    { en: "to capitalize on something", es: "sacar provecho de algo" },
    { en: "to backtrack", es: "retractarse / dar marcha atras" },
    { en: "to second-guess", es: "dudar de / cuestionar a posteriori" },
    { en: "to gloss over something", es: "pasar por alto algo (a proposito)" },
  ]},
  { categoria: "Modismos nativos avanzados", palabras: [
    { en: "to be a blessing in disguise", es: "ser una bendicion disfrazada (algo malo que termina siendo bueno)" },
    { en: "to go the extra mile", es: "hacer un esfuerzo extra" },
    { en: "to be on thin ice", es: "estar en terreno peligroso / al borde del limite" },
    { en: "to add insult to injury", es: "para colmo de males" },
    { en: "to be at a crossroads", es: "estar en una encrucijada" },
  ]},
  { categoria: "Matices de registro (adverbios)", palabras: [
    { en: "candidly", es: "francamente / con sinceridad" },
    { en: "arguably", es: "podria decirse que / posiblemente" },
    { en: "ostensibly", es: "aparentemente (pero con duda implicita)" },
    { en: "admittedly", es: "hay que admitir que" },
    { en: "invariably", es: "invariablemente / siempre sin excepcion" },
  ]},
  { categoria: "Expresiones idiomaticas de registro alto", palabras: [
    { en: "to be a far cry from something", es: "estar muy lejos de ser algo" },
    { en: "to leave no stone unturned", es: "no dejar nada sin revisar / agotar todos los recursos" },
    { en: "to be the exception rather than the rule", es: "ser la excepcion y no la regla" },
    { en: "to take something at face value", es: "tomar algo tal como se presenta, sin cuestionarlo" },
    { en: "to be par for the course", es: "ser lo esperable/normal en esas circunstancias" },
  ]},
];
