const surprises = [
  {
    "title": "Un comienzo bonito",
    "type": "MENSAJE",
    "message": "Mi Bebita bonita, diciembre empieza y yo solo puedo pensar en lo afortunado que soy de tenerte. Ojalá este mes te recuerde que hay alguien que piensa en ti con muchísimo cariño.",
    "note": "Te mando el primer abrazo navideño."
  },
  {
    "title": "Unas líneas para ti",
    "type": "CARTA",
    "message": "Me gusta cómo haces especiales las cosas sencillas. Basta una conversación, una risa inesperada o saber que puedo buscarte al final del día. Gracias por ser parte de mis días.",
    "note": "Guarda estas palabras para cuando me extrañes."
  },
  {
    "title": "Mirada peligrosa",
    "type": "RETO",
    "message": "Cuando estemos juntos, mírame fijamente durante diez segundos sin reírte ni apartar la mirada. Si pierdes, me debes un beso. Si gano yo… también quiero mi beso. Qué conveniente, ¿no?",
    "note": "Solo en persona y con ganas de los dos."
  },
  {
    "title": "Cita pendiente",
    "type": "PLAN",
    "message": "Nuestra próxima cita será sin apuros: algo rico para comer, una caminata y tiempo para conversar de cualquier tontería. El plan no necesita ser enorme; lo importante es compartirlo contigo.",
    "note": "Elige mentalmente qué antojo compartirías conmigo."
  },
  {
    "title": "Tu manera de ser",
    "type": "MENSAJE",
    "message": "Me gustas por tu sonrisa, pero también por tus ocurrencias, tu carácter y esos pequeños detalles que quizá tú no notas. No quiero que cambies para gustarme: me encanta seguir descubriendo quién eres.",
    "note": "Nunca olvides lo especial que eres para mí."
  },
  {
    "title": "Un agradecimiento",
    "type": "CARTA",
    "message": "Gracias por dejarme acercarme a tu mundo, por los momentos que compartimos y por la confianza que vamos construyendo. Quiero cuidar lo nuestro con paciencia, respeto y hechos, no solamente con palabras bonitas.",
    "note": "Hoy quería que recibieras un gracias sincero."
  },
  {
    "title": "Beso con intención",
    "type": "RETO",
    "message": "La próxima vez que nos veamos, dame un beso lento, de esos que hacen que se nos olvide qué estábamos diciendo. Después mírame como si no hubieras hecho nada. A ver si puedes.",
    "note": "No acepto quejas por exceso de besos."
  },
  {
    "title": "Noche para nosotros",
    "type": "PLAN",
    "message": "Reservemos una noche para estar juntos: música que nos guste, algo para picar y cero prisas. Podemos hablar, reírnos, abrazarnos y dejar que la noche vaya a su ritmo.",
    "note": "Una noche sencilla también puede ser inolvidable."
  },
  {
    "title": "Me sigues poniendo nervioso",
    "type": "MENSAJE",
    "message": "Aunque ya seas mi novia, todavía hay momentos en los que me pones nervioso. Una mirada tuya, que te acerques o escuchar tu voz puede cambiarme el día. Me encanta que todavía tengas ese efecto en mí.",
    "note": "Pienso seguir coqueteándote."
  },
  {
    "title": "Lo que quiero construir",
    "type": "CARTA",
    "message": "Quiero una relación donde podamos ser nosotros mismos, hablar con honestidad, apoyarnos y celebrar los logros del otro. No espero perfección; quiero que aprendamos juntos y que nunca dejemos de cuidar lo que estamos formando.",
    "note": "Mi compromiso también vive en las pequeñas acciones."
  },
  {
    "title": "Una confesión al oído",
    "type": "RETO",
    "message": "Dime al oído tres cosas que te gustan de mí. Después me toca decirte tres cosas que me vuelven loco de ti. Advertencia: puede que la lista se alargue y terminemos llenándonos de besos.",
    "note": "Se aceptan susurros y sonrisas cómplices."
  },
  {
    "title": "Un paseo sin reloj",
    "type": "PLAN",
    "message": "Vamos a salir a caminar sin una ruta demasiado planeada. Elegimos algo rico en el camino, nos detenemos donde nos provoque y disfrutamos estar juntos sin mirar tanto la hora.",
    "note": "El destino favorito: pasar tiempo contigo."
  },
  {
    "title": "Mi lugar favorito",
    "type": "MENSAJE",
    "message": "No necesito un lugar perfecto para sentirme bien. Muchas veces mi lugar favorito termina siendo donde estás tú: cerca, abrazándome o contándome cualquier cosa. Tu compañía tiene una manera muy bonita de hacerme sentir en casa.",
    "note": "Te mando un abrazo de esos que duran un poquito más."
  },
  {
    "title": "Una promesa real",
    "type": "CARTA",
    "message": "No puedo prometer que todos los días serán fáciles. Sí puedo comprometerme a escucharte, respetarte, hablar cuando algo nos preocupe y no dar por sentado tu cariño. Quiero que lo nuestro se construya entre dos, con cuidado y reciprocidad.",
    "note": "Quiero demostrarte lo que significas para mí."
  },
  {
    "title": "Tú eliges",
    "type": "RETO",
    "message": "Hoy tienes un pase para elegir cómo será nuestro próximo momento de cariño: abrazos largos, una lluvia de besos o una cita en la que no me despegue de tu lado. Tú eliges; yo pongo las ganas.",
    "note": "La única regla es que los dos lo disfrutemos."
  },
  {
    "title": "Un antojo compartido",
    "type": "PLAN",
    "message": "Preparemos o compremos algo que nos encante y hagamos una pequeña cita de comida. Podemos elegir el menú juntos y terminar compartiendo hasta el último bocado.",
    "note": "Si me das a probar, probablemente quiera otro poquito."
  },
  {
    "title": "Me encanta elegirte",
    "type": "MENSAJE",
    "message": "Estar contigo no se trata solo de sentir bonito; también se trata de decidir cuidarnos. Me gusta elegirte en lo cotidiano, preguntarte cómo estás y encontrar maneras de hacerte sentir querida.",
    "note": "Hoy y en los días normales también te elijo."
  },
  {
    "title": "Para cuando me extrañes",
    "type": "CARTA",
    "message": "Si hoy me extrañas, imagina que te abrazo por la espalda, apoyo mi mejilla junto a la tuya y te doy un beso suave. No reemplaza tenerte aquí, pero quiero que recuerdes que mi cariño te acompaña incluso cuando estamos lejos.",
    "note": "Cierra los ojos un momento. Te mando un beso enorme."
  },
  {
    "title": "Beso sorpresa",
    "type": "RETO",
    "message": "La próxima vez que estemos juntos, sorpréndeme con un beso cuando menos lo espere. Yo intentaré devolverte la sorpresa. No prometo mantener la compostura, Bebita.",
    "note": "Que gane la espontaneidad y la complicidad."
  },
  {
    "title": "Nuestra cita navideña",
    "type": "PLAN",
    "message": "Busquemos un momento para ver las luces navideñas, caminar juntos y compartir algo rico. Quiero vivir contigo un poquito de esa magia de diciembre, sin que tenga que salir todo perfecto.",
    "note": "Un plan para sumar otro recuerdo a nuestra historia."
  },
  {
    "title": "Lo que admiro de ti",
    "type": "MENSAJE",
    "message": "Admiro mucho más de ti de lo que quizá digo en voz alta. Me gusta verte perseguir tus cosas, tener tus propias ideas y ser tú misma. Quiero acompañarte sin apagar tu brillo, celebrando cada paso que des.",
    "note": "Estoy orgulloso de ti, mi Bebita bonita."
  },
  {
    "title": "Antes del gran día",
    "type": "CARTA",
    "message": "Ya casi llegamos al final de este calendario, pero no al final de las cosas bonitas que quiero compartir contigo. Gracias por abrir cada sorpresa, por tu paciencia con mis ocurrencias y por formar parte de esta pequeña aventura que preparé pensando en ti.",
    "note": "Mañana te espera algo más grande. Guárdame un abrazo."
  },
  {
    "title": "El último reto",
    "type": "RETO",
    "message": "Cuando nos veamos, quiero un abrazo largo, un beso de bienvenida y que me digas qué día de este calendario fue tu favorito. Después te toca escuchar por qué cada sorpresa tenía algo de ti.",
    "note": "Este reto se completa en persona."
  },
  {
    "title": "Todo mi diciembre, tú",
    "type": "FINAL",
    "message": "Mi Bebita bonita:\n\nLlegamos al día 24. Preparé estas pequeñas sorpresas porque quería acompañarte durante diciembre, incluso en los días en los que no pudiera estar a tu lado. Cada puerta fue una forma distinta de decirte que pienso en ti: con ternura, con ganas de compartir, con picardía y con muchísimo amor.\n\nNo quiero que lo nuestro se quede solamente en fechas especiales ni en regalos bonitos. Quiero los días comunes, las conversaciones sin motivo, las risas por tonterías, los abrazos después de un día largo y también la valentía de hablar cuando algo no esté bien. Quiero seguir conociéndote, respetando tus tiempos y construyendo contigo una relación en la que los dos nos sintamos queridos y tranquilos.\n\nGracias por ser mi compañera en esta parte de mi historia. Me encanta poder llamarte mi novia, me encanta desearte, abrazarte y besarte, pero sobre todo me encanta la posibilidad de seguir eligiéndonos y haciendo crecer esto juntos.\n\nOjalá esta Navidad te devuelva un poquito de toda la alegría que tú le das a mis días. Y si pudiera pedir algo para nosotros, pediría tiempo: tiempo para seguir riéndonos, descubriéndonos, cuidándonos y creando recuerdos que sean solamente nuestros.\n\nFeliz Navidad, mi Bebita bonita. Te quiero muchísimo.\n\nCon todo mi amor,\nTu Fernando. ❤️",
    "note": "Esta es la puerta más grande porque guarda lo más importante: todo lo que deseo seguir construyendo contigo."
  }
];
