import type { EvidenciaEnlace, EvidenciaGaleria, Semana } from '../../tipos'

/**
 * Semana 11 — contenido tomado de «Portafolio semana 11» (Word), la presentación «Análisis y evaluación de los
 * programas de intervención», el formato PIC (Word) y las evidencias de la práctica en el PRITE.
 */

const PPT = 'Presentación de clase «Análisis y evaluación de los programas de intervención», semana 11'
// Archivos servidos aparte (public/media/semana-11) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-11`
const paginas = (carpeta: string, n: number, nombre: string) =>
  Array.from({ length: n }, (_, i) => ({
    src: `${MEDIA}/${carpeta}/p-${String(i + 1).padStart(n > 9 ? 2 : 1, '0')}.jpg`,
    etiqueta: `Página ${i + 1}`,
    alt: `${nombre}, página ${i + 1} de ${n}.`,
  }))

const formatoPic: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'formato-pic',
  titulo: 'Formato PIC',
  descripcion: 'Formato de trabajo de la unidad 2 para diseñar el programa de atención comunitaria de la sede de práctica.',
  materiales: [
    {
      id: 'formato',
      nombre: 'Formato PIC',
      formato: 'Documento, 9 páginas',
      modalidad: 'Formato de la clase',
      descripcion: '«Programa de Atención Comunitaria para la sede de práctica»: instrucciones y secciones que cada grupo completa con la información real de su sede, a partir de los resultados de su tamizaje.',
      paginas: paginas('formato-pic', 9, 'Formato del Programa de Atención Comunitaria para la sede de práctica'),
    },
  ],
}

const materialesPrite: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'materiales-prite',
  titulo: 'Díptico y criterios del CSBS DP',
  descripcion: 'El díptico que entregamos a cada familia y los criterios de puntuación del cuestionario.',
  materiales: [
    {
      id: 'diptico',
      nombre: 'Díptico',
      formato: 'Impreso, 2 caras',
      modalidad: 'Grupal',
      publico: 'las familias',
      descripcion: '«Desarrollo comunicativo en bebés de 6 meses a 2 años»: hitos por edad, señales de alerta y estrategias para favorecer la comunicación en casa.',
      paginas: [
        {
          src: `${MEDIA}/diptico/p-1.jpg`,
          etiqueta: 'Cara exterior',
          alt: 'Cara exterior del díptico «Desarrollo comunicativo en bebés de 6 meses a 2 años»: a la derecha la portada con el logo de la UPCH; a la izquierda «Señales de alerta en su comunicación».',
        },
        {
          src: `${MEDIA}/diptico/p-2.jpg`,
          etiqueta: 'Cara interior',
          alt: 'Cara interior del díptico: «¿Por qué es importante?», «¿Cómo se desarrolla?» con hitos de 6 a 9, 9 a 12, 12 a 18 y 18 a 24 meses, y «¿Cómo puedes favorecer su comunicación?».',
        },
      ],
    },
    {
      id: 'criterios',
      nombre: 'Criterios de puntuación del CSBS DP',
      formato: 'Documento, 4 páginas',
      modalidad: 'Instrumento',
      descripcion: 'Cómo se puntúa cada respuesta del Cuestionario del bebé y niño pequeño y los puntos de corte según la edad.',
      paginas: paginas('criterios', 4, 'Criterios de puntuación del Cuestionario del bebé y niño pequeño (CSBS DP)'),
    },
  ],
}

const cuestionarioSemana7: EvidenciaEnlace = {
  tipo: 'enlace',
  id: 'csbs-semana-7',
  titulo: 'Protocolo del CSBS DP en blanco',
  descripcion: 'El cuestionario que aplicamos ya forma parte del portafolio desde la semana 7.',
  enlaces: [
    {
      titulo: 'CSBS DP · Cuestionario del bebé y niño pequeño',
      texto: 'Es el mismo cuestionario que usamos como referencia en la revisión del protocolo de tamizaje de la semana 7.',
      href: '#semana-7-practica-evidencia',
      boton: 'Ver el cuestionario en la semana 7',
    },
  ],
}

export const semana11: Semana = {
  numero: 11,
  slug: 'semana-11',
  titulo: 'Análisis y evaluación de los programas de intervención',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 28 de octubre de 2026', fechaISO: '2026-10-28' },
    { tipo: 'Práctica', fecha: 'Sábado 31 de octubre de 2026', fechaISO: '2026-10-31' },
  ],

  teoria: {
    titulo: 'Demostrar que el programa funcionó',
    introduccion: 'Clase 11 · Análisis y evaluación de los programas de intervención',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencias',
        titulo: 'EVIDENCIA',
        descripcion: 'Formato PIC trabajado en la clase.',
        evidencias: [formatoPic],
        procedencia: 'Evidencia de teoría',
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'analizar-evaluar',
            titulo: 'Analizar el diseño no es lo mismo que evaluar el programa',
            sintesis: 'Analizar pregunta «¿está bien diseñado?»; evaluar, «¿funcionó?».',
            desarrollo:
              'Analizar es revisar el programa por dentro, antes y durante su ejecución, para ver si sus partes son coherentes, pertinentes y viables. Se pregunta "¿está bien diseñado?". Evaluar es emitir un juicio sistemático sobre su valor con evidencias, indicadores e instrumentos, y se pregunta "¿funcionó?". Para analizar el PIC se usan seis criterios: pertinencia, coherencia, viabilidad, participación, sostenibilidad y equidad. Una herramienta útil es la matriz de marco lógico, que une fin, propósito, componentes y actividades con sus indicadores, medios de verificación y supuestos.',
            cita: '(Ortegón et al., 2005)',
          },
          {
            id: 'tipos-evaluacion',
            titulo: 'Tipos de evaluación y monitoreo',
            sintesis: 'Ex ante, de proceso, de resultados o de impacto; interna, externa, mixta o participativa.',
            desarrollo:
              'Según el momento, la evaluación puede ser ex ante (antes de ejecutar), de proceso, de resultados o de impacto (meses después). Según quién evalúa, puede ser interna, externa, mixta o participativa, donde la comunidad también opina. El monitoreo es continuo y revisa si estamos haciendo lo planificado, mientras que la evaluación revisa si logramos lo que buscábamos.',
            cita: '(Cohen y Franco, 1992)',
          },
          {
            id: 'indicadores',
            titulo: 'Indicadores de proceso, resultado e impacto',
            sintesis: 'Medidas observables que se comparan con una línea base y una meta.',
            desarrollo:
              'Un indicador es una medida observable que muestra el grado en que se logra un objetivo, y se compara con una línea base y una meta. Los de proceso miden lo que hicimos (por ejemplo, el porcentaje de talleres ejecutados), los de resultado miden lo que logramos (el porcentaje de padres que aplican estrategias en casa) y los de impacto miden lo que cambió y se sostiene. Un buen indicador es específico, medible, alcanzable, relevante y temporal, y se verifica con instrumentos como listas de cotejo, registros de asistencia, pre-test y post-test o encuestas. En la matriz de evaluación, cada objetivo específico lleva al menos un indicador de proceso y uno de resultado, y el objetivo general lleva uno de impacto.',
            cita: '(UPCH, 2026a)',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'Cómo se analiza el diseño de un programa, cómo se evalúa y con qué indicadores.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 11.',
          raiz: {
            id: 'raiz',
            titulo: 'Analizar y evaluar un programa',
            resumen: '¿Está bien diseñado? ¿Funcionó?',
            detalle: ['Son dos acciones complementarias: analizar el diseño es revisar los planos de la casa; evaluar el programa es ver la casa habitada.'],
            fuente: PPT,
            hijos: [
              {
                id: 'analizar',
                titulo: 'Analizar el diseño',
                resumen: '¿Está bien diseñado?',
                relacion: 'empieza por',
                detalle: ['Examinar el programa por dentro, antes y durante su ejecución, para verificar que sus partes son coherentes, pertinentes y viables.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'criterios',
                    titulo: 'Seis criterios',
                    resumen: 'Seis lentes para mirar un programa',
                    relacion: 'usa',
                    fuente: PPT,
                    hijos: [
                      { id: 'pertinencia', titulo: 'Pertinencia', detalle: ['¿Responde a una necesidad real de comunicación identificada en la sede?'], fuente: PPT },
                      { id: 'coherencia', titulo: 'Coherencia', detalle: ['¿Problema, objetivos, actividades e indicadores se conectan entre sí?'], fuente: PPT },
                      { id: 'viabilidad', titulo: 'Viabilidad', detalle: ['¿Se puede ejecutar con el tiempo, el personal y los recursos que tenemos?'], fuente: PPT },
                      { id: 'participacion', titulo: 'Participación', detalle: ['¿La comunidad intervino en el diagnóstico y participa en la ejecución?'], fuente: PPT },
                      { id: 'sostenibilidad', titulo: 'Sostenibilidad', detalle: ['¿Qué quedará en la comunidad cuando el grupo termine su práctica?'], fuente: PPT },
                      { id: 'equidad', titulo: 'Equidad', detalle: ['¿Llega a quienes más lo necesitan, con un lenguaje y un horario accesibles?'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'cadena',
                    titulo: 'Cadena lógica',
                    resumen: 'Problema → objetivo → actividades → indicador → resultado',
                    relacion: 'revisa la',
                    detalle: ['Prueba del «por lo tanto»: se lee la cadena en voz alta de izquierda a derecha. Si en algún paso no se puede decir «por lo tanto…», ahí hay un eslabón suelto que corregir.'],
                    fuente: PPT,
                  },
                  {
                    id: 'marco-logico',
                    titulo: 'Matriz de marco lógico',
                    resumen: 'Fin, propósito, componentes y actividades',
                    relacion: 'se apoya en la',
                    detalle: ['Une cada nivel con su indicador, su medio de verificación y sus supuestos. Se lee de abajo hacia arriba: actividades → componentes → propósito → fin.'],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'evaluar',
                titulo: 'Evaluar el programa',
                resumen: '¿Funcionó? ¿Qué cambió?',
                relacion: 'continúa con',
                detalle: ['Emitir un juicio sistemático sobre el valor del programa, a partir de evidencias recogidas con indicadores e instrumentos. Sirve para mejorar, rendir cuentas, decidir y aprender.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'momentos',
                    titulo: 'Según el momento',
                    resumen: 'La evaluación acompaña todo el ciclo',
                    relacion: 'puede ser',
                    fuente: PPT,
                    hijos: [
                      { id: 'ex-ante', titulo: 'Ex ante', detalle: ['Antes de ejecutar: ¿el programa está bien diseñado y es viable?'], fuente: PPT },
                      { id: 'proceso', titulo: 'De proceso', detalle: ['Durante la ejecución: ¿se ejecuta como se planificó?'], fuente: PPT },
                      { id: 'resultados', titulo: 'De resultados', detalle: ['Al cierre: ¿se lograron los objetivos?'], fuente: PPT },
                      { id: 'impacto', titulo: 'De impacto', detalle: ['Meses después: ¿qué cambio duradero produjo?'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'monitoreo',
                    titulo: 'Monitoreo y evaluación',
                    resumen: 'Dos funciones que se complementan',
                    relacion: 'se distingue del',
                    detalle: [
                      'El monitoreo es continuo y pregunta si estamos haciendo lo planificado (por ejemplo, el registro de asistencia a cada taller); sirve para corregir sobre la marcha.',
                      'La evaluación se hace en momentos definidos y pregunta si logramos lo que buscábamos; sirve para decidir y rendir cuentas.',
                    ],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'indicadores-rama',
                titulo: 'Indicadores',
                resumen: 'Medidas observables con línea base y meta',
                relacion: 'se mide con',
                fuente: PPT,
                hijos: [
                  {
                    id: 'tipos-indicador',
                    titulo: 'Tres tipos de indicador',
                    resumen: 'Proceso, resultado e impacto',
                    relacion: 'son de',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'ind-proceso', titulo: 'De proceso', detalle: ['Miden lo que hicimos; por ejemplo, el número de talleres ejecutados sobre los programados.'], fuente: PPT },
                      { id: 'ind-resultado', titulo: 'De resultado', detalle: ['Miden lo que logramos; por ejemplo, el porcentaje de padres que aplican al menos 3 estrategias en casa.'], fuente: PPT },
                      { id: 'ind-impacto', titulo: 'De impacto', detalle: ['Miden lo que cambió y se sostiene en la comunidad.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'instrumentos',
                    titulo: 'Instrumentos',
                    resumen: 'Cómo se verifica cada indicador',
                    relacion: 'se verifica con',
                    lista: ['Listas de cotejo', 'Registros de asistencia', 'Pre-test y post-test', 'Encuestas'],
                    fuente: PPT,
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Demostrar si las actividades funcionaron',
            detalle: [
              'El terapeuta de lenguaje no solo ejecuta actividades, también demuestra si funcionaron. Define desde el diseño qué va a medir, con qué instrumento y en qué momento, y deja registros que permiten ajustar el programa y rendir cuentas a la comunidad y a la sede. Medir con indicadores simples, y con la participación de las familias y los docentes, hace más probable que el programa se sostenga cuando el grupo termine su práctica.',
            ],
            fuente: 'Ficha de teoría de la semana 11.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'PRITE: tamizaje del desarrollo comunicativo',
    proposito: 'Realizar un tamizaje del desarrollo comunicativo en bebés de 6 meses a 2 años y orientar a sus familias.',
    actividad:
      'Con mi grupo fuimos al PRITE y realizamos un tamizaje del desarrollo comunicativo en bebés de 6 meses a 2 años. Usamos el CSBS DP, el Cuestionario del bebé y niño pequeño, una lista de 24 preguntas sobre emociones y mirada, comunicación, gestos, sonidos, palabras, comprensión y uso de objetos. Es un cuestionario de reporte de los padres, así que no interactuamos con el niño: conversamos con el padre o la madre sobre lo que su hijo hace en casa y marcamos sus respuestas. Después sumamos el puntaje y lo comparamos con los puntos de corte según la edad del niño. Me tocó atender a una mamá de un niño de 1 año y 2 meses, cuyo puntaje salió dentro de lo esperado. Al final entregamos a cada familia un díptico sobre el desarrollo comunicativo de 6 meses a 2 años, con los hitos por edad, las señales de alerta y estrategias para favorecer la comunicación en casa. De los 20 niños que la sede había informado, solo asistieron 5 con sus padres.',
    etiquetaCategorias: 'Áreas del CSBS DP',
    categorias: ['Emociones y mirada', 'Comunicación', 'Gestos', 'Sonidos', 'Palabras', 'Comprensión', 'Uso de objetos'],
    modalidad: 'Grupal, con Ximena Abanto, Arantza Gamarra y Claudia de la Cruz.',
    producto: 'El díptico de desarrollo comunicativo y el protocolo del CSBS DP en blanco.',
    aprendizaje: [
      'Aprendí que en un tamizaje con cuestionario la conversación con la familia importa tanto como el puntaje. La mamá que atendí estaba preocupada por los berrinches, los gritos y los cambios de rutina de su hijo, usaba estrategias respetuosas para calmarlo y se sentía agotada. Entendí que mi rol era escucharla, reconocer su esfuerzo y explicarle que a esa edad el llanto y el grito son una forma de comunicarse mientras el lenguaje se está desarrollando. Como una duda sobre conducta o crianza va más allá de lo que mide un tamizaje de comunicación, la orienté a consultar con un psicólogo o un especialista en crianza.',
      'También aprendí que un puntaje esperado tranquiliza, pero no resuelve toda la preocupación de la familia: en un caso real indicaría que, si la inquietud continúa, es mejor consultar en el control CRED o con el pediatra. Además, la baja asistencia (5 de 20) me enseñó a confirmar la convocatoria con la sede y con las familias antes de la jornada.',
    ],
    evidencia: {
      titulo: 'Materiales del tamizaje en el PRITE',
      descripcion: 'Evidencia de la práctica: el díptico para las familias y el protocolo del CSBS DP.',
      boton: 'Ver el díptico y el protocolo',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'Un programa no depende solo de su diseño, sino también de que las familias puedan y quieran participar.',
    original:
      'Esta semana en teoría vimos cómo analizar y evaluar un programa con criterios como pertinencia, coherencia y viabilidad, y con indicadores de proceso, resultado e impacto, y en práctica apliqué el cuestionario CSBS DP a las familias del PRITE. Lo que más me sorprendió fue que solo asistieron 5 niños de los 20 que esperábamos, y me hizo pensar que un programa no depende solo de su diseño, sino también de que las familias puedan y quieran participar. Esto se relaciona con la clase porque un indicador de proceso, como el porcentaje de asistencia, habría mostrado a tiempo ese problema. También me hizo ver que la conversación con la mamá que atendí fue tan valiosa como el puntaje, porque ella necesitaba ser escuchada. En una próxima jornada confirmaría la asistencia con la sede, recordaría a las familias por varios medios y dejaría tiempo para sus dudas. Me falta practicar cómo orientar a una familia cuya preocupación va más allá de lo que mide el tamizaje, sin dar un diagnóstico.',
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
              'Esta semana en teoría vimos cómo analizar y evaluar un programa con criterios como pertinencia, coherencia y viabilidad, y con indicadores de proceso, resultado e impacto, y en práctica apliqué el cuestionario CSBS DP a las familias del PRITE.',
          },
          {
            pregunta: '¿Qué me llamó la atención o me sorprendió?',
            texto:
              'Lo que más me sorprendió fue que solo asistieron 5 niños de los 20 que esperábamos, y me hizo pensar que un programa no depende solo de su diseño, sino también de que las familias puedan y quieran participar.',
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
            texto: 'Esto se relaciona con la clase porque un indicador de proceso, como el porcentaje de asistencia, habría mostrado a tiempo ese problema.',
          },
          {
            pregunta: '¿Qué más descubrí?',
            texto: 'También me hizo ver que la conversación con la mamá que atendí fue tan valiosa como el puntaje, porque ella necesitaba ser escuchada.',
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
            texto: 'En una próxima jornada confirmaría la asistencia con la sede, recordaría a las familias por varios medios y dejaría tiempo para sus dudas.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta practicar cómo orientar a una familia cuya preocupación va más allá de lo que mide el tamizaje, sin dar un diagnóstico.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [materialesPrite, cuestionarioSemana7] },

  referencias: [
    {
      id: 'cohen-franco-1992',
      fragmentos: [{ texto: 'Cohen, E. y Franco, R. (1992). ' }, { texto: 'Evaluación de proyectos sociales', cursiva: true }, { texto: '. Siglo XXI Editores.' }],
    },
    {
      id: 'ortegon-2005',
      fragmentos: [
        { texto: 'Ortegón, E., Pacheco, J. F. y Prieto, A. (2005). ' },
        { texto: 'Metodología del marco lógico para la planificación, el seguimiento y la evaluación de proyectos y programas', cursiva: true },
        { texto: ' (Serie Manuales N.° 42). CEPAL.' },
      ],
    },
    {
      id: 'upch-2026-pautas-pic',
      fragmentos: [{ texto: 'Universidad Peruana Cayetano Heredia. (2026a). ' }, { texto: 'Pautas para elaborar el Proyecto de Intervención Comunitaria (PIC)', cursiva: true }, { texto: '. Curso T0351.' }],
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
