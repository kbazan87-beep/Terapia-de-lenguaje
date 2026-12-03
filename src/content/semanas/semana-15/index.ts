import type { EvidenciaGaleria, EvidenciaImagen, EvidenciaVideo, Semana } from '../../tipos'

/**
 * Semana 15 — contenido tomado de «Portafolio semana 15» (Word), la presentación «Del aula a la comunidad», la
 * captura de la clase y las fotos y el video de la jornada quirúrgica de Operación Sonrisa Perú.
 * Por privacidad, en las fotos se difuminan los rostros de los pacientes, de sus familias y los formularios;
 * los originales se conservan en el repositorio.
 */

const PPT = 'Presentación de clase «Del aula a la comunidad», semana 15'
// Archivos servidos aparte (public/media/semana-15) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-15`

const preparacion: EvidenciaImagen = {
  tipo: 'imagen',
  id: 'preparacion-jornada',
  titulo: 'Preparación de la jornada de Operación Sonrisa',
  descripcion: 'Organización por equipos de las charlas, la infografía y los materiales para la jornada quirúrgica.',
  autoria: 'Captura de la clase teórica',
  src: `${MEDIA}/preparacion-jornada.jpg`,
  alt: 'Diapositiva con la organización por equipos: «Charlas e infografía» (estimulación del lenguaje, cuidados de la audición y lactancia) y «Materiales (p-t-k)» (díptico para pintar, canciones en QR, juego de mesa o tarjetas de un sonido y díptico de estimulación por edades), con los nombres de las responsables.',
}

const video: EvidenciaVideo = {
  tipo: 'video',
  id: 'video-jornada',
  titulo: 'Inicio del programa quirúrgico',
  descripcion: 'Video del equipo de voluntarios al iniciar el Programa Quirúrgico Internacional de Operación Sonrisa en el Hospital Carrión.',
  src: `${MEDIA}/jornada-quirurgica.mp4`,
  poster: `${MEDIA}/jornada-quirurgica-poster.jpg`,
  formato: 'Video vertical de 6 segundos',
}

const foto = (id: string, nombre: string, descripcion: string, alt: string) => ({
  id,
  nombre,
  formato: 'Fotografía',
  modalidad: 'Grupal',
  descripcion,
  paginas: [{ src: `${MEDIA}/fotos/${id}.jpg`, etiqueta: 'Foto', alt }],
})

const fotos: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'fotos-jornada',
  titulo: 'Fotos de la jornada quirúrgica',
  descripcion: 'Por privacidad, los rostros de los pacientes y de sus familias, y los formularios, aparecen difuminados.',
  materiales: [
    foto('mural', 'Mural de terapia de lenguaje', 'El mural ya armado, con las infografías y los PPT impresos.', 'Mural del espacio de terapia de lenguaje con infografías y diapositivas impresas sobre estimulación del lenguaje, decorado con flores y corazones de colores.'),
    foto('entrega-dipticos', 'Entrega de dípticos', 'Nos acercamos a los padres que esperaban y les entregamos el díptico según la edad de su hijo.', 'Una alumna entrega materiales a las familias que esperan afuera del hospital; los rostros de las familias y de los niños están difuminados.'),
    foto('evaluacion', 'Evaluación en el estante de terapia de lenguaje', 'Las terapeutas de lenguaje evaluaban a los pacientes en el espacio que preparamos.', 'Espacio de terapia de lenguaje bajo un toldo, con alumnas y terapeutas alrededor de una mesa; los rostros de los pacientes y sus familias, y los formularios, están difuminados.'),
    foto('primer-equipo', 'Primer equipo', 'Las compañeras del primer horario, de 8 a 10 de la mañana.', 'Grupo de alumnas sonrientes junto al mural de terapia de lenguaje, con abanicos azules de Operación Sonrisa.'),
    foto('equipo-tl', 'Primer equipo con el equipo de terapia de lenguaje', 'El primer equipo junto a las terapeutas de lenguaje de la jornada.', 'Alumnas del primer horario y terapeutas de lenguaje posando juntas frente al espacio de terapia de lenguaje.'),
  ],
}

export const semana15: Semana = {
  numero: 15,
  slug: 'semana-15',
  titulo: 'Del aula a la comunidad: reflexión de la experiencia comunitaria',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 25 de noviembre de 2026', fechaISO: '2026-11-25' },
    { tipo: 'Práctica', fecha: 'Sábado 28 de noviembre de 2026', fechaISO: '2026-11-28' },
  ],

  teoria: {
    titulo: 'Reflexionar para mejorar la siguiente intervención',
    introduccion: 'Clase 15 · Del aula a la comunidad: reflexión de la experiencia comunitaria',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencias',
        titulo: 'EVIDENCIA',
        descripcion: 'Preparación de la jornada de Operación Sonrisa por equipos.',
        evidencias: [preparacion],
        procedencia: 'Evidencia de teoría',
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'reflexion-sedes',
            titulo: 'Reflexión de la experiencia en las cuatro sedes',
            sintesis: 'Pasar de describir lo hecho a extraer aprendizajes.',
            desarrollo:
              'Cada grupo comparte en 6 minutos qué hizo, qué encontró, qué aprendió y qué cambiaría en su sede, que fueron Operación Sonrisa Perú, CEBE, IEI Paz y Amor y PRITE. Las demás escuchan y anotan una semejanza y una pregunta. El objetivo es pasar de describir lo hecho a extraer aprendizajes.',
            cita: 'Ficha de teoría, semana 15',
          },
          {
            id: 'tamizaje-conjunto',
            titulo: 'Tamizaje auditivo conjunto',
            sintesis: '15 alumnas y 30 pacientes evaluados, analizados con el ciclo de Gibbs.',
            desarrollo:
              'Fue una acción de las 15 alumnas, con 30 pacientes evaluados. Se analizó cómo se organizaron los roles, el flujo de pacientes y los tiempos de espera, qué se hizo con quienes no pasaron el tamizaje, cómo se explicaron los resultados a las familias y por qué la audición importa en el desarrollo del habla y del lenguaje. Se aplicó el ciclo reflexivo de Gibbs.',
            cita: '(Gibbs, 1988)',
          },
          {
            id: 'comunicacion-familias',
            titulo: 'Comunicación con las familias y cierre del semestre',
            sintesis: 'Sencilla, práctica y respetuosa; el cierre fue Divertilenguaje.',
            desarrollo:
              'La charla a las familias de la jornada quirúrgica de Operación Sonrisa debe ser sencilla, práctica y respetuosa: palabras cotidianas, demostrar y dejar que los padres prueben con su hijo, y escuchar primero porque las familias esperan con preocupación. El cierre fue Divertilenguaje, un taller lúdico de 1 h 30 min para niños de 5 a 10 años que integra los cuatro componentes del lenguaje.',
            cita: 'Ficha de teoría, semana 15',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'Lo vivido en las sedes, el tamizaje auditivo conjunto y la preparación del cierre del semestre.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 15.',
          raiz: {
            id: 'raiz',
            titulo: 'Del aula a la comunidad',
            resumen: '15 alumnas, 4 sedes, 1 equipo',
            detalle: ['Reflexionamos sobre lo vivido en las sedes y en las acciones conjuntas, y preparamos el cierre del semestre.'],
            fuente: PPT,
            hijos: [
              {
                id: 'sedes',
                titulo: 'Lo que hicimos en las sedes',
                resumen: 'Tamizajes y talleres para padres',
                relacion: 'recoge',
                fuente: PPT,
                hijos: [
                  {
                    id: 'guia',
                    titulo: 'Cuatro preguntas para compartir',
                    resumen: '6 minutos por sede',
                    relacion: 'responde',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'hicimos', titulo: '¿Qué hicimos?', detalle: ['Población, número de niños tamizados y taller realizado.'], fuente: PPT },
                      { id: 'encontramos', titulo: '¿Qué encontramos?', detalle: ['Dificultades más frecuentes y necesidades de las familias.'], fuente: PPT },
                      { id: 'aprendimos', titulo: '¿Qué aprendimos?', detalle: ['Sobre la comunidad, el trabajo en equipo y nuestro rol.'], fuente: PPT },
                      { id: 'cambiariamos', titulo: '¿Qué cambiaríamos?', detalle: ['Una mejora concreta si volviéramos a la sede.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'tamizaje',
                titulo: 'Tamizaje auditivo conjunto',
                resumen: '15 alumnas y 30 pacientes',
                relacion: 'analiza el',
                fuente: PPT,
                hijos: [
                  {
                    id: 'conversar',
                    titulo: 'Para conversar',
                    resumen: 'Organización, derivación y explicación',
                    relacion: 'revisa',
                    lista: ['Roles, flujo de pacientes y tiempos de espera', 'Qué se hizo con quienes no pasaron el tamizaje', 'Cómo se explicaron los resultados a las familias', 'Por qué importa la audición en el desarrollo del habla y el lenguaje'],
                    fuente: PPT,
                  },
                  {
                    id: 'gibbs',
                    titulo: 'Ciclo reflexivo de Gibbs',
                    resumen: 'De describir a un plan de acción',
                    relacion: 'aplica el',
                    lista: ['Describir', 'Sentir', 'Evaluar', 'Analizar', 'Concluir', 'Plan de acción'],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'cierre',
                titulo: 'Jornada quirúrgica y cierre',
                resumen: 'Charlas en la sala de espera y Divertilenguaje',
                relacion: 'prepara la',
                fuente: PPT,
                hijos: [
                  {
                    id: 'charlas',
                    titulo: 'Tres charlas, un mensaje por familia',
                    resumen: 'En la sala de espera del Hospital Carrión',
                    relacion: 'organiza',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'estimulacion', titulo: 'Estimulación del lenguaje', detalle: ['Hablar cara a cara y nombrar lo que hacen juntos; esperar y responder a gestos y balbuceos; leer y cantar juntos cada día.'], fuente: PPT },
                      { id: 'lactancia', titulo: 'Lactancia materna', detalle: ['Succionar ejercita músculos que luego usará al hablar; miradas y contacto: las primeras conversaciones; con fisura, orientación del equipo especializado.'], fuente: PPT },
                      { id: 'sonidos', titulo: 'Jugando con los sonidos', detalle: ['Onomatopeyas, canciones y rimas; palmas para separar palabras en sílabas; adivinanzas con el sonido que el niño practica.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'como-hablar',
                    titulo: 'Cómo hablar con las familias',
                    resumen: 'Breve, sencillo, práctico y respetuoso',
                    relacion: 'cuida',
                    lista: ['Breve: 10 a 15 minutos, repetidos en ciclos', 'Sencillo: palabras cotidianas, sin tecnicismos', 'Práctico: demostrar y que los padres prueben con su hijo', 'Respetuoso: las familias esperan con preocupación; escuchar primero'],
                    fuente: PPT,
                  },
                  {
                    id: 'divertilenguaje',
                    titulo: 'Divertilenguaje',
                    resumen: 'Taller lúdico de cierre',
                    relacion: 'cierra con',
                    detalle: ['Taller lúdico de 1 h 30 min en OSP para niños de 5 a 10 años, que integra los cuatro componentes del lenguaje.'],
                    fuente: PPT,
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Reflexionar, trabajar en equipo y comunicar con claridad',
            detalle: [
              'El terapeuta de lenguaje en la comunidad reflexiona sobre lo vivido para mejorar su siguiente intervención. Trabaja en equipo, comunica resultados a las familias con claridad y respeto, y deriva cuando corresponde. La clase también recordó lo que falta para cerrar: el portafolio digital con las evidencias de teoría y práctica, y la autoevaluación.',
            ],
            fuente: 'Ficha de teoría de la semana 15.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'Jornada quirúrgica de OSP en el Hospital Carrión',
    proposito: 'Preparar el espacio de terapia de lenguaje y orientar a las familias que esperaban durante la jornada quirúrgica de Operación Sonrisa Perú.',
    actividad:
      'Participé en la jornada quirúrgica de Operación Sonrisa Perú en el Hospital Daniel Alcides Carrión. Nos dividimos en dos grupos y me tocó el primer horario, de 8 a 10 de la mañana. Como primer grupo, preparamos el espacio de terapia de lenguaje: decoramos y organizamos el estante, colocamos el mural con las infografías y los PPT impresos, y ordenamos las actividades. Me encargué de la implementación del mural, es decir, de colocar y decorar las infografías y los PPT impresos para que se pudieran ver. Cuando empezó la jornada, nos acercamos a los padres que esperaban, les preguntamos la edad de su hijo y les entregamos el díptico correspondiente sobre estimulación del lenguaje desde los 3 meses hasta los 2 años. Les explicamos su contenido y les dimos una ficha con un QR a un cancionero para estimular el lenguaje en casa. Durante el recorrido nos explicaron cómo funciona la jornada: los niños con fisura labiopalatina pasan por varias estaciones (historia clínica, cirugía estética, anestesiología, pediatría, nutrición, ortodoncia y terapia de lenguaje) para reunir la información que permita programar su cirugía. También observé cómo las terapeutas de lenguaje certificadas evaluaban a los pacientes: revisaban el paladar, les pedían decir algunas palabras y miraban la movilidad.',
    etiquetaCategorias: 'Estaciones de la jornada',
    categorias: ['Historia clínica', 'Cirugía estética', 'Anestesiología', 'Pediatría', 'Nutrición', 'Ortodoncia', 'Terapia de lenguaje'],
    modalidad: 'Grupal, con las compañeras del primer horario (Claudia de la Cruz, Karelli Cáceres, Lía Juárez, Samantha Hernández, Alessandra Padilla y Andrea).',
    producto: 'Fotos del mural ya armado, entrega del díptico y del equipo del primer horario.',
    aprendizaje: [
      'Aprendí cómo se organiza una jornada quirúrgica y qué lugar ocupa el terapeuta de lenguaje dentro de un equipo con varias especialidades, que reúne información para decidir los siguientes pasos de cada paciente. Observar la evaluación de las terapeutas me mostró qué se mira en un paciente con fisura (el paladar, la movilidad y el habla) y que hay casos leves y casos más complejos, incluso personas mayores de 3 años y adultos que aún esperan la operación. También vi que la sala de espera es una oportunidad para hacer educación: acercarnos a las familias, preguntar la edad y dar la información adecuada con un material sencillo, como un díptico y un QR con canciones, ayuda a que los padres sigan estimulando el lenguaje en casa mientras esperan la cirugía.',
      'En un contexto comunitario real prepararía el espacio con materiales claros y atractivos, y usaría el tiempo de espera de las familias para orientarlas sobre estimulación del lenguaje, con una explicación breve y un recurso que puedan llevarse.',
    ],
    evidencia: {
      titulo: 'Fotos y video de la jornada quirúrgica',
      descripcion: 'Evidencia de la práctica: el mural, la entrega de dípticos y el equipo del primer horario.',
      boton: 'Ver las fotos y el video',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'La espera de las familias puede aprovecharse para educar, con materiales simples y explicaciones cortas.',
    original:
      'Esta semana en teoría reflexionamos sobre la experiencia comunitaria de las sedes y nos preparamos para la jornada de Operación Sonrisa, y en práctica participé en la jornada quirúrgica del Hospital Carrión, donde preparé el mural de terapia de lenguaje y entregué dípticos y un QR de cancionero a las familias que esperaban. Me pareció muy interesante ver cómo trabajan juntas varias especialidades y cómo las terapeutas evalúan el paladar, el habla y la movilidad. Esto se relaciona con lo que vimos de intersectorialidad e integralidad, porque el paciente no se atiende en un solo servicio, sino en una ruta donde cada profesional aporta y el terapeuta de lenguaje tiene un lugar dentro del equipo. También me hizo ver que la espera de las familias puede aprovecharse para educar, con materiales simples y explicaciones cortas. En una próxima jornada prepararía el espacio con anticipación, dividiría bien las tareas y practicaría cómo explicar el díptico en pocas palabras. Me falta aprender más sobre cómo se evalúa a un paciente con fisura para poder hacerlo con más seguridad.',
    etapas: [
      {
        id: 'que',
        pregunta: '¿Qué?',
        accion: 'Describir',
        proposito: 'Presento los hechos y aprendizajes principales de la semana.',
        respuestas: [
          {
            pregunta: '¿Qué hicimos o aprendimos esta semana?',
            texto:
              'Esta semana en teoría reflexionamos sobre la experiencia comunitaria de las sedes y nos preparamos para la jornada de Operación Sonrisa, y en práctica participé en la jornada quirúrgica del Hospital Carrión, donde preparé el mural de terapia de lenguaje y entregué dípticos y un QR de cancionero a las familias que esperaban.',
          },
          {
            pregunta: '¿Qué me llamó la atención?',
            texto: 'Me pareció muy interesante ver cómo trabajan juntas varias especialidades y cómo las terapeutas evalúan el paladar, el habla y la movilidad.',
          },
        ],
      },
      {
        id: 'y-que',
        pregunta: '¿Y qué?',
        accion: 'Analizar',
        proposito: 'Explico por qué lo aprendido es relevante para la atención comunitaria y para mi formación.',
        respuestas: [
          {
            pregunta: '¿Cómo se relaciona con la teoría?',
            texto:
              'Esto se relaciona con lo que vimos de intersectorialidad e integralidad, porque el paciente no se atiende en un solo servicio, sino en una ruta donde cada profesional aporta y el terapeuta de lenguaje tiene un lugar dentro del equipo.',
          },
          {
            pregunta: '¿Qué más descubrí?',
            texto: 'También me hizo ver que la espera de las familias puede aprovecharse para educar, con materiales simples y explicaciones cortas.',
          },
        ],
      },
      {
        id: 'ahora-que',
        pregunta: '¿Ahora qué?',
        accion: 'Proyectar',
        proposito: 'Planteo cómo llevar lo aprendido a situaciones profesionales y cuáles son mis siguientes retos.',
        respuestas: [
          {
            pregunta: '¿Qué haría en una próxima jornada?',
            texto: 'En una próxima jornada prepararía el espacio con anticipación, dividiría bien las tareas y practicaría cómo explicar el díptico en pocas palabras.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta aprender más sobre cómo se evalúa a un paciente con fisura para poder hacerlo con más seguridad.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [fotos, video] },

  referencias: [
    {
      id: 'gibbs-1988',
      fragmentos: [{ texto: 'Gibbs, G. (1988). ' }, { texto: 'Learning by doing: A guide to teaching and learning methods', cursiva: true }, { texto: '. Further Education Unit.' }],
    },
    {
      id: 'rolfe-2001',
      fragmentos: [
        { texto: 'Rolfe, G., Freshwater, D. y Jasper, M. (2001). ' },
        { texto: "Critical reflection for nursing and the helping professions: A user's guide", cursiva: true },
        { texto: '. Palgrave.' },
      ],
    },
  ],
}
