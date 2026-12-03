import type { EvidenciaGaleria, Semana } from '../../tipos'

/**
 * Semana 13 — contenido tomado de «Portafolio semana 13» (Word), la presentación «Ejecución de programas de
 * intervención comunitaria», el formato del díptico (Word) y los materiales de la charla en la IEI La Perla.
 */

const PPT = 'Presentación de clase «Ejecución de programas de intervención comunitaria», semana 13'
// Archivos servidos aparte (public/media/semana-13) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-13`

const formatoDiptico: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'formato-diptico',
  titulo: 'Formato del díptico sobre el punto y modo de articulación',
  descripcion: 'Esquema de las dos caras del díptico, con la ubicación de cada elemento.',
  materiales: [
    {
      id: 'formato',
      nombre: 'Formato del díptico',
      formato: 'Documento, 2 páginas',
      modalidad: 'Formato de la clase',
      descripcion: 'Distribuye en cuatro paneles el sonido /K/: la boca con la descripción del punto y modo, el sonido onomatopéyico de apoyo y el sonido aislado, la repetición de sílabas y palabras, y oraciones de tres o cuatro palabras.',
      paginas: [1, 2].map((n) => ({
        src: `${MEDIA}/formato-diptico/p-${n}.jpg`,
        etiqueta: n === 1 ? 'Cara exterior' : 'Cara interior',
        alt: `Formato del díptico sobre el punto y modo de articulación del sonido /K/, ${n === 1 ? 'cara exterior' : 'cara interior'}, con los espacios para logos, ilustraciones y textos de cada panel.`,
      })),
    },
  ],
}

const TITULOS_CHARLA = [
  'Estimulando el habla en niños de 3 a 5 años',
  'Cada conversación cuenta',
  'Hablar es más que pronunciar palabras',
  '¿Qué podemos observar y escuchar en nuestros niños de 3 años?',
  'Alrededor de esta edad, muchos niños… (3 años)',
  '¿Qué podemos observar y escuchar en nuestros niños de 4 años?',
  'Alrededor de esta edad, muchos niños… (4 años)',
  '¿Qué podemos observar y escuchar en nuestros niños de 5 años?',
  'Alrededor de esta edad, muchos niños… (5 años)',
  '5 hábitos que ayudan todos los días',
  'Juegos fáciles para estimular el lenguaje',
  'Aprovecha las rutinas de casa',
  'Acompañar sin presionar',
  '¿Cuándo buscar orientación profesional?',
  '¡Gracias!',
]

const materialesCharla: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'charla-estimulando-habla',
  titulo: 'Charla para padres: «Estimulando el habla»',
  descripcion: 'Materiales de la segunda charla que dimos en la IEI La Perla a padres de niños de 3 a 5 años.',
  materiales: [
    {
      id: 'charla',
      nombre: 'Charla en PPT',
      formato: `Presentación, ${TITULOS_CHARLA.length} diapositivas`,
      modalidad: 'Grupal',
      publico: 'los padres',
      descripcion: '«Estimulando el habla en niños de 3 a 5 años»: qué esperar a cada edad, cinco hábitos para cada día, juegos con materiales de casa, rutinas, qué hacer y qué evitar, y cuándo buscar orientación profesional.',
      paginas: TITULOS_CHARLA.map((t, i) => ({
        src: `${MEDIA}/charla/p-${String(i + 1).padStart(2, '0')}.jpg`,
        etiqueta: `Diapositiva ${i + 1}: ${t}`,
        alt: `Diapositiva ${i + 1} de la charla «Estimulando el habla»: ${t}.`,
      })),
    },
    {
      id: 'diptico',
      nombre: 'Díptico',
      formato: 'Impreso, 2 caras',
      modalidad: 'Grupal',
      publico: 'los padres',
      descripcion: 'Guía para familias «Estimulando el habla en niños de 3 a 5 años», que entregamos al terminar para que los padres tengan la información a la mano.',
      paginas: [
        { src: `${MEDIA}/diptico/p-1.jpg`, etiqueta: 'Cara exterior', alt: 'Cara exterior del díptico «Guía para familias: Estimulando el habla en niños de 3 a 5 años», con la sección «¿Cuándo buscar orientación?».' },
        { src: `${MEDIA}/diptico/p-2.jpg`, etiqueta: 'Cara interior', alt: 'Cara interior del díptico: qué es estimular el habla, hitos orientativos a los 3, 4 y 5 años, cinco hábitos que ayudan cada día y cómo acompañar sin presionar.' },
      ],
    },
  ],
}

export const semana13: Semana = {
  numero: 13,
  slug: 'semana-13',
  titulo: 'Ejecución de programas de intervención comunitaria',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 11 de noviembre de 2026', fechaISO: '2026-11-11' },
    { tipo: 'Práctica', fecha: 'Jueves 12 de noviembre de 2026', fechaISO: '2026-11-12' },
  ],

  teoria: {
    titulo: 'Ejecutar con orden y registrar lo realizado',
    introduccion: 'Clase 13 · Ejecución de programas de intervención comunitaria',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencias',
        titulo: 'EVIDENCIA',
        descripcion: 'Formato del díptico sobre el punto y modo de articulación.',
        evidencias: [formatoDiptico],
        procedencia: 'Evidencia de teoría',
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'ejecutar',
            titulo: 'Ejecutar un programa',
            sintesis: 'Preparación, implementación, monitoreo y cierre.',
            desarrollo:
              'Es poner en marcha de forma organizada las actividades planificadas, con responsables, recursos y tiempos definidos, y registrar lo que ocurre para monitorear y ajustar. Tiene cuatro fases: preparación (coordinar con la sede, materiales y convocatoria), implementación (desarrollar actividades y registrar), monitoreo (comparar lo hecho con lo planificado) y cierre (evaluar, informar y devolver resultados a la sede).',
            cita: 'Ficha de teoría, semana 13',
          },
          {
            id: 'tamizaje-programa',
            titulo: 'Del tamizaje al programa',
            sintesis: 'Cada sede tiene un programa distinto porque parte de sus propios hallazgos.',
            desarrollo:
              'Cada sede tiene un programa distinto porque parte de sus propios hallazgos: tamizaje, necesidades priorizadas, objetivos y actividades. El programa modelo "Jugando con los sonidos" mostró la cadena completa: diagnóstico de partida, objetivos con niños, familias y docentes, plan operativo, cronograma, sesiones e indicadores. Es un referente, no una plantilla. Un ejemplo útil fue el "mercado de la clase", donde una misma situación significativa integra los cuatro componentes del lenguaje: fonético-fonológico, léxico-semántico, morfosintáctico y pragmático.',
            cita: 'Ficha de teoría, semana 13',
          },
          {
            id: 'sostiene',
            titulo: 'Lo que sostiene la ejecución',
            sintesis: 'Roles, plan operativo, acuerdos, materiales, registro y familias informadas.',
            desarrollo:
              'Son los roles del grupo, el plan operativo, los acuerdos escritos con la sede, la lista de verificación de materiales, el registro y las evidencias, y las familias informadas. Los errores frecuentes son no confirmar fecha y espacio, llegar sin materiales, hacer actividades sin relación con los hallazgos, exceder el tiempo y no registrar lo realizado.',
            cita: 'Ficha de teoría, semana 13',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'Cómo se pone en marcha el programa de la sede y qué hace posible la ejecución.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 13.',
          raiz: {
            id: 'raiz',
            titulo: 'Ejecutar el programa',
            resumen: 'Poner en marcha lo planificado',
            detalle: ['Ejecutar es poner en marcha, de manera organizada, las actividades planificadas, con los responsables, recursos y tiempos definidos, registrando lo que ocurre para monitorear y ajustar. Lo que aprendemos al evaluar retroalimenta un nuevo diagnóstico.'],
            fuente: PPT,
            hijos: [
              {
                id: 'fases',
                titulo: 'Cuatro fases',
                resumen: 'De la preparación al cierre',
                relacion: 'avanza en',
                fuente: PPT,
                hijos: [
                  {
                    id: 'secuencia',
                    titulo: 'Secuencia de la ejecución',
                    resumen: 'El monitoreo acompaña toda la ejecución',
                    relacion: 'sigue una',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'preparacion', titulo: '1. Preparación', detalle: ['Coordinar con la sede fechas y espacios, preparar materiales y protocolos impresos, y convocar a las familias.'], fuente: PPT },
                      { id: 'implementacion', titulo: '2. Implementación', detalle: ['Desarrollar cada actividad según lo planificado, registrar asistencia y evidencias, y aplicar los instrumentos previstos.'], fuente: PPT },
                      { id: 'monitoreo', titulo: '3. Monitoreo', detalle: ['Comparar lo realizado con lo planificado, revisar indicadores de proceso y ajustar actividades si es necesario.'], fuente: PPT },
                      { id: 'cierre', titulo: '4. Cierre', detalle: ['Evaluar los resultados, elaborar el informe de hallazgos y hacer la devolución a la sede.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'del-tamizaje',
                titulo: 'Del tamizaje al programa',
                resumen: 'Cada sede, un programa distinto',
                relacion: 'parte',
                detalle: ['Tamizaje → hallazgos → necesidades priorizadas → objetivos → actividades del PIC con niños, familias y docentes.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'modelo',
                    titulo: 'Programa modelo «Jugando con los sonidos»',
                    resumen: 'Un referente, no una plantilla',
                    relacion: 'se ilustra con el',
                    detalle: [
                      'Muestra la cadena completa: diagnóstico de partida, objetivos con niños, familias y docentes, plan operativo, cronograma, sesiones e indicadores. Sus datos son ilustrativos: cada grupo usa los resultados reales de su sede.',
                    ],
                    fuente: PPT,
                  },
                  {
                    id: 'mercado',
                    titulo: '«El mercado de la clase»',
                    resumen: 'Una situación, cuatro componentes',
                    relacion: 'integra en',
                    lista: ['Fonético-fonológico', 'Léxico-semántico', 'Morfosintáctico', 'Pragmático'],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'sostiene-rama',
                titulo: 'Lo que sostiene la ejecución',
                resumen: 'Organización, acuerdos y registro',
                relacion: 'se apoya en',
                fuente: PPT,
                hijos: [
                  {
                    id: 'elementos',
                    titulo: 'Elementos clave',
                    resumen: 'Seis apoyos',
                    relacion: 'incluye',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'roles', titulo: 'Roles en el grupo', detalle: ['Quién coordina y quién registra.'], fuente: PPT },
                      { id: 'plan', titulo: 'Plan operativo', detalle: ['Tareas, fechas y responsables: qué, quién, cuándo y con qué.'], fuente: PPT },
                      { id: 'acuerdos', titulo: 'Acuerdos con la sede', detalle: ['Coordinación por escrito.'], fuente: PPT },
                      { id: 'materiales', titulo: 'Recursos y materiales', detalle: ['Lista de verificación.'], fuente: PPT },
                      { id: 'registro', titulo: 'Registro y evidencias', detalle: ['Asistencia, fotos y fichas.'], fuente: PPT },
                      { id: 'familias', titulo: 'Familias informadas', detalle: ['Invitación, díptico y devolución.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'errores',
                    titulo: 'Errores frecuentes',
                    resumen: 'Lo que hay que evitar',
                    relacion: 'evita',
                    lista: ['No confirmar fecha y espacio', 'Llegar sin materiales', 'Actividades sin relación con los hallazgos', 'Exceder el tiempo', 'No registrar lo realizado'],
                    fuente: 'Ficha de teoría de la semana 13.',
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Ejecutar con orden, a partir de los resultados del tamizaje',
            detalle: [
              'El terapeuta de lenguaje no solo planifica, también ejecuta con orden: coordina por escrito con la sede, lleva sus materiales listos, respeta los tiempos, y deja registros que demuestran lo realizado. Usa los resultados del tamizaje para decidir qué trabajar y trabaja con niños, familias y docentes a la vez.',
            ],
            fuente: 'Ficha de teoría de la semana 13.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'IEI La Perla: charla sobre estimulación del habla',
    proposito: 'Orientar a los padres de niños de 3 a 5 años sobre cómo estimular el habla en casa.',
    actividad:
      'Con mi grupo volvimos al IEI La Perla y dimos una segunda charla a los padres, esta vez sobre cómo estimular el habla en niños de 3 a 5 años. Explicamos qué es estimular el habla, que hablar es más que pronunciar (comprender, expresarse e interactuar) y qué conductas esperar a los 3, 4 y 5 años. Presentamos cinco hábitos para cada día: hablar de lo que hacen, ampliar lo que el niño dice, hacer pausas, ofrecer opciones y seguir su interés. También mostramos juegos sencillos con materiales de casa, como la bolsa sorpresa, "veo, veo" y el cuento compartido, y cómo aprovechar las rutinas de comer, vestirse y bañarse. Explicamos qué conviene hacer, como escuchar, validar los intentos y modelar la forma correcta, y qué evitar, como regañar por pronunciar mal, exigir que repita, compararlo con otros niños o usar pantallas en lugar de conversar. Cerramos con las señales que indican cuándo consultar con un profesional. Asistieron unos 5 padres. Escucharon la charla, pero casi no participaron, porque tenían que volver a sus labores. Al terminar les pedimos unos minutos y les entregamos un díptico con la información, para que la tengan a la mano.',
    etiquetaCategorias: 'Los cinco hábitos',
    categorias: ['Hablar de lo que hacen', 'Ampliar lo que el niño dice', 'Hacer pausas', 'Ofrecer opciones', 'Seguir su interés'],
    modalidad: 'Grupal, con Ximena Abanto y Arantza Gamarra.',
    producto: 'El PPT «Estimulando el habla» y el díptico.',
    aprendizaje: [
      'Aprendí que no todas las charlas tienen la misma respuesta de las familias, y que hay que adaptar el formato a su tiempo y a su rutina. Esta vez asistieron menos padres y no hubo mucha interacción, así que la charla tuvo que ser rápida, concreta y educativa, y el díptico se volvió la parte más importante, porque deja la información para después. Entendí que, aunque los padres no participen en el momento, igual pueden llevarse algo útil si el mensaje es claro y práctico.',
      'En un contexto comunitario real coordinaría con la sede el día y la hora, para que la charla coincida con un momento en que los padres ya estén en el colegio, y entregaría el díptico desde el inicio. Haría la charla más corta, con una o dos dinámicas, y dejaría un canal para dudas posteriores.',
    ],
    evidencia: {
      titulo: 'Materiales de la charla «Estimulando el habla»',
      descripcion: 'Evidencia de la práctica: las diapositivas de la charla y el díptico que entregamos.',
      boton: 'Ver la charla y el díptico',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'El díptico no es un complemento, sino la forma de asegurar que el mensaje llegue.',
    original:
      'Esta semana en teoría vimos cómo se ejecuta un programa, con sus fases de preparación, implementación, monitoreo y cierre, y en práctica volvimos al IEI La Perla para dar una charla sobre estimulación del habla. Me llamó la atención que asistieran pocos padres y que casi no participaran, porque la primera charla fue mucho más conversada. Esto se relaciona con la clase porque en el modelo de ejecución se insiste en coordinar fecha y espacio con la sede y en monitorear para ajustar sobre la marcha, y vi que, cuando algo no sale como se planificó, hay que adaptar la actividad en el momento. Que los padres se tuvieran que ir rápido me enseñó que el díptico no es un complemento, sino la forma de asegurar que el mensaje llegue. En una próxima actividad confirmaría con la sede y con las familias la hora, para que más padres puedan quedarse, y dejaría más claro desde el inicio cuánto durará. Me falta practicar cómo mantener el interés de un grupo pequeño cuando tiene poco tiempo.',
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
              'Esta semana en teoría vimos cómo se ejecuta un programa, con sus fases de preparación, implementación, monitoreo y cierre, y en práctica volvimos al IEI La Perla para dar una charla sobre estimulación del habla.',
          },
          {
            pregunta: '¿Qué me llamó la atención?',
            texto: 'Me llamó la atención que asistieran pocos padres y que casi no participaran, porque la primera charla fue mucho más conversada.',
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
              'Esto se relaciona con la clase porque en el modelo de ejecución se insiste en coordinar fecha y espacio con la sede y en monitorear para ajustar sobre la marcha, y vi que, cuando algo no sale como se planificó, hay que adaptar la actividad en el momento.',
          },
          {
            pregunta: '¿Qué aprendí de la experiencia?',
            texto: 'Que los padres se tuvieran que ir rápido me enseñó que el díptico no es un complemento, sino la forma de asegurar que el mensaje llegue.',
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
            pregunta: '¿Qué haría en una próxima actividad?',
            texto: 'En una próxima actividad confirmaría con la sede y con las familias la hora, para que más padres puedan quedarse, y dejaría más claro desde el inicio cuánto durará.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta practicar cómo mantener el interés de un grupo pequeño cuando tiene poco tiempo.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [materialesCharla] },

  referencias: [
    {
      id: 'upch-2026-pautas-pic',
      fragmentos: [{ texto: 'Universidad Peruana Cayetano Heredia. (2026a). ' }, { texto: 'Pautas para elaborar el Proyecto de Intervención Comunitaria (PIC)', cursiva: true }, { texto: '. Curso T0351.' }],
    },
    {
      id: 'upch-2026-formato',
      fragmentos: [{ texto: 'Universidad Peruana Cayetano Heredia. (2026b). ' }, { texto: 'Formato del programa de atención comunitaria', cursiva: true }, { texto: '. Curso T0351.' }],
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
