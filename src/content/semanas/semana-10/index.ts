import type { EvidenciaGaleria, EvidenciaImagen, Semana } from '../../tipos'

/**
 * Semana 10 — contenido tomado de «Portafolio semana 10» (Word), la presentación «Semana 10 — Elaborar programas:
 * programas de intervención en la salud comunitaria», las capturas del Padlet de la clase y los materiales
 * de la charla para padres (diapositivas y díptico).
 */

const PPT = 'Presentación de clase «Elaborar programas de intervención en la salud comunitaria», semana 10'
// Archivos servidos aparte (public/media/semana-10) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-10`

const padlet = (parte: number, alt: string): EvidenciaImagen => ({
  tipo: 'imagen',
  id: `padlet-sedes-${parte}`,
  titulo: `Padlet sobre las sedes de práctica · parte ${parte}`,
  descripcion:
    parte === 1
      ? 'Cada grupo respondió qué le gustó de la sede y qué aportes haría para la difusión. Mi grupo trabajó sobre el CEBE.'
      : 'Continuación del tablero, con el resto de las respuestas.',
  autoria: 'Captura de la clase teórica',
  src: `${MEDIA}/padlet-sedes-${parte}.png`,
  alt,
})

const TITULOS_CHARLA = [
  '¿Cómo estimular el lenguaje en casa?',
  '¡Bienvenidos!',
  'Antes de empezar… ¡Conversemos!',
  '¿Por qué es importante estimular el lenguaje?',
  'El lenguaje se aprende en la vida diaria',
  '5 estrategias para el día a día',
  'Habla y escucha con atención',
  'Habla y escucha con atención: ¿cómo responderías?',
  'Miren y comenten cuentos',
  '¿Qué le preguntarías?',
  'Jueguen y conversen',
  'A jugar con palabras',
  'Canten, rimen y hagan pausas',
  '¡Completemos la canción!',
  'Enséñale palabras en contexto',
  'De una palabra a una frase',
  'Frases que ayudan a conversar más',
  '¿Qué conviene evitar y qué hacer en su lugar?',
  'Recursos sencillos para usar en casa',
  'Hoy me comprometo a…',
  'Gracias',
]

const materialesCharla: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'charla-iei-la-perla',
  titulo: 'Charla para padres: «¿Cómo estimular el lenguaje en casa?»',
  descripcion: 'Materiales de la charla que dimos en la IEI La Perla a padres de niños de 3 a 5 años.',
  materiales: [
    {
      id: 'charla',
      nombre: 'Charla en PPT',
      formato: `Presentación, ${TITULOS_CHARLA.length} diapositivas`,
      modalidad: 'Grupal',
      publico: 'los padres',
      descripcion: '«¿Cómo estimular el lenguaje en casa? Estrategias sencillas y efectivas para el día a día», con cinco estrategias, ejemplos y pequeñas dinámicas para hacer con los padres.',
      paginas: TITULOS_CHARLA.map((t, i) => ({
        src: `${MEDIA}/charla/d-${String(i + 1).padStart(2, '0')}.jpg`,
        etiqueta: `Diapositiva ${i + 1}: ${t}`,
        alt: `Diapositiva ${i + 1} de la charla para padres: ${t}.`,
      })),
    },
    {
      id: 'diptico',
      nombre: 'Díptico',
      formato: 'Impreso, 2 caras',
      modalidad: 'Grupal',
      publico: 'los padres',
      descripcion: 'Díptico «¿Cómo estimular el lenguaje en casa? Conectar, no hacerlo perfecto», que entregamos al final para que los padres tengan la información a la mano.',
      paginas: [
        {
          src: `${MEDIA}/diptico/p-1.jpg`,
          etiqueta: 'Cara exterior',
          alt: 'Cara exterior del díptico: a la derecha la portada «Taller para padres. ¿Cómo estimular el lenguaje en casa? Conectar, no hacerlo perfecto»; a la izquierda «El lenguaje se aprende en la vida diaria», con ejemplos al comer, vestirse, pasear y jugar, y ¿Por qué es importante?',
        },
        {
          src: `${MEDIA}/diptico/p-2.jpg`,
          etiqueta: 'Cara interior',
          alt: 'Cara interior del díptico: «5 estrategias para estimular el lenguaje» con un ejemplo para cada una, «Frases que abren la conversación», «¿Qué conviene evitar?» y «10 minutos al día».',
        },
      ],
    },
  ],
}

export const semana10: Semana = {
  numero: 10,
  slug: 'semana-10',
  titulo: 'Elaborar programas de intervención en la salud comunitaria',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 21 de octubre de 2026', fechaISO: '2026-10-21' },
    { tipo: 'Práctica', fecha: 'Sábado 24 de octubre de 2026', fechaISO: '2026-10-24' },
  ],

  teoria: {
    titulo: 'Diseñar a partir de lo que observa la comunidad',
    introduccion: 'Clase 10 · Elaborar programas de intervención en la salud comunitaria (pautas del PIC)',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencias',
        titulo: 'EVIDENCIA',
        descripcion: 'Padlet sobre la sede que visitamos la semana pasada (en el caso de mi grupo, el CEBE).',
        evidencias: [
          padlet(
            1,
            'Tablero de Padlet con cuatro columnas: Grupo 1 - CEBE, Grupo 2 - IEI, Grupo 3 - OSP y Grupo 4 - PRITE, cada una con las preguntas «¿Qué te gustó de la sede?» y «¿Qué aportes harías para la difusión?» y las respuestas de las integrantes.',
          ),
          padlet(2, 'Parte inferior del mismo tablero de Padlet, con más respuestas de las integrantes de los grupos sobre su sede y sus aportes para la difusión.'),
        ],
        procedencia: 'Evidencia de teoría',
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'programa',
            titulo: 'Programa de intervención comunitaria',
            sintesis: 'Actividades organizadas para una población definida, a partir de necesidades reales y con la comunidad.',
            desarrollo:
              'Es un conjunto organizado de actividades dirigido a una población definida, que busca promover, prevenir o rehabilitar a partir de necesidades reales. Tiene objetivos medibles, recursos y tiempos, y se hace con la participación activa de la comunidad. No es lo mismo que un plan (lineamientos a largo plazo), un proyecto (intervención concreta) ni una actividad (una tarea específica). Se guía por la participación comunitaria, el enfoque familiar, la interculturalidad, la inclusión, la intersectorialidad y la sostenibilidad. Su ciclo es diagnóstico, diseño, ejecución y evaluación.',
            cita: '(OMS et al., 2010)',
          },
          {
            id: 'pic',
            titulo: 'Proyecto de Intervención Comunitaria (PIC)',
            sintesis: 'La estructura del curso para formular el programa, ordenada en seis preguntas.',
            desarrollo:
              'Es la estructura con la que formulamos el programa en el curso, ordenada en seis preguntas: dónde y con quiénes (datos generales y diagnóstico), qué problema, qué haremos y por qué (descripción, justificación y marco teórico), qué queremos lograr (objetivos), cómo lo haremos (estrategia, cronograma y recursos) y qué cambiará (impacto y resultados). Cada actividad debe responder a un objetivo específico y cada objetivo debe tener un indicador.',
            cita: '(UPCH, 2025)',
          },
          {
            id: 'arboles',
            titulo: 'Árbol de problemas y árbol de objetivos',
            sintesis: 'Del problema central, sus causas y efectos, a objetivos medibles.',
            desarrollo:
              'El árbol de problemas se arma con un problema central (el tronco), sus causas (las raíces) y sus efectos (las ramas), y debe salir del diagnóstico de la sede. Luego se pasa a un árbol de objetivos: el problema central da el objetivo general, las causas dan los objetivos específicos y los efectos dan el impacto esperado. Un objetivo bien formulado lleva un verbo en infinitivo medible, qué, en quiénes, y cómo y cuándo. Se evitan verbos como "conocer" o "concientizar" porque no se pueden observar ni medir.',
            cita: '(UPCH, 2025)',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'Qué es un programa comunitario, cómo se estructura el PIC y cómo pasar del problema a los objetivos.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 10.',
          raiz: {
            id: 'raiz',
            titulo: 'Programa de intervención comunitaria',
            resumen: 'Responder a una necesidad real de comunicación',
            detalle: ['Un programa responde a un problema real, identificado con la comunidad, y no a lo que queremos enseñar. Cada actividad responde a un objetivo y cada objetivo tendrá un indicador para evaluarlo.'],
            fuente: PPT,
            hijos: [
              {
                id: 'concepto',
                titulo: '¿Qué es?',
                resumen: 'Población, necesidad, objetivos, actividades y evaluación',
                relacion: 'se define por su',
                fuente: PPT,
                hijos: [
                  {
                    id: 'niveles',
                    titulo: 'Plan, programa, proyecto y actividad',
                    resumen: 'Cuatro niveles distintos',
                    relacion: 'se distingue de',
                    lista: ['Plan: orienta a largo plazo y define prioridades', 'Programa: agrupa proyectos con un objetivo común (p. ej., CRED)', 'Proyecto: intervención concreta, como nuestro PIC en la sede', 'Actividad: tarea específica para lograr un objetivo'],
                    fuente: PPT,
                  },
                  {
                    id: 'principios',
                    titulo: 'Principios',
                    resumen: 'Basados en la APS y la RBC',
                    relacion: 'se guía por',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'participacion', titulo: 'Participación comunitaria', detalle: ['La comunidad participa en todo el ciclo: identifica, decide y evalúa.'], fuente: PPT },
                      { id: 'enfoque-familiar', titulo: 'Enfoque familiar', detalle: ['La familia es la principal aliada del desarrollo de la comunicación.'], fuente: PPT },
                      { id: 'interculturalidad', titulo: 'Interculturalidad', detalle: ['Respeta la lengua, las costumbres y las formas de crianza.'], fuente: PPT },
                      { id: 'inclusion', titulo: 'Inclusión y derechos', detalle: ['Asegura la participación de las personas con discapacidad (RBC).'], fuente: PPT },
                      { id: 'intersectorialidad', titulo: 'Intersectorialidad', detalle: ['Articula salud, educación, gobierno local y programas sociales.'], fuente: PPT },
                      { id: 'sostenibilidad', titulo: 'Sostenibilidad', detalle: ['Deja capacidades instaladas que continúan cuando nos vamos.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'ciclo',
                    titulo: 'Ciclo del programa',
                    resumen: 'Diagnóstico, diseño, ejecución y evaluación',
                    relacion: 'sigue un',
                    detalle: ['La comunidad participa en cada etapa.'],
                    lista: ['Diagnóstico: conocer la comunidad y priorizar el problema', 'Diseño: objetivos, actividades, cronograma y recursos', 'Ejecución: charlas, talleres y Divertilenguaje en la sede', 'Evaluación: indicadores, resultados e informe'],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'estructura-pic',
                titulo: 'Estructura del PIC',
                resumen: 'Seis preguntas guían el proyecto',
                relacion: 'se formula con la',
                fuente: PPT,
                hijos: [
                  {
                    id: 'preguntas',
                    titulo: 'Las seis preguntas',
                    resumen: 'Cada una con sus apartados',
                    relacion: 'responde',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'donde', titulo: '¿Dónde y con quiénes?', detalle: ['Datos generales y diagnóstico situacional, con el mapa de actores de la comunidad.'], fuente: PPT },
                      { id: 'problema', titulo: '¿Qué problema?', detalle: ['Planteamiento del problema con el árbol de problemas.'], fuente: PPT },
                      { id: 'que-por-que', titulo: '¿Qué haremos y por qué?', detalle: ['Descripción, justificación y marco teórico, con citas en APA.'], fuente: PPT },
                      { id: 'lograr', titulo: '¿Qué queremos lograr?', detalle: ['Objetivo general y objetivos específicos.'], fuente: PPT },
                      { id: 'como', titulo: '¿Cómo lo haremos?', detalle: ['Estrategia de implementación, cronograma y recursos.'], fuente: PPT },
                      { id: 'cambiara', titulo: '¿Qué cambiará?', detalle: ['Impacto y resultados esperados: de la actividad al producto, al resultado y al impacto.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'indicadores',
                    titulo: 'Indicadores',
                    resumen: '¿Cómo sabremos si funcionó?',
                    relacion: 'se evalúa con',
                    lista: ['De proceso: ¿hicimos lo planificado?', 'De resultado: ¿se lograron los objetivos?', 'De impacto: ¿cambió la situación de la comunidad?'],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'arbol',
                titulo: 'Del problema a los objetivos',
                resumen: 'Árbol de problemas → árbol de objetivos',
                relacion: 'se planifica',
                detalle: ['El árbol debe salir del diagnóstico de la sede.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'conversion',
                    titulo: 'Del árbol de problemas al de objetivos',
                    resumen: 'Cada parte del árbol tiene su par',
                    relacion: 'se convierte',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'tronco', titulo: 'Problema central → objetivo general', detalle: ['El tronco del árbol da el objetivo general.'], fuente: PPT },
                      { id: 'raices', titulo: 'Causas → objetivos específicos', detalle: ['Las raíces del árbol dan los objetivos específicos.'], fuente: PPT },
                      { id: 'ramas', titulo: 'Efectos → impacto esperado', detalle: ['Las ramas del árbol dan el impacto esperado.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'formula',
                    titulo: 'Un objetivo bien formulado',
                    resumen: 'Verbo en infinitivo + qué + en quiénes + cómo y cuándo',
                    relacion: 'se redacta como',
                    detalle: [
                      'Ejemplo: Capacitar en 4 estrategias de estimulación del lenguaje a 20 padres de niños de 3 a 5 años de la IEI mediante 3 talleres, en noviembre.',
                      'Se evitan «conocer», «entender» y «concientizar», porque no se pueden observar ni medir.',
                    ],
                    fuente: PPT,
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Diseñar programas a partir de lo que observa en la comunidad',
            detalle: [
              'El terapeuta de lenguaje no solo atiende casos, también diseña programas a partir de lo que observa en la comunidad y no de lo que quiere enseñar. Para eso hace un diagnóstico de la sede, ubica a los actores (la institución educativa, el centro de salud, el municipio y las familias), plantea objetivos medibles y define cómo sabrá si funcionó. Para esto le sirven los tamizajes y los materiales de difusión que trabajó antes.',
            ],
            fuente: 'Ficha de teoría de la semana 10.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'IEI La Perla: charla para padres',
    proposito: 'Brindar a los padres de niños de 3 a 5 años estrategias sencillas y efectivas para estimular el lenguaje en casa.',
    actividad:
      'Con mi grupo fuimos al IEI La Perla y dimos una charla para padres de niños de nivel inicial (3 a 5 años) titulada "¿Cómo estimular el lenguaje en casa? Estrategias sencillas y efectivas". La presentación explicó por qué estimular el lenguaje es importante (expresarse, fortalecer el vínculo familiar y aprender y convivir) y que el lenguaje se aprende en la vida diaria, sin necesidad de una clase especial. Presentamos cinco estrategias: hablar y escuchar con atención, mirar y comentar cuentos, jugar y conversar, cantar, rimar y hacer pausas, y enseñar palabras en contexto. Con los padres hicimos pequeñas dinámicas, como elegir cómo responder a lo que dice un niño, inventar preguntas para un cuento, decir frases mientras se juega y completar una canción. También vimos qué conviene evitar, como corregir cada palabra, terminar sus frases, compararlo con otros niños o usar pantallas en lugar de conversar. Al final cada padre eligió una o dos acciones para practicar en casa y entregamos un díptico con la información, para que la tengan a la mano. La licenciada de la sede acompañó la charla, explicó los problemas que trae el uso constante de dispositivos electrónicos y conversó con los padres para hacerla más dinámica.',
    etiquetaCategorias: 'Las cinco estrategias',
    categorias: ['Hablar y escuchar con atención', 'Mirar y comentar cuentos', 'Jugar y conversar', 'Cantar, rimar y hacer pausas', 'Enseñar palabras en contexto'],
    modalidad: 'Grupal, con Ximena Abanto, Arantza Gamarra y Claudia de la Cruz.',
    producto: 'El PPT de la charla y el díptico.',
    aprendizaje: [
      'Aprendí que una charla para padres funciona mejor cuando es práctica y conversada, y no una exposición larga. Los padres estuvieron atentos y participativos, hacían preguntas, comentaban cómo se expresan sus hijos en casa y pedían más recomendaciones, lo que me mostró que las familias quieren herramientas concretas y no solo información. También vi que, cuando un padre cuenta una preocupación, hay que escuchar primero y dar sugerencias sencillas, sin diagnosticar, y orientar a un profesional cuando haga falta. El díptico ayuda a que el mensaje no se olvide después de la charla.',
      'En un contexto comunitario real repetiría este formato con ejemplos de la rutina de las familias, dejaría tiempo para sus preguntas y propondría una pequeña meta para la semana, para que la estimulación continúe en casa y no dependa de nosotras.',
    ],
    evidencia: {
      titulo: 'Materiales de la charla para padres',
      descripcion: 'Evidencia de la práctica: las diapositivas de la charla y el díptico que entregamos.',
      boton: 'Ver la charla y el díptico',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'Un programa debe partir de una necesidad real y construirse con la comunidad y no solo para ella.',
    original:
      'Esta semana en teoría aprendimos a elaborar un programa de intervención comunitaria, desde el diagnóstico y el árbol de problemas hasta los objetivos, y en práctica mi grupo dio una charla a padres del IEI La Perla sobre cómo estimular el lenguaje en casa. Me sorprendió lo participativos que fueron los padres, porque yo esperaba que solo escucharan, pero hicieron preguntas, contaron cómo hablan sus hijos y pidieron más recomendaciones. Esto importa porque muestra lo que vimos en la clase, que un programa debe partir de una necesidad real y construirse con la comunidad y no solo para ella. También noté que, para que las familias sigan las estrategias, tienen que ser simples y que se puedan practicar en la rutina. En una próxima charla dejaría más tiempo para responder dudas y propondría una meta pequeña para cada familia. Me falta aprender a responder con seguridad cuando un padre describe una dificultad más compleja, sin dar un diagnóstico y orientando bien.',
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
              'Esta semana en teoría aprendimos a elaborar un programa de intervención comunitaria, desde el diagnóstico y el árbol de problemas hasta los objetivos, y en práctica mi grupo dio una charla a padres del IEI La Perla sobre cómo estimular el lenguaje en casa.',
          },
          {
            pregunta: '¿Qué me llamó la atención o me sorprendió?',
            texto: 'Me sorprendió lo participativos que fueron los padres, porque yo esperaba que solo escucharan, pero hicieron preguntas, contaron cómo hablan sus hijos y pidieron más recomendaciones.',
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
            pregunta: '¿Por qué es importante para la atención comunitaria?',
            texto: 'Esto importa porque muestra lo que vimos en la clase, que un programa debe partir de una necesidad real y construirse con la comunidad y no solo para ella.',
          },
          {
            pregunta: '¿Qué más descubrí?',
            texto: 'También noté que, para que las familias sigan las estrategias, tienen que ser simples y que se puedan practicar en la rutina.',
          },
          {
            pregunta: '¿Qué significa para mi formación como futura terapeuta de lenguaje?',
            texto: 'Cuando un padre cuenta una preocupación, hay que escuchar primero y dar sugerencias sencillas, sin diagnosticar, y orientar a un profesional cuando haga falta.',
            origen: 'práctica',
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
            pregunta: '¿Cómo lo aplicaría en una próxima charla?',
            texto: 'En una próxima charla dejaría más tiempo para responder dudas y propondría una meta pequeña para cada familia.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta aprender a responder con seguridad cuando un padre describe una dificultad más compleja, sin dar un diagnóstico y orientando bien.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [materialesCharla] },

  referencias: [
    {
      id: 'oms-2010',
      fragmentos: [{ texto: 'OMS, OIT, UNESCO e IDDC. (2010). ' }, { texto: 'Rehabilitación basada en la comunidad: guías para la RBC', cursiva: true }, { texto: '. Organización Mundial de la Salud.' }],
    },
    {
      id: 'upch-2025-pic',
      fragmentos: [
        { texto: 'Universidad Peruana Cayetano Heredia. (2025). ' },
        { texto: 'Proyecto de Intervención Comunitaria (PIC): plantilla del curso Terapia de Lenguaje en Atención Comunitaria', cursiva: true },
        { texto: '.' },
      ],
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
