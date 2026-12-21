const ROUTINE_DATA = {
  "summary": [
    {
      "day": "Lunes",
      "session": "Pierna y glúteos · Fuerza",
      "focus": "Hip thrust, búlgaras y prensa para glúteos y cuádriceps, más cardio fácil.",
      "format": "68–79 min",
      "cardio": "20 min de intervalos suaves",
      "intensity": "Fuerza alta · cardio suave"
    },
    {
      "day": "Martes",
      "session": "Espalda y hombros · Base aeróbica",
      "focus": "Sesión de fuerza de tren superior y carrera conversacional.",
      "format": "65–75 min",
      "cardio": "22 min continuos a ritmo fácil",
      "intensity": "Fuerza media-alta · cardio base"
    },
    {
      "day": "Miércoles",
      "session": "Posterior + laboratorio HYROX",
      "focus": "Bisagra, estabilidad unilateral y primeras transiciones carrera–estación.",
      "format": "61–73 min",
      "cardio": "6 tramos de 3 min + 6 estaciones funcionales",
      "intensity": "Fuerza moderada · HYROX técnico"
    },
    {
      "day": "Jueves",
      "session": "Espalda y core · Motor aeróbico",
      "focus": "Tracción horizontal, hombros, estabilidad del tronco y cardio sin impacto.",
      "format": "63–73 min",
      "cardio": "20 min de intervalos en bicicleta",
      "intensity": "Fuerza media · cardio moderado"
    },
    {
      "day": "Viernes",
      "session": "Glúteos · Hipertrofia + mini HYROX",
      "focus": "Segundo estímulo de glúteo, sentadilla controlada y práctica de transiciones.",
      "format": "64–76 min",
      "cardio": "4 tramos de 4 min + estaciones",
      "intensity": "Fuerza moderada-alta · híbrido"
    },
    {
      "day": "Sábado",
      "session": "Descanso",
      "focus": "Recuperación, caminata suave si se desea",
      "format": "Recuperación",
      "cardio": "—"
    },
    {
      "day": "Domingo",
      "session": "Descanso",
      "focus": "Recuperación",
      "format": "Recuperación",
      "cardio": "—"
    }
  ],
  "exercises": [
    {
      "day": "Lunes",
      "block": "A · Calentamiento",
      "name": "Trotadora",
      "sets": 1,
      "reps": "6 min",
      "notes": "Caminata progresiva, sin inclinación exigente.",
      "id": "Lunes|A · Calentamiento|1"
    },
    {
      "day": "Lunes",
      "block": "B · Fuerza de glúteo",
      "name": "Hip thrust con barra",
      "sets": 4,
      "reps": "6–8 rep",
      "notes": "RIR 2. Carga desafiante sin fallo. Sube con glúteos, pausa 1 s y baja controlado.",
      "id": "Lunes|B · Fuerza de glúteo|1"
    },
    {
      "day": "Lunes",
      "block": "C · Fuerza unilateral",
      "name": "Sentadilla búlgara con mancuernas",
      "sets": 3,
      "reps": "8–10 por pierna",
      "notes": "RIR 2–3. Apoya el pie trasero en un banco firme y bajo. Empieza con peso corporal para comprobar tolerancia; añade mancuernas si el movimiento es indoloro. Baja con control, ligera inclinación del torso y apoyo estable del pie delantero. Si aparece dolor de rodilla, detén el ejercicio.",
      "id": "Lunes|C · Fuerza unilateral|bulgara"
    },
    {
      "day": "Lunes",
      "block": "D · Fuerza de pierna",
      "name": "Prensa inclinada (rango cómodo)",
      "sets": 2,
      "reps": "10–12 rep",
      "notes": "RIR 2–3. Espalda y pelvis apoyadas; profundidad cómoda. Mantén el esfuerzo controlado después de las búlgaras. Si duele, omite.",
      "id": "Lunes|C · Fuerza de pierna|1"
    },
    {
      "day": "Lunes",
      "block": "E · Aislamiento de glúteo",
      "name": "Abducción en máquina",
      "sets": 3,
      "reps": "15–20 rep",
      "notes": "RIR 2; abre sin impulso.",
      "id": "Lunes|D · Superserie de accesorios|1"
    },
    {
      "day": "Lunes",
      "block": "F · Resistencia fácil",
      "name": "Trotadora",
      "sets": 5,
      "reps": "3 + 1 min",
      "notes": "Caminata rápida todo el bloque si no estás adaptada a correr. Si caminar molesta, cambia por bicicleta tolerable.",
      "alternative": "Bicicleta estática",
      "id": "Lunes|E · Resistencia fácil|1"
    },
    {
      "day": "Lunes",
      "block": "G · Vuelta a la calma",
      "name": "Trotadora",
      "sets": 1,
      "reps": "5 min",
      "notes": "Caminata tranquila, sin dolor.",
      "alternative": "Bicicleta estática",
      "id": "Lunes|F · Vuelta a la calma|1"
    },
    {
      "day": "Martes",
      "block": "A · Calentamiento",
      "name": "Trotadora",
      "sets": 1,
      "reps": "5 min",
      "notes": "Camina con postura natural.",
      "id": "Martes|A · Calentamiento|1"
    },
    {
      "day": "Martes",
      "block": "B · Tracción vertical",
      "name": "Jalón al pecho",
      "sets": 4,
      "reps": "8–10 rep",
      "notes": "RIR 2; baja hacia la parte alta del pecho, sin tirones.",
      "id": "Martes|B · Tracción vertical|1"
    },
    {
      "day": "Martes",
      "block": "C · Superserie espalda + hombro",
      "name": "Remo sentado en polea",
      "sets": 3,
      "reps": "10–12 rep",
      "notes": "RIR 2; lleva codos atrás y no te balancees.",
      "id": "Martes|C · Superserie espalda + hombro|1"
    },
    {
      "day": "Martes",
      "block": "C · Superserie espalda + hombro",
      "name": "Elevaciones laterales con mancuernas",
      "sets": 3,
      "reps": "12–15 rep",
      "notes": "RIR 2–3; sube con control sin encoger hombros.",
      "id": "Martes|C · Superserie espalda + hombro|2"
    },
    {
      "day": "Martes",
      "block": "D · Superserie deltoide posterior + bíceps",
      "name": "Face pull",
      "sets": 3,
      "reps": "12–15 rep",
      "notes": "RIR 2–3; cuerda hacia el rostro sin arquear.",
      "id": "Martes|D · Superserie deltoide posterior + bíceps|1"
    },
    {
      "day": "Martes",
      "block": "D · Superserie deltoide posterior + bíceps",
      "name": "Curl de bíceps con mancuernas",
      "sets": 3,
      "reps": "10–12 rep",
      "notes": "Sentada; codos estables y descenso lento.",
      "id": "Martes|D · Superserie deltoide posterior + bíceps|2"
    },
    {
      "day": "Martes",
      "block": "E · Base aeróbica",
      "name": "Trotadora",
      "sets": 1,
      "reps": "22 min",
      "notes": "No es una prueba de velocidad. Usa caminata rápida o bicicleta indolora si es necesario.",
      "alternative": "Bicicleta estática",
      "id": "Martes|E · Base aeróbica|1"
    },
    {
      "day": "Martes",
      "block": "F · Vuelta a la calma",
      "name": "Trotadora",
      "sets": 1,
      "reps": "5 min",
      "notes": "Camina suave.",
      "alternative": "Bicicleta estática",
      "id": "Martes|F · Vuelta a la calma|1"
    },
    {
      "day": "Miércoles",
      "block": "A · Calentamiento",
      "name": "Trotadora",
      "sets": 1,
      "reps": "6 min",
      "notes": "Ritmo fácil.",
      "id": "Miércoles|A · Calentamiento|1"
    },
    {
      "day": "Miércoles",
      "block": "B · Fuerza de cadena posterior",
      "name": "Peso muerto rumano con mancuernas",
      "sets": 3,
      "reps": "8–10 rep",
      "notes": "RIR 2–3; mancuernas cerca de las piernas, cadera atrás y espalda neutra.",
      "id": "Miércoles|B · Fuerza de cadena posterior|1"
    },
    {
      "day": "Miércoles",
      "block": "C · Estabilidad unilateral",
      "name": "Puente de glúteos a una pierna",
      "sets": 3,
      "reps": "10–12 por lado",
      "notes": "RIR 3. Mantén la pelvis nivelada y evita impulso.",
      "id": "Miércoles|C · Estabilidad unilateral|1"
    },
    {
      "day": "Miércoles",
      "block": "D · Mini HYROX · aprendizaje",
      "name": "Trotadora",
      "sets": 2,
      "reps": "3 min",
      "notes": "Tramo 1: trote fácil o caminata rápida; detén completamente la máquina antes de bajar.",
      "alternative": "Bicicleta estática",
      "id": "Miércoles|D · Mini HYROX · aprendizaje|1"
    },
    {
      "day": "Miércoles",
      "block": "D · Mini HYROX · aprendizaje",
      "name": "Burpee elevado sin salto",
      "sets": 2,
      "reps": "6 rep",
      "notes": "Estación 1 · Versión técnica de burpee: manos en banco estable, un pie atrás y luego el otro, regresa y ponte de pie. Sin salto ni flexión. Omite si molesta.",
      "id": "Miércoles|D · Mini HYROX · aprendizaje|2"
    },
    {
      "day": "Miércoles",
      "block": "D · Mini HYROX · aprendizaje",
      "name": "Trotadora",
      "sets": 2,
      "reps": "3 min",
      "notes": "Tramo 2: mismo ritmo, recupera respiración.",
      "alternative": "Bicicleta estática",
      "id": "Miércoles|D · Mini HYROX · aprendizaje|3"
    },
    {
      "day": "Miércoles",
      "block": "D · Mini HYROX · aprendizaje",
      "name": "Jalón de brazos rectos en polea",
      "sets": 2,
      "reps": "12–15 rep",
      "notes": "Estación 2 · Tracción tipo preparación SkiErg, con polea y carga ligera. Brazos casi rectos.",
      "id": "Miércoles|D · Mini HYROX · aprendizaje|4"
    },
    {
      "day": "Miércoles",
      "block": "D · Mini HYROX · aprendizaje",
      "name": "Trotadora",
      "sets": 2,
      "reps": "3 min",
      "notes": "Tramo 3: no aceleres al final.",
      "alternative": "Bicicleta estática",
      "id": "Miércoles|D · Mini HYROX · aprendizaje|5"
    },
    {
      "day": "Miércoles",
      "block": "D · Mini HYROX · aprendizaje",
      "name": "Thruster con mancuernas (rango cómodo)",
      "sets": 2,
      "reps": "8 rep",
      "notes": "Estación 3 · Preparación wall ball: mancuernas ligeras, sentadilla corta tolerada y press controlado. Sin lanzar; si la rodilla molesta, sustituye solo por press sentado.",
      "alternative": "Press de hombros sentado con mancuernas",
      "id": "Miércoles|D · Mini HYROX · aprendizaje|6"
    },
    {
      "day": "Miércoles",
      "block": "E · Vuelta a la calma",
      "name": "Trotadora",
      "sets": 1,
      "reps": "5 min",
      "notes": "Ritmo cómodo.",
      "alternative": "Bicicleta estática",
      "id": "Miércoles|E · Vuelta a la calma|1"
    },
    {
      "day": "Jueves",
      "block": "A · Calentamiento",
      "name": "Bicicleta estática",
      "sets": 1,
      "reps": "5 min",
      "notes": "Sillín ajustado, resistencia suave.",
      "id": "Jueves|A · Calentamiento|1"
    },
    {
      "day": "Jueves",
      "block": "B · Espalda",
      "name": "Remo con mancuernas y pecho apoyado",
      "sets": 4,
      "reps": "8–12 rep",
      "notes": "RIR 2; banco inclinado, controla la bajada.",
      "id": "Jueves|B · Espalda|1"
    },
    {
      "day": "Jueves",
      "block": "C · Hombros",
      "name": "Press de hombros sentado con mancuernas",
      "sets": 3,
      "reps": "8–12 rep",
      "notes": "RIR 2–3; espalda apoyada, sin arquear.",
      "id": "Jueves|C · Hombros|1"
    },
    {
      "day": "Jueves",
      "block": "D · Superserie postura + core",
      "name": "Pájaros con mancuernas y pecho apoyado",
      "sets": 3,
      "reps": "12–15 rep",
      "notes": "Carga ligera, pecho apoyado; abre con control.",
      "id": "Jueves|D · Superserie postura + core|1"
    },
    {
      "day": "Jueves",
      "block": "D · Superserie postura + core",
      "name": "Press Pallof en polea",
      "sets": 3,
      "reps": "10 por lado",
      "notes": "Resiste el giro, pausa 1 s con brazos extendidos.",
      "id": "Jueves|D · Superserie postura + core|2"
    },
    {
      "day": "Jueves",
      "block": "E · Motor aeróbico",
      "name": "Bicicleta estática",
      "sets": 5,
      "reps": "2 + 2 min",
      "notes": "Cadencia cómoda, sentada; ajusta resistencia sin dolor.",
      "id": "Jueves|E · Motor aeróbico|1"
    },
    {
      "day": "Jueves",
      "block": "F · Vuelta a la calma",
      "name": "Bicicleta estática",
      "sets": 1,
      "reps": "5 min",
      "notes": "Baja resistencia progresivamente.",
      "id": "Jueves|F · Vuelta a la calma|1"
    },
    {
      "day": "Viernes",
      "block": "A · Calentamiento",
      "name": "Trotadora",
      "sets": 1,
      "reps": "6 min",
      "notes": "Ritmo cómodo.",
      "id": "Viernes|A · Calentamiento|1"
    },
    {
      "day": "Viernes",
      "block": "B · Fuerza de pierna",
      "name": "Sentadilla goblet a banco (rango cómodo)",
      "sets": 3,
      "reps": "10–12 rep",
      "notes": "RIR 2–3; banco firme y alto, desciende controlado, sin dejarte caer.",
      "id": "Viernes|B · Fuerza de pierna|1"
    },
    {
      "day": "Viernes",
      "block": "C · Glúteos",
      "name": "Hip thrust con barra",
      "sets": 3,
      "reps": "10–12 rep",
      "notes": "RIR 2; pausa arriba, descenso lento.",
      "id": "Viernes|C · Glúteos|1"
    },
    {
      "day": "Viernes",
      "block": "D · Aislamiento de glúteo",
      "name": "Patada de glúteo en polea",
      "sets": 2,
      "reps": "12–15 por pierna",
      "notes": "RIR 2; evita girar la pelvis o arquear la espalda.",
      "id": "Viernes|D · Aislamiento de glúteo|1"
    },
    {
      "day": "Viernes",
      "block": "E · Mini HYROX · continuidad",
      "name": "Trotadora",
      "sets": 2,
      "reps": "4 min",
      "notes": "Tramo 1: ritmo constante, sin perseguir velocidad.",
      "alternative": "Bicicleta estática",
      "id": "Viernes|E · Mini HYROX · continuidad|1"
    },
    {
      "day": "Viernes",
      "block": "E · Mini HYROX · continuidad",
      "name": "Remo sentado en polea",
      "sets": 2,
      "reps": "15 rep",
      "notes": "Estación 1 · Tracción y resistencia muscular con poca carga. No es remo ergómetro.",
      "id": "Viernes|E · Mini HYROX · continuidad|2"
    },
    {
      "day": "Viernes",
      "block": "E · Mini HYROX · continuidad",
      "name": "Trotadora",
      "sets": 2,
      "reps": "4 min",
      "notes": "Tramo 2: misma intensidad, sin sprint final.",
      "alternative": "Bicicleta estática",
      "id": "Viernes|E · Mini HYROX · continuidad|3"
    },
    {
      "day": "Viernes",
      "block": "E · Mini HYROX · continuidad",
      "name": "Burpee elevado sin salto",
      "sets": 2,
      "reps": "6–8 rep",
      "notes": "Estación 2 · Manos en banco estable, paso atrás y regreso, sin salto ni flexión. Si molesta, omite.",
      "id": "Viernes|E · Mini HYROX · continuidad|4"
    },
    {
      "day": "Viernes",
      "block": "F · Vuelta a la calma",
      "name": "Trotadora",
      "sets": 1,
      "reps": "5 min",
      "notes": "Recuperación suave.",
      "alternative": "Bicicleta estática",
      "id": "Viernes|F · Vuelta a la calma|1"
    }
  ],
  "blockGuides": {
    "Lunes": {
      "A · Calentamiento": {
        "type": "warmup",
        "minutes": 9,
        "how": "Camina 6 min. Usa los últimos 3 min para ensayar el patrón de hip thrust sin carga y preparar articulaciones."
      },
      "B · Fuerza de glúteo": {
        "type": "strength",
        "minutes": 15,
        "how": "Completa todas las series de hip thrust antes del siguiente bloque. Incluye 1–2 aproximaciones. Descansa 2 min entre series efectivas."
      },
      "C · Fuerza unilateral": {
        "type": "strength",
        "minutes": 12,
        "how": "Haz 8–10 repeticiones con una pierna y luego la otra. Descansa 90–120 s después de completar ambos lados. Repite hasta terminar 3 series por pierna; no es superserie."
      },
      "D · Fuerza de pierna": {
        "type": "strength",
        "minutes": 8,
        "how": "Completa 2 series de prensa con 90–120 s de descanso. Si la rodilla molesta, omite sin compensar con mayor carga."
      },
      "E · Aislamiento de glúteo": {
        "type": "strength",
        "minutes": 7,
        "how": "Completa 3 series de abducción, descansando 60–75 s entre series."
      },
      "F · Resistencia fácil": {
        "type": "cardio",
        "minutes": 20,
        "how": "5 ciclos de 3 min de caminata rápida / trote muy suave y 1 min caminando. No busques velocidad; RPE 4–5.",
        "rounds": 5,
        "rest": "1 min caminando incluido"
      },
      "G · Vuelta a la calma": {
        "type": "cooldown",
        "minutes": 5,
        "how": "Reduce el ritmo de forma gradual hasta recuperar respiración."
      }
    },
    "Martes": {
      "A · Calentamiento": {
        "type": "warmup",
        "minutes": 8,
        "how": "Camina 5 min y dedica 3 min a ensayar el jalón ligero y preparar hombros."
      },
      "B · Tracción vertical": {
        "type": "strength",
        "minutes": 13,
        "how": "Haz 1 serie de aproximación y luego las 4 efectivas. Descansa 90–120 s."
      },
      "C · Superserie espalda + hombro": {
        "type": "superset",
        "minutes": 12,
        "how": "Remo → elevaciones laterales. Cambia en 15–30 s, descansa 75–90 s tras ambos y repite 3 veces.",
        "rounds": 3,
        "rest": "75–90 s al final"
      },
      "D · Superserie deltoide posterior + bíceps": {
        "type": "superset",
        "minutes": 11,
        "how": "Face pull → curl sentado. Descansa 75 s una vez completados los dos. Haz 3 rondas.",
        "rounds": 3,
        "rest": "75 s al final"
      },
      "E · Base aeróbica": {
        "type": "cardio",
        "minutes": 22,
        "how": "Mantén un ritmo en el que puedas hablar en frases. Si aún no sostienes 22 min corriendo, alterna 3 min de trote fácil y 2 min de caminata hasta cumplir el tiempo. RPE 4–5."
      },
      "F · Vuelta a la calma": {
        "type": "cooldown",
        "minutes": 5,
        "how": "Reduce la intensidad hasta respirar cómodamente."
      }
    },
    "Miércoles": {
      "A · Calentamiento": {
        "type": "warmup",
        "minutes": 9,
        "how": "6 min caminando y 3 min de bisagra sin carga y series ligeras de aproximación."
      },
      "B · Fuerza de cadena posterior": {
        "type": "strength",
        "minutes": 13,
        "how": "Completa 3 series efectivas después de aproximar. Descansa 2 min entre series. No hagas el peso muerto dentro del circuito."
      },
      "C · Estabilidad unilateral": {
        "type": "strength",
        "minutes": 8,
        "how": "Completa ambos lados antes de descansar 75 s. Repite 3 series; comienza sin carga."
      },
      "D · Mini HYROX · aprendizaje": {
        "type": "circuit",
        "minutes": 32,
        "how": "Haz los seis pasos en orden: correr/caminar → estación 1 → correr/caminar → estación 2 → correr/caminar → estación 3. Descansa 45–60 s después de cada estación (pasos 2, 4 y 6). Eso completa UNA vuelta. Repite la secuencia completa una segunda vez. RPE 5–6, no a contrarreloj.",
        "rounds": 2,
        "rest": "45–60 s tras cada estación",
        "hyrox": true,
        "stations": true
      },
      "E · Vuelta a la calma": {
        "type": "cooldown",
        "minutes": 5,
        "how": "Camina despacio. Registra cómo respondió la rodilla ahora y al día siguiente."
      }
    },
    "Jueves": {
      "A · Calentamiento": {
        "type": "warmup",
        "minutes": 8,
        "how": "Pedalea 5 min fácil y prepara escápulas con 3 min de aproximaciones del remo."
      },
      "B · Espalda": {
        "type": "strength",
        "minutes": 13,
        "how": "Completa 4 series después de aproximar. Descansa 90–120 s; el apoyo del pecho evita compensaciones."
      },
      "C · Hombros": {
        "type": "strength",
        "minutes": 10,
        "how": "Haz 3 series de press sentado, 90 s de descanso. Mantén técnica y no busques fallo."
      },
      "D · Superserie postura + core": {
        "type": "superset",
        "minutes": 13,
        "how": "Pájaros → Pallof a izquierda y derecha → descanso de 75 s. Repite 3 rondas.",
        "rounds": 3,
        "rest": "75 s al terminar ambos lados"
      },
      "E · Motor aeróbico": {
        "type": "cardio",
        "minutes": 20,
        "how": "5 ciclos de 2 min con resistencia moderada (RPE 6–7) y 2 min suaves (RPE 3–4). Sin sprints. Si ayer te dejó fatigada, haz todo a ritmo fácil.",
        "rounds": 5,
        "rest": "2 min suaves incluidos"
      },
      "F · Vuelta a la calma": {
        "type": "cooldown",
        "minutes": 5,
        "how": "Pedalea suave hasta recuperar respiración."
      }
    },
    "Viernes": {
      "A · Calentamiento": {
        "type": "warmup",
        "minutes": 9,
        "how": "6 min caminando, 3 min para movilidad cómoda y ensayar sentadilla al banco sin carga."
      },
      "B · Fuerza de pierna": {
        "type": "strength",
        "minutes": 11,
        "how": "Haz una prueba sin carga a banco alto. Si es indolora, completa 3 series con 90 s de descanso. Si molesta, omite este bloque; no fuerces profundidad."
      },
      "C · Glúteos": {
        "type": "strength",
        "minutes": 12,
        "how": "Completa las 3 series con 90–120 s de descanso. Menos carga que el lunes y mayor control."
      },
      "D · Aislamiento de glúteo": {
        "type": "strength",
        "minutes": 8,
        "how": "Completa pierna izquierda y derecha, descansa 60–75 s. Haz 2 series por lado."
      },
      "E · Mini HYROX · continuidad": {
        "type": "circuit",
        "minutes": 26,
        "how": "Haz los cuatro pasos en orden: 4 min de trote fácil/caminata → remo → 4 min de trote fácil/caminata → burpee elevado. Descansa 60 s tras cada estación. Repite todo una segunda vez (4 tramos, 4 estaciones en total). Mantén RPE 5–6; reduce a una vuelta si hay fatiga o dolor.",
        "rounds": 2,
        "rest": "60 s tras cada estación",
        "hyrox": true,
        "stations": true
      },
      "F · Vuelta a la calma": {
        "type": "cooldown",
        "minutes": 5,
        "how": "Camina tranquila; termina antes si hay dolor o técnica deteriorada."
      }
    }
  },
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
      "value": "Lunes a viernes. Tres estímulos de pierna/glúteo (lunes, miércoles y viernes), dos sesiones de espalda, hombro y resistencia (martes y jueves)."
    },
    {
      "key": "Duración",
      "value": "Objetivo 60–80 min por sesión, incluidos calentamiento, descansos, transiciones y vuelta a la calma."
    },
    {
      "key": "Objetivo",
      "value": "Entrenamiento híbrido de 5 días, con prioridad glúteos/piernas y espalda; capacidad aeróbica progresiva tipo HYROX adaptado."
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
      "value": "Sin curl femoral en máquina, extensiones de cuádriceps, farmer’s carry ni máquinas HYROX especializadas. Se incluyen búlgaras en rango indoloro; sin saltos ni zancadas profundas."
    },
    {
      "key": "Importante",
      "value": "El dolor de rodilla recurrente merece evaluación profesional, especialmente si aumenta, hay inflamación, bloqueo o inestabilidad. No se debe forzar un ejercicio doloroso."
    }
  ],
  "guidance": [
    {
      "key": "Series normales",
      "value": "Completa todas las series del ejercicio antes de pasar al siguiente. Ejemplo: hip thrust 4 × 6–8 = haz 6–8 repeticiones, descansa 2 min y repite hasta terminar las cuatro series."
    },
    {
      "key": "Superserie · ejemplo práctico",
      "value": "Si ves 3 vueltas de remo y elevaciones: 1) haz el remo, 2) pasa a las elevaciones en 15–30 segundos, 3) descansa 75–90 segundos, 4) vuelve al remo. Eso es una vuelta. Haz tres vueltas; NO hagas tres series de remo seguidas."
    },
    {
      "key": "Circuito HYROX · una estación por carrera",
      "value": "Sigue los pasos numerados en orden. Cada tramo aeróbico va seguido de una estación funcional. Descansa después de cada estación y repite toda la secuencia el número de vueltas indicado. No saltes de la trotadora en marcha."
    },
    {
      "key": "RIR y RPE",
      "value": "RIR 2 = terminar una serie sintiendo que podrías hacer 2 repeticiones más. RPE 5–6 = esfuerzo moderado (puedes hablar en frases). RPE 7 = desafiante pero controlado. No entrenes al fallo ni hagas sprints en las estaciones."
    },
    {
      "key": "Progresión de fuerza",
      "value": "Cuando completes el extremo alto de repeticiones en todas las series, con el RIR indicado y sin molestias durante ni después, aumenta la carga mínima disponible y vuelve al extremo bajo. No añadas series solo por entrenar más tiempo."
    },
    {
      "key": "Progresión HYROX",
      "value": "Comienza con las estaciones ligeras y caminata/trote según tolerancia. Si no estás adaptada a correr, empieza trotando solo en dos días no consecutivos; el resto caminata o bicicleta. Aumenta primero la duración de los tramos en pequeñas cantidades, o las repeticiones de una estación, no todo a la vez."
    },
    {
      "key": "Rodilla y recuperación",
      "value": "Si un movimiento provoca dolor, detente; usa una alternativa indolora o elimina el bloque. No entrenes atravesando dolor. Si hay dolor recurrente, empeoramiento, hinchazón, bloqueo o inestabilidad, busca evaluación profesional. Descansa el fin de semana."
    },
    {
      "key": "Duración real",
      "value": "Los minutos de cada bloque son presupuestos aproximados que incluyen descansos, preparación y transiciones. La meta es 60–80 min, no mantenerte en el gimnasio por cumplir el reloj. Si una máquina no está disponible, usa un espacio seguro y adapta el orden sin alterar las series."
    },
    {
      "key": "Material",
      "value": "Trotadora, bicicleta estática habitual, barra, mancuernas, poleas y banco firme. Prensa y abducción de máquina convencional. Sin SkiErg, trineos ni farmer’s carry."
    }
  ],
  "hyrox": {
    "intro": "HYROX oficial alterna ocho carreras de 1 km con ocho estaciones. En LAUFIT practicamos esa estructura en mini sesiones los miércoles (6 tramos + 6 estaciones) y viernes (4 tramos + 4 estaciones), a ritmo controlado. Los burpees elevados, el thruster y las tracciones son variantes preparatorias, no estaciones oficiales homologadas. No necesitas equipo especializado ni marcas de competición.",
    "source": "https://hyrox.com/the-fitness-race/",
    "stations": [
      {
        "name": "SkiErg",
        "race": "1.000 m",
        "learn": "Miércoles: jalón de brazos rectos en polea. Aprende la tracción de dorsales y el ritmo sin necesitar SkiErg.",
        "status": "Adaptación",
        "exercise": "Jalón de brazos rectos en polea"
      },
      {
        "name": "Sled Push",
        "race": "50 m",
        "learn": "Trineo especializado; no hace falta simularlo ni empujar una trotadora apagada.",
        "status": "Posponer"
      },
      {
        "name": "Sled Pull",
        "race": "50 m",
        "learn": "Trineo especializado. La tracción en polea desarrolla fuerza general, no replica el movimiento de carrera.",
        "status": "Posponer",
        "exercise": "Remo sentado en polea"
      },
      {
        "name": "Burpee Broad Jumps",
        "race": "80 m",
        "learn": "Miércoles y viernes: manos en banco estable, pasos atrás y adelante, sin salto ni flexión de pecho.",
        "status": "Adaptación",
        "exercise": "Burpee elevado sin salto"
      },
      {
        "name": "Rowing",
        "race": "1.000 m",
        "learn": "Viernes: remo sentado en polea con carga ligera. Es preparación muscular, no equivalencia al remo ergómetro.",
        "status": "Adaptación",
        "exercise": "Remo sentado en polea"
      },
      {
        "name": "Farmer's Carry",
        "race": "200 m",
        "learn": "Estación oficial de referencia; no se incluye por preferencia de Laura.",
        "status": "No programado"
      },
      {
        "name": "Sandbag Lunges",
        "race": "100 m",
        "learn": "Lunes: sentadilla búlgara como preparación de fuerza y estabilidad unilateral. No replica la zancada con saco de competición; las zancadas cargadas específicas se introducen más adelante según tolerancia.",
        "status": "Preparación",
        "exercise": "Sentadilla búlgara con mancuernas"
      },
      {
        "name": "Wall Balls",
        "race": "100 repeticiones",
        "learn": "Miércoles: thruster con mancuernas ligeras y recorrido corto indoloro, sin lanzar. Si molesta, press sentado.",
        "status": "Adaptación",
        "exercise": "Thruster con mancuernas (rango cómodo)"
      }
    ],
    "progression": [
      {
        "key": "Miércoles · aprende",
        "value": "2 vueltas de 3 tramos de 3 min + 3 estaciones diferentes (burpee elevado, tracción recta y thruster). Practica las transiciones y la respiración."
      },
      {
        "key": "Viernes · conecta",
        "value": "2 vueltas de 2 tramos de 4 min + remo y burpee elevado. El objetivo es recuperar el ritmo tras cada estación, sin aumentar la velocidad."
      },
      {
        "key": "Cuando se sienta sostenible",
        "value": "Solo si recuperas bien y no hay molestias al día siguiente, aumenta ligeramente un tramo o una estación. Las estaciones oficiales con equipos o saltos se pueden aprender más adelante con técnica supervisada."
      }
    ],
    "officialVideo": {
      "id": "sP_UcL8oH58",
      "title": "HYROX · demostración oficial de las ocho estaciones"
    }
  },
  "videos": {
    "Trotadora": {
      "id": "56hogeADi5U",
      "title": "The Body Mechanic · Técnica en trotadora",
      "note": "Adapta la velocidad al esfuerzo indicado. No corras si hay dolor."
    },
    "Bicicleta estática": {
      "id": "VJpAj936QEo",
      "title": "Technogym Upright Cycle · Tutorial",
      "note": "Ajusta el sillín y usa resistencia tolerable."
    },
    "Hip thrust con barra": {
      "id": "S_uZP4UH6J0",
      "title": "Mind Pump TV · Barbell hip thrust"
    },
    "Prensa inclinada (rango cómodo)": {
      "id": "q4W4_VJbKW0",
      "title": "PureGym · 45-degree leg press",
      "note": "Usa menos recorrido que el video si lo necesitas; detén el ejercicio si hay dolor."
    },
    "Abducción en máquina": {
      "id": "tn-ABeb1QAM",
      "title": "Morgan, M.S., CPT · Seated hip abduction machine"
    },
    "Jalón al pecho": {
      "id": "JGeRYIZdojU",
      "title": "PureGym · Lat pulldown"
    },
    "Remo sentado en polea": {
      "id": "lJoozxC0Rns",
      "title": "PureGym · Seated cable row"
    },
    "Elevaciones laterales con mancuernas": {
      "id": "Y29xKcze8Ik",
      "title": "Physique Development · Dumbbell lateral raise"
    },
    "Face pull": {
      "id": "0Po47vvj9g4",
      "title": "PureGym · Cable face pull"
    },
    "Curl de bíceps con mancuernas": {
      "id": "MtXdEcW3Eog",
      "title": "PureGym · Double arm dumbbell curl",
      "note": "El video usa banco; realiza la variante sentada como se muestra."
    },
    "Peso muerto rumano con mancuernas": {
      "id": "QFbZevA7dps",
      "title": "NASM · Dumbbell Romanian deadlift"
    },
    "Puente de glúteos a una pierna": {
      "id": "sVfp4LN9niA",
      "title": "PureGym · Single-leg glute bridge"
    },
    "Burpee elevado sin salto": {
      "id": "GW8HU70Senk",
      "title": "Redefining Strength · Step Back Bench Squat Thrust",
      "note": "Elige únicamente la PRIMERA variante del video: manos sobre banco estable, un pie a la vez, sin flexión de pecho y sin salto."
    },
    "Jalón de brazos rectos en polea": {
      "id": "3ikjqmJZ0U8",
      "title": "FITBODY · Straight arm cable pulldown",
      "note": "Trabajo de tracción como preparación general para SkiErg; no reproduce la estación."
    },
    "Thruster con mancuernas (rango cómodo)": {
      "id": "u3wKkZjE8QM",
      "title": "CrossFit · The dumbbell thruster",
      "note": "El video muestra el movimiento completo. Laura debe usar mancuernas muy ligeras y una sentadilla corta e indolora; si no se tolera, press sentado."
    },
    "Remo con mancuernas y pecho apoyado": {
      "id": "ro2vfHfD0DQ",
      "title": "Jack Hanrahan Fitness · Chest supported dumbbell row"
    },
    "Press de hombros sentado con mancuernas": {
      "id": "E9ShwbwZ1zw",
      "title": "Physique Development · Seated dumbbell shoulder press"
    },
    "Pájaros con mancuernas y pecho apoyado": {
      "id": "wf47SZxyWUk",
      "title": "Dumbbell chest supported reverse fly"
    },
    "Press Pallof en polea": {
      "id": "SY5lRzBPtM4",
      "title": "Fitness Lab · Cable Pallof press"
    },
    "Sentadilla goblet a banco (rango cómodo)": {
      "id": "NsGc-UsYexU",
      "title": "The Sustainable Training Method · Goblet squat to bench",
      "note": "Banco alto y rango indoloro; no fuerces profundidad."
    },
    "Patada de glúteo en polea": {
      "id": "SqO-VUEak2M",
      "title": "PureGym · Cable kickback"
    },
    "Sentadilla búlgara con mancuernas": {
      "id": "6FWMJ57rWJE",
      "title": "Fitness Lab · Dumbbell rear foot elevated split squat",
      "note": "Comienza sin carga si es necesario. Ajusta el recorrido para que sea indoloro, sin buscar profundidad máxima."
    }
  }
};
