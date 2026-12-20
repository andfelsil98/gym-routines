const ROUTINE_DATA = {
  "summary": [
    {
      "day": "Lunes",
      "session": "Glúteos + pierna",
      "focus": "Fuerza de glúteos y trabajo de pierna en rango cómodo",
      "format": "Fuerza + superseries · 60–75 min",
      "cardio": "Calentamiento suave. Sin carrera obligatoria"
    },
    {
      "day": "Martes",
      "session": "Espalda + resistencia funcional",
      "focus": "Espalda y acondicionamiento con mancuernas, sin máquinas especiales",
      "format": "Superseries + técnica · 60–75 min",
      "cardio": "Caminata en trotadora opcional 5–8 min si no hay dolor"
    },
    {
      "day": "Miércoles",
      "session": "HYROX adaptado · Base",
      "focus": "Resistencia y transiciones con equipamiento habitual",
      "format": "Circuito moderado · 40–60 min",
      "cardio": "Trotadora o caminata, solo según tolerancia"
    },
    {
      "day": "Jueves",
      "session": "Glúteos + cadena posterior",
      "focus": "Bisagra de cadera, femorales sin máquina y glúteos",
      "format": "Fuerza + superseries · 60–75 min",
      "cardio": "Sin cardio intenso adicional"
    },
    {
      "day": "Viernes",
      "session": "Pierna + espalda + HYROX",
      "focus": "Complemento de glúteos y circuito ligero de capacidad funcional",
      "format": "Fuerza + circuito · 65–80 min",
      "cardio": "Intervalos cortos en trotadora solo si se toleran"
    },
    {
      "day": "Sábado",
      "session": "Descanso",
      "focus": "Recuperación y descanso activo opcional",
      "format": "Libre",
      "cardio": "—"
    },
    {
      "day": "Domingo",
      "session": "Descanso",
      "focus": "Recuperación",
      "format": "Libre",
      "cardio": "—"
    }
  ],
  "exercises": [
    {
      "day": "Lunes",
      "block": "A · Principal",
      "name": "Hip thrust con barra",
      "sets": 4,
      "reps": "8-10",
      "notes": "Descanso 2-3 min. Priorizar técnica y progresar gradualmente."
    },
    {
      "day": "Lunes",
      "block": "B · Superserie",
      "name": "Prensa inclinada (rango cómodo)",
      "sets": 3,
      "reps": "10-12",
      "notes": "Solo si no provoca dolor. No buscar profundidad máxima; controlar bajada. Si molesta, omitir y consultar alternativa con profesional."
    },
    {
      "day": "Lunes",
      "block": "B · Superserie",
      "name": "Abducción en máquina",
      "sets": 3,
      "reps": "15-20",
      "notes": "Pausa breve; sin impulso."
    },
    {
      "day": "Lunes",
      "block": "C · Accesorio",
      "name": "Patada de glúteo en polea",
      "sets": 3,
      "reps": "12-15 por pierna",
      "notes": "Mantener pelvis estable; movimiento controlado."
    },
    {
      "day": "Martes",
      "block": "A · Superserie",
      "name": "Jalón al pecho",
      "sets": 3,
      "reps": "10-12",
      "notes": "Espalda; evitar balanceo."
    },
    {
      "day": "Martes",
      "block": "A · Superserie",
      "name": "Elevaciones laterales",
      "sets": 3,
      "reps": "12-15",
      "notes": "Carga controlada, sin encoger hombros."
    },
    {
      "day": "Martes",
      "block": "B · Superserie",
      "name": "Remo sentado",
      "sets": 3,
      "reps": "10-12",
      "notes": "Llevar codos atrás y controlar el retorno."
    },
    {
      "day": "Martes",
      "block": "B · Superserie",
      "name": "Curl de bíceps",
      "sets": 3,
      "reps": "10-12",
      "notes": "Controlar descenso."
    },
    {
      "day": "Martes",
      "block": "C · Superserie",
      "name": "Face pull",
      "sets": 2,
      "reps": "12-15",
      "notes": "Deltoide posterior y control escapular."
    },
    {
      "day": "Martes",
      "block": "D · Acondicionamiento",
      "name": "Farmer's carry (mancuernas)",
      "sets": 2,
      "reps": "25–30 m",
      "notes": "Carga ligera, caminar erguida y respirar con normalidad. Descansar 60–90 s entre recorridos."
    },
    {
      "day": "Miércoles",
      "block": "A · Calentamiento",
      "name": "Trotadora",
      "sets": 1,
      "reps": "5–8 min",
      "notes": "Caminar a ritmo fácil; trotar solo si no aparece dolor."
    },
    {
      "day": "Miércoles",
      "block": "B · Circuito adaptado",
      "name": "Farmer's carry (mancuernas)",
      "sets": 3,
      "reps": "25–40 m",
      "notes": "Cargar mancuernas ligeras; caminar 30–40 m con espalda erguida. Descanso 60–90 s por ronda."
    },
    {
      "day": "Miércoles",
      "block": "B · Circuito adaptado",
      "name": "Remo con mancuerna apoyada",
      "sets": 3,
      "reps": "10 por lado",
      "notes": "Una mano y una rodilla o apoyo de pecho en banco; espalda neutra. Sin girar el tronco."
    },
    {
      "day": "Miércoles",
      "block": "B · Circuito adaptado",
      "name": "Press de hombros con mancuernas",
      "sets": 2,
      "reps": "10–12",
      "notes": "Poco peso; sin arquear la zona lumbar. No es una estación oficial de HYROX, es preparación general."
    },
    {
      "day": "Miércoles",
      "block": "C · Resistencia suave",
      "name": "Trotadora",
      "sets": 1,
      "reps": "8–12 min",
      "notes": "Alternar trote fácil y caminata. Si correr causa dolor, caminar o finalizar; evitar intervalos intensos."
    },
    {
      "day": "Jueves",
      "block": "A · Principal",
      "name": "Peso muerto rumano",
      "sets": 4,
      "reps": "8-10",
      "notes": "Bisagra de cadera; espalda neutra; descanso 2-3 min."
    },
    {
      "day": "Jueves",
      "block": "B · Superserie",
      "name": "Extensión de cadera a 45° (énfasis glúteo)",
      "sets": 3,
      "reps": "10-12",
      "notes": "Mover desde cadera, no hiperextender zona lumbar."
    },
    {
      "day": "Jueves",
      "block": "B · Superserie",
      "name": "Abducción en máquina",
      "sets": 3,
      "reps": "15-20",
      "notes": "Controlar apertura y retorno."
    },
    {
      "day": "Jueves",
      "block": "C · Accesorio",
      "name": "Pull-through en polea",
      "sets": 3,
      "reps": "12-15",
      "notes": "Cadera atrás y extensión de cadera; no convertirlo en sentadilla."
    },
    {
      "day": "Viernes",
      "block": "A · Principal",
      "name": "Puente de glúteos / hip thrust (variante)",
      "sets": 3,
      "reps": "10-12",
      "notes": "Usar variante distinta al lunes si es cómoda; no es necesario llegar al fallo."
    },
    {
      "day": "Viernes",
      "block": "B · Fuerza cadera",
      "name": "Peso muerto rumano a una pierna asistido",
      "sets": 3,
      "reps": "8-10 por lado",
      "notes": "Apoyarse para equilibrio; rango controlado. Si hay molestias, sustituir por pull-through."
    },
    {
      "day": "Viernes",
      "block": "C · Circuito",
      "name": "Frog pumps",
      "sets": 3,
      "reps": "20",
      "notes": "Pausa breve arriba; control."
    },
    {
      "day": "Viernes",
      "block": "C · Circuito",
      "name": "Abducción en máquina o banda",
      "sets": 3,
      "reps": "15-20",
      "notes": "Sin impulso."
    },
    {
      "day": "Viernes",
      "block": "D · Espalda",
      "name": "Remo con pecho apoyado",
      "sets": 3,
      "reps": "10–12",
      "notes": "Técnica estable, carga moderada; sin impulso."
    },
    {
      "day": "Viernes",
      "block": "E · HYROX fácil",
      "name": "Farmer's carry (mancuernas)",
      "sets": 2,
      "reps": "30 m",
      "notes": "Cargas cómodas, postura alta. Descansar entre recorridos."
    },
    {
      "day": "Viernes",
      "block": "F · Cardio opcional",
      "name": "Trotadora",
      "sets": 1,
      "reps": "8–12 min",
      "notes": "Solo si no hay dolor; trote fácil o caminata, sin intervalos intensos."
    }
  ],
  "profile": [
    {
      "key": "Nombre",
      "value": "Laura Camargo"
    },
    {
      "key": "Edad",
      "value": "26 años"
    },
    {
      "key": "Experiencia",
      "value": "2 años de entrenamiento de fuerza; principiante en HYROX."
    },
    {
      "key": "Frecuencia",
      "value": "De lunes a viernes, cinco sesiones. Miércoles de técnica y menor intensidad."
    },
    {
      "key": "Duración",
      "value": "Idealmente no más de 1 h 20 min por sesión."
    },
    {
      "key": "Objetivo",
      "value": "Desarrollo de glúteos y piernas, espalda como prioridad de tren superior e iniciación progresiva a HYROX."
    },
    {
      "key": "Tren superior",
      "value": "Preferencia marcada por espalda; no desea ejercicios específicos de pecho."
    },
    {
      "key": "Cardio preferido",
      "value": "Correr en trotadora."
    },
    {
      "key": "Molestias",
      "value": "A veces aparece dolor de rodilla en ejercicios que generan mucha tensión sobre ella. No se ha especificado diagnóstico ni estructura afectada."
    },
    {
      "key": "Ejercicios que no tolera",
      "value": "Curl femoral / trabajo de isquios en máquina y extensión de cuádriceps."
    },
    {
      "key": "Decisiones del programa",
      "value": "Se retiran extensiones de cuádriceps y curl femoral en máquina. Se reduce exposición a zancadas profundas y step-ups altos; se priorizan patrones de cadera y opciones de rodilla solo en rango tolerable."
    },
    {
      "key": "Importante",
      "value": "El dolor de rodilla recurrente merece evaluación profesional, especialmente si aumenta, hay inflamación, bloqueo o inestabilidad. No se debe forzar un ejercicio doloroso."
    }
  ],
  "guidance": [
    {
      "key": "Semana de entrenamiento",
      "value": "Lunes: pierna/glúteos. Martes: espalda + cargas transportadas. Miércoles: HYROX introductorio suave. Jueves: glúteos/cadena posterior. Viernes: glúteos + espalda y final funcional. Sábado y domingo: descanso."
    },
    {
      "key": "Aprender HYROX sin competir",
      "value": "Iniciar con técnica, cargas ligeras y tramos cortos. Las distancias del plan son de aprendizaje: NO son las de una carrera oficial."
    },
    {
      "key": "Distribución del esfuerzo",
      "value": "Miércoles debe sentirse moderado (aprox. 5–6/10); si la semana resulta fatigante, recortar circuitos o sustituirlo por recuperación."
    },
    {
      "key": "Rodilla y HYROX",
      "value": "De momento no programar burpee broad jumps, sandbag lunges ni wall balls profundas. La carrera solo si es indolora; ante síntomas recurrentes, evaluación profesional."
    },
    {
      "key": "Equipo",
      "value": "Solo se requieren mancuernas, banco, polea o máquinas habituales de fuerza y trotadora. Las estaciones específicas de competición son información de referencia, no ejercicios obligatorios."
    },
    {
      "key": "Calentamiento",
      "value": "5-8 min de actividad suave y movilidad dinámica. Añadir series progresivas del primer ejercicio."
    },
    {
      "key": "RIR",
      "value": "Trabajar habitualmente con 1-3 repeticiones en reserva. No llegar al fallo en todas las series."
    },
    {
      "key": "Ejercicios principales",
      "value": "Descansar 2-3 min en hip thrust y peso muerto rumano; no convertirlos en circuito."
    },
    {
      "key": "Superseries",
      "value": "Transiciones de 15-30 s si la técnica se mantiene; descansar 60-120 s al finalizar cada ronda."
    },
    {
      "key": "Progresión",
      "value": "Cuando complete el máximo de repeticiones con buena técnica y RIR previsto, aumentar la carga ligeramente."
    },
    {
      "key": "Registro",
      "value": "Anotar carga, repeticiones y RIR de hip thrust, RDL y prensa (si es indolora)."
    },
    {
      "key": "Cardio",
      "value": "La trotadora es preferida, pero correr implica impacto. Empezar con duración e intensidad tolerables; no correr con dolor ni usar intervalos intensos al inicio."
    },
    {
      "key": "Volumen",
      "value": "El volumen se ajusta a recuperación y respuesta. No perseguir un número fijo de series si empeoran el rendimiento o la rodilla."
    },
    {
      "key": "Dolor",
      "value": "No se puede determinar la causa por esta información. Modificar o retirar cualquier ejercicio que reproduzca dolor; valorar fisioterapia/medicina deportiva si se repite."
    }
  ],
  "hyrox": {
    "intro": "HYROX combina carrera y estaciones funcionales. Aquí aprendemos una base híbrida con mancuernas, banco y trotadora, sin depender de SkiErg, trineos ni otras máquinas especializadas. Estas adaptaciones no reproducen literalmente la competición.",
    "source": "https://hyrox.com/the-fitness-race/",
    "stations": [
      {
        "name": "SkiErg",
        "race": "1.000 m",
        "learn": "Solo referencia: no se requiere SkiErg en la rutina. Trabajamos espalda y resistencia con remo con mancuerna.",
        "status": "Conocer"
      },
      {
        "name": "Sled Push",
        "race": "50 m",
        "learn": "Estación oficial que no incorporamos ahora: requiere trineo y puede exigir mucho a la rodilla.",
        "status": "Más adelante"
      },
      {
        "name": "Sled Pull",
        "race": "50 m",
        "learn": "No necesitas trineo. En LAUFIT trabajamos agarre y espalda con mancuernas, sin simular el arrastre.",
        "status": "Conocer"
      },
      {
        "name": "Burpee Broad Jumps",
        "race": "80 m",
        "learn": "No introducir saltos por ahora; primero valorar rodilla.",
        "status": "Posponer"
      },
      {
        "name": "Rowing",
        "race": "1.000 m",
        "learn": "No requiere remo ergómetro para empezar. Practica resistencia en trotadora y tracción de fuerza.",
        "status": "Conocer"
      },
      {
        "name": "Farmer's Carry",
        "race": "200 m",
        "learn": "30–40 m con mancuernas ligeras.",
        "status": "Practicar"
      },
      {
        "name": "Sandbag Lunges",
        "race": "100 m",
        "learn": "No programar zancadas cargadas con molestias de rodilla.",
        "status": "Posponer"
      },
      {
        "name": "Wall Balls",
        "race": "100 repeticiones",
        "learn": "Aprender concepto y técnica más adelante, con rodilla tolerante y supervisión.",
        "status": "Posponer"
      }
    ],
    "progression": [
      {
        "key": "Comienzo",
        "value": "Practicar 2–3 estaciones con técnica controlada, baja intensidad y descanso amplio. Registrar dolor y percepción de esfuerzo."
      },
      {
        "key": "Cuando resulte cómodo",
        "value": "Alargar un poco un tramo de caminata o un carry, sin aumentar todo a la vez. El objetivo es consistencia, no velocidad."
      },
      {
        "key": "Más adelante",
        "value": "Incorporar transiciones carrera-estación solo si correr es indoloro y la recuperación semanal es adecuada. No hay obligación de competir."
      }
    ]
  }
};
