// ---------- Nivel A1: el punto de partida (nivel cero) ----------
// Estructuras mas basicas del ingles: verbo to be, presente simple, rutinas,
// there is/there are y can. La idea es memorizar estos patrones primero,
// porque son los "ladrillos" que se usan despues en todos los niveles.
const TEMAS_A1 = [
  { titulo: "1. Hablar de vos mismo", estructuras: [
    { patron: "I am ____ (adjetivo o sustantivo).", ejemplos: [
      { en: "I am a teacher.", es: "Soy profesor/a." },
      { en: "I am tired.", es: "Estoy cansado/a." },
      { en: "I am from Chile.", es: "Soy de Chile." },
      { en: "I am married.", es: "Estoy casado/a." },
      { en: "I am thirty years old.", es: "Tengo treinta anios." },
      { en: "I am ready.", es: "Estoy listo/a." },
    ], preguntas: [
      { patron: "Are you ____?", ejemplos: [
        { en: "Are you a student?", es: "Eres estudiante?" },
        { en: "Are you ready?", es: "Estas listo/a?" },
      ]},
    ]},
    { patron: "My ____ is ____.", ejemplos: [
      { en: "My name is Ana.", es: "Mi nombre es Ana." },
      { en: "My phone number is 555-1234.", es: "Mi numero de telefono es 555-1234." },
      { en: "My job is nurse.", es: "Mi trabajo es enfermera." },
      { en: "My favorite color is blue.", es: "Mi color favorito es azul." },
      { en: "My birthday is in March.", es: "Mi cumpleanos es en marzo." },
      { en: "My address is Main Street 45.", es: "Mi direccion es Calle Principal 45." },
    ], preguntas: [
      { patron: "What is your ____?", ejemplos: [
        { en: "What is your name?", es: "Cual es tu nombre?" },
        { en: "What is your phone number?", es: "Cual es tu numero de telefono?" },
      ]},
    ]},
    { patron: "This is my ____. / These are my ____.", ejemplos: [
      { en: "This is my house.", es: "Esta es mi casa." },
      { en: "This is my phone.", es: "Este es mi telefono." },
      { en: "These are my keys.", es: "Estas son mis llaves." },
      { en: "This is my brother.", es: "Este es mi hermano." },
      { en: "These are my children.", es: "Estos son mis hijos." },
      { en: "This is my car.", es: "Este es mi auto." },
    ], preguntas: [
      { patron: "Is this your ____? / Are these your ____?", ejemplos: [
        { en: "Is this your bag?", es: "Es esta tu bolsa?" },
        { en: "Are these your keys?", es: "Son estas tus llaves?" },
      ]},
    ]},
  ]},
  { titulo: "2. Tu rutina diaria", estructuras: [
    { patron: "I ____ (verbo) every day.", ejemplos: [
      { en: "I wake up early every day.", es: "Me despierto temprano todos los dias." },
      { en: "I work every day.", es: "Trabajo todos los dias." },
      { en: "I study English every day.", es: "Estudio ingles todos los dias." },
      { en: "I cook dinner every day.", es: "Cocino la cena todos los dias." },
      { en: "I clean the house every day.", es: "Limpio la casa todos los dias." },
      { en: "I check my phone every day.", es: "Reviso mi telefono todos los dias." },
    ], preguntas: [
      { patron: "Do you ____ every day?", ejemplos: [
        { en: "Do you study English every day?", es: "Estudias ingles todos los dias?" },
        { en: "Does he work every day?", es: "Trabaja el todos los dias?" },
      ]},
    ]},
    { patron: "I ____ (verbo) at ____ (hora).", ejemplos: [
      { en: "I wake up at seven.", es: "Me despierto a las siete." },
      { en: "I have breakfast at eight.", es: "Desayuno a las ocho." },
      { en: "I start work at nine.", es: "Empiezo a trabajar a las nueve." },
      { en: "I have lunch at one.", es: "Almuerzo a la una." },
      { en: "I finish work at six.", es: "Termino de trabajar a las seis." },
      { en: "I go to bed at eleven.", es: "Me acuesto a las once." },
    ], preguntas: [
      { patron: "What time do you ____?", ejemplos: [
        { en: "What time do you wake up?", es: "A que hora te despiertas?" },
        { en: "What time does she finish work?", es: "A que hora termina ella de trabajar?" },
      ]},
    ]},
    { patron: "I don't ____ (verbo base).", ejemplos: [
      { en: "I don't smoke.", es: "No fumo." },
      { en: "I don't drive.", es: "No manejo." },
      { en: "I don't like coffee.", es: "No me gusta el cafe." },
      { en: "I don't eat meat.", es: "No como carne." },
      { en: "I don't have a car.", es: "No tengo auto." },
      { en: "I don't speak French.", es: "No hablo frances." },
    ], preguntas: [
      { patron: "Don't you ____?", ejemplos: [
        { en: "Don't you like coffee?", es: "No te gusta el cafe?" },
        { en: "Doesn't he drive?", es: "El no maneja?" },
      ]},
    ]},
  ]},
  { titulo: "3. Describir tu entorno", estructuras: [
    { patron: "There is a/an ____ in/on/near ____.", ejemplos: [
      { en: "There is a park near my house.", es: "Hay un parque cerca de mi casa." },
      { en: "There is a bank on this street.", es: "Hay un banco en esta calle." },
      { en: "There is a supermarket near here.", es: "Hay un supermercado cerca de aca." },
      { en: "There is a bathroom upstairs.", es: "Hay un bano arriba." },
      { en: "There is a hospital close by.", es: "Hay un hospital cerca." },
      { en: "There is a table in the kitchen.", es: "Hay una mesa en la cocina." },
    ], preguntas: [
      { patron: "Is there a ____ near here?", ejemplos: [
        { en: "Is there a pharmacy near here?", es: "Hay una farmacia cerca de aca?" },
        { en: "Is there a bathroom upstairs?", es: "Hay un bano arriba?" },
      ]},
    ]},
    { patron: "There are ____ ____ (sustantivo plural) in ____.", ejemplos: [
      { en: "There are two bedrooms in my house.", es: "Hay dos dormitorios en mi casa." },
      { en: "There are many people at the market.", es: "Hay mucha gente en el mercado." },
      { en: "There are three chairs in the room.", es: "Hay tres sillas en la habitacion." },
      { en: "There are some books on the shelf.", es: "Hay algunos libros en el estante." },
      { en: "There are a lot of cars on this street.", es: "Hay muchos autos en esta calle." },
      { en: "There are five students in my class.", es: "Hay cinco estudiantes en mi clase." },
    ], preguntas: [
      { patron: "Are there any ____ in ____?", ejemplos: [
        { en: "Are there any books on the shelf?", es: "Hay algunos libros en el estante?" },
        { en: "Are there any seats available?", es: "Hay asientos disponibles?" },
      ]},
    ]},
    { patron: "I can ____ (verbo).", ejemplos: [
      { en: "I can swim.", es: "Se nadar." },
      { en: "I can drive a car.", es: "Se manejar un auto." },
      { en: "I can speak a little English.", es: "Hablo un poco de ingles." },
      { en: "I can cook rice.", es: "Se cocinar arroz." },
      { en: "I can ride a bike.", es: "Se andar en bicicleta." },
      { en: "I can play the guitar.", es: "Se tocar la guitarra." },
    ], preguntas: [
      { patron: "Can you ____?", ejemplos: [
        { en: "Can you swim?", es: "Sabes nadar?" },
        { en: "Can she drive?", es: "Sabe ella manejar?" },
      ]},
    ]},
  ]},
];

// ---------- Vocabulario por tema (A1) ----------
const VOCABULARIO_A1 = [
  { categoria: "Numeros (1-20)", palabras: [
    { en: "one, two, three", es: "uno, dos, tres" },
    { en: "four, five, six", es: "cuatro, cinco, seis" },
    { en: "seven, eight, nine, ten", es: "siete, ocho, nueve, diez" },
    { en: "eleven, twelve, thirteen", es: "once, doce, trece" },
    { en: "fourteen, fifteen, sixteen", es: "catorce, quince, dieciseis" },
    { en: "seventeen, eighteen, nineteen, twenty", es: "diecisiete, dieciocho, diecinueve, veinte" },
  ]},
  { categoria: "Colores", palabras: [
    { en: "red, blue, green", es: "rojo, azul, verde" },
    { en: "yellow, black, white", es: "amarillo, negro, blanco" },
    { en: "orange, purple, pink", es: "naranja, morado, rosado" },
    { en: "gray, brown", es: "gris, marron" },
  ]},
  { categoria: "Dias de la semana", palabras: [
    { en: "Monday, Tuesday, Wednesday", es: "lunes, martes, miercoles" },
    { en: "Thursday, Friday", es: "jueves, viernes" },
    { en: "Saturday, Sunday", es: "sabado, domingo" },
    { en: "on weekdays / on weekends", es: "entre semana / los fines de semana" },
  ]},
  { categoria: "Familia basica", palabras: [
    { en: "mother, father", es: "madre, padre" },
    { en: "son, daughter", es: "hijo, hija" },
    { en: "brother, sister", es: "hermano, hermana" },
    { en: "grandmother, grandfather", es: "abuela, abuelo" },
    { en: "husband, wife", es: "esposo, esposa" },
    { en: "friend", es: "amigo/a" },
  ]},
  { categoria: "Comida y bebida basica", palabras: [
    { en: "bread, rice, chicken", es: "pan, arroz, pollo" },
    { en: "water, milk, juice", es: "agua, leche, jugo" },
    { en: "apple, banana, orange", es: "manzana, banana, naranja" },
    { en: "breakfast, lunch, dinner", es: "desayuno, almuerzo, cena" },
    { en: "to be hungry / thirsty", es: "tener hambre / sed" },
  ]},
  { categoria: "Objetos cotidianos", palabras: [
    { en: "a table, a chair", es: "una mesa, una silla" },
    { en: "a bed, a door, a window", es: "una cama, una puerta, una ventana" },
    { en: "a bag, a wallet", es: "una bolsa/mochila, una billetera" },
    { en: "keys, glasses", es: "llaves, lentes" },
  ]},
  { categoria: "Partes del cuerpo", palabras: [
    { en: "head, hand, arm", es: "cabeza, mano, brazo" },
    { en: "leg, foot, eye", es: "pierna, pie, ojo" },
    { en: "ear, mouth, nose", es: "oreja, boca, nariz" },
  ]},
  { categoria: "Adjetivos basicos", palabras: [
    { en: "big, small", es: "grande, chico/pequeno" },
    { en: "hot, cold", es: "caliente, frio" },
    { en: "new, old", es: "nuevo, viejo" },
    { en: "happy, sad", es: "feliz, triste" },
    { en: "easy, difficult", es: "facil, dificil" },
    { en: "good, bad", es: "bueno, malo" },
  ]},
];
