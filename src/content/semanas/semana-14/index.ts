import type { EvidenciaEnlace, EvidenciaGaleria, EvidenciaImagen, Semana } from '../../tipos'

/**
 * Semana 14 — contenido tomado de «Portafolio semana 14» (Word), la presentación «De lo observado a la prevención»,
 * la captura del Padlet de la clase y las fotos y videos del tamizaje auditivo en Operación Sonrisa Perú.
 * Por privacidad, en las fotos se difuminan los rostros de los niños, de los pacientes y de sus familias, y los
 * formularios con datos; los originales se conservan en el repositorio.
 */

const PPT = 'Presentación de clase «De lo observado a la prevención», semana 14'
// Archivos servidos aparte (public/media/semana-14) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-14`

const padlet: EvidenciaImagen = {
  tipo: 'imagen',
  id: 'padlet-prevencion',
  titulo: 'Padlet «Actividades de prevención por sede»',
  descripcion: 'Tres actividades preventivas por sede, cada una con nombre, lo observado que la justifica, población, quién la ejecuta, pasos, materiales e indicador.',
  autoria: 'Captura de la clase teórica',
  src: `${MEDIA}/padlet-prevencion.jpg`,
  alt: 'Tablero de Padlet «Actividades de prevención por sede» con cuatro columnas: CEBE, IEI, OSP y PRITE, cada una con las propuestas de actividades preventivas de su grupo.',
}

const foto = (id: string, nombre: string, descripcion: string, alt: string, archivos = [id]) => ({
  id,
  nombre,
  formato: archivos.length > 1 ? `${archivos.length} fotografías` : 'Fotografía',
  modalidad: 'Grupal',
  descripcion,
  paginas: archivos.map((a, i) => ({ src: `${MEDIA}/fotos/${a}.jpg`, etiqueta: archivos.length > 1 ? `Foto ${i + 1}` : 'Foto', alt })),
})

const fotos: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'fotos-tamizaje-auditivo',
  titulo: 'Fotos del tamizaje auditivo en OSP',
  descripcion: 'Por privacidad, los rostros de los niños, de los pacientes y de sus familias, y los formularios, aparecen difuminados.',
  materiales: [
    foto('grupo', 'Equipo', 'Las alumnas que realizamos el tamizaje, frente a la sede de Operación Sonrisa Perú.', 'Grupo de alumnas con uniforme celeste frente a la fachada de Operación Sonrisa Perú.'),
    foto('historia-clinica', 'Historia clínica', 'Recogimos antecedentes y datos de la familia.', 'Alumnas llenando la historia clínica con las familias en la sala; los rostros de las familias y los niños están difuminados.'),
    foto('otoscopia', 'Otoscopía', 'Observamos el conducto auditivo y el tímpano.', 'Estación de otoscopía: una alumna revisa el oído de una paciente y, en otra foto, la imagen del oído se ve en el monitor; el rostro de la paciente está difuminado.', ['otoscopia-1', 'otoscopia-2']),
    foto('emisiones', 'Emisiones otoacústicas', 'Comprobamos la respuesta de las células ciliadas externas.', 'Estación de emisiones otoacústicas con el equipo de evaluación sobre la mesa; el rostro del bebé está difuminado.'),
    foto('seguimiento', 'Seguimiento por las estaciones', 'Acompañamos a los niños con su hoja de registro, anotando los resultados de cada prueba.', 'Alumnas en una estación con las hojas de registro sobre la mesa; los formularios están difuminados.'),
  ],
}

const videos: EvidenciaEnlace = {
  tipo: 'enlace',
  id: 'videos-tamizaje-auditivo',
  titulo: 'Videos del tamizaje auditivo',
  descripcion: 'Los videos están guardados en Google Drive y se abren en una pestaña nueva.',
  enlaces: [
    {
      titulo: 'Video 1 del tamizaje auditivo',
      texto: 'Registro en video de la jornada de tamizaje auditivo en OSP.',
      href: 'https://drive.google.com/file/d/1dTeC1teJbE64h_xh24U4SEMWHEhuhTIo/view',
      boton: 'Ver video en Google Drive',
      externo: true,
    },
    {
      titulo: 'Video 2 del tamizaje auditivo',
      texto: 'Registro en video de la jornada de tamizaje auditivo en OSP.',
      href: 'https://drive.google.com/file/d/131hTQvLbPBCI7PUiynBLWf4Cgi4ztPjA/view',
      boton: 'Ver video en Google Drive',
      externo: true,
    },
  ],
}

export const semana14: Semana = {
  numero: 14,
  slug: 'semana-14',
  titulo: 'De lo observado a la prevención',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 18 de noviembre de 2026', fechaISO: '2026-11-18' },
    { tipo: 'Práctica', fecha: 'Sábado 21 de noviembre de 2026', fechaISO: '2026-11-21' },
  ],

  teoria: {
    titulo: 'Convertir lo observado en acciones preventivas',
    introduccion: 'Clase 14 · De lo observado a la prevención: reflexión de los talleres y prevención en el área de lenguaje',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencias',
        titulo: 'EVIDENCIA',
        descripcion: 'Padlet por sede con las propuestas de prevención.',
        evidencias: [padlet],
        procedencia: 'Evidencia de teoría',
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'gibbs',
            titulo: 'Ciclo reflexivo de Gibbs',
            sintesis: 'Reflexionar no es resumir: exige analizar por qué ocurrió así y decidir qué cambiar.',
            desarrollo:
              'Sirve para reflexionar sobre una experiencia en seis pasos: describir qué pasó, sentimientos, evaluación, análisis, conclusión y plan de acción. Reflexionar no es resumir, porque exige analizar por qué ocurrió así y decidir qué cambiar. El plan de acción es el puente hacia la prevención.',
            cita: '(Gibbs, 1988)',
          },
          {
            id: 'niveles',
            titulo: 'Niveles de prevención aplicados al lenguaje',
            sintesis: 'Primaria, secundaria y terciaria, según el momento de la dificultad.',
            desarrollo:
              'La prevención primaria actúa antes de que aparezca la dificultad (talleres de estimulación, lectura compartida, orientación sobre pantallas). La secundaria detecta a tiempo y deriva (tamizajes, señales de alerta, articulación con el CRED). La terciaria reduce el impacto de una dificultad existente (terapia, comunicación aumentativa, inclusión educativa y RBC).',
            cita: '(Leavell y Clark, 1965)',
          },
          {
            id: 'factores',
            titulo: 'Factores de riesgo y protectores, y criterios de una buena actividad preventiva',
            sintesis: 'Reducir los factores de riesgo y fortalecer los protectores.',
            desarrollo:
              'La prevención busca reducir los factores de riesgo (prematuridad, otitis recurrente, poca conversación en casa, exceso de pantallas) y fortalecer los protectores (interacción responsiva, lectura compartida, tamizaje auditivo neonatal, familias informadas). Una buena actividad es pertinente, focalizada, con agentes, práctica y lúdica, sostenible y evaluable. Se evitan el soplo y las praxias no verbales, las charlas solo expositivas y las actividades sin indicador.',
            cita: 'Ficha de teoría, semana 14',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'De la reflexión sobre los talleres a las propuestas de prevención en el área de lenguaje.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 14.',
          raiz: {
            id: 'raiz',
            titulo: 'De lo observado a la prevención',
            resumen: 'Observo → identifico → propongo',
            detalle: ['Cada propuesta de prevención debe nacer de algo que el grupo vio o escuchó en su sede: un hecho concreto, el factor de riesgo que revela y una actividad preventiva dirigida a esa necesidad.'],
            fuente: PPT,
            hijos: [
              {
                id: 'reflexionar',
                titulo: 'Reflexionar',
                resumen: 'Ciclo reflexivo de Gibbs',
                relacion: 'empieza por',
                detalle: ['Describir solo cuenta lo que hicimos; reflexionar exige analizar el porqué y decidir qué cambiar.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'pasos-gibbs',
                    titulo: 'Seis pasos',
                    resumen: 'Del relato al plan de acción',
                    relacion: 'sigue',
                    fuente: PPT,
                    hijos: [
                      { id: 'descripcion', titulo: 'Descripción', detalle: ['¿Qué pasó en el taller?'], fuente: PPT },
                      { id: 'sentimientos', titulo: 'Sentimientos', detalle: ['¿Qué sentí y pensé?'], fuente: PPT },
                      { id: 'evaluacion', titulo: 'Evaluación', detalle: ['¿Qué funcionó y qué no?'], fuente: PPT },
                      { id: 'analisis', titulo: 'Análisis', detalle: ['¿Por qué ocurrió así?'], fuente: PPT },
                      { id: 'conclusion', titulo: 'Conclusión', detalle: ['¿Qué aprendí?'], fuente: PPT },
                      { id: 'plan', titulo: 'Plan de acción', detalle: ['¿Qué haría la próxima vez? Es el puente hacia la prevención.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'niveles-rama',
                titulo: 'Niveles de prevención',
                resumen: 'Aplicados al lenguaje',
                relacion: 'se organiza en',
                detalle: ['Basado en Leavell y Clark; conecta con la APS (semana 1) y la RBC (semana 2).'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'primaria',
                    titulo: 'Primaria',
                    resumen: 'Antes de que aparezca la dificultad',
                    relacion: 'incluye la',
                    lista: ['Talleres de estimulación para padres', 'Lectura compartida y juego', 'Orientación sobre uso de pantallas', 'Capacitación a docentes'],
                    fuente: PPT,
                  },
                  {
                    id: 'secundaria',
                    titulo: 'Secundaria',
                    resumen: 'Detectar a tiempo y derivar',
                    relacion: 'incluye la',
                    lista: ['Tamizajes de habla, lenguaje y audición', 'Señales de alerta para padres y docentes', 'Derivación y seguimiento', 'Articulación con el control CRED'],
                    fuente: PPT,
                  },
                  {
                    id: 'terciaria',
                    titulo: 'Terciaria',
                    resumen: 'Reducir el impacto y favorecer la participación',
                    relacion: 'incluye la',
                    lista: ['Terapia y orientación familiar continua', 'Comunicación aumentativa y apoyos visuales', 'Inclusión educativa', 'Estrategias de RBC'],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'factores-rama',
                titulo: 'Factores y criterios',
                resumen: 'Qué reducir, qué fortalecer y cómo proponer',
                relacion: 'considera',
                fuente: PPT,
                hijos: [
                  {
                    id: 'riesgo',
                    titulo: 'Factores de riesgo',
                    resumen: 'Lo que la prevención busca reducir',
                    relacion: 'reduce los',
                    lista: ['Prematuridad o bajo peso al nacer', 'Pérdida auditiva u otitis media recurrente', 'Fisura labio-palatina u otras condiciones', 'Antecedentes familiares de dificultades del lenguaje', 'Poca interacción y conversación en casa', 'Exposición excesiva a pantallas'],
                    fuente: PPT,
                  },
                  {
                    id: 'protectores',
                    titulo: 'Factores protectores',
                    resumen: 'Lo que la prevención busca fortalecer',
                    relacion: 'fortalece los',
                    lista: ['Interacción responsiva: turnos, mirada, respuesta', 'Lectura compartida diaria', 'Juego y canciones en las rutinas', 'Tamizaje auditivo neonatal y control CRED', 'Familias informadas sobre señales de alerta', 'Escuela y comunidad que estimulan la comunicación'],
                    fuente: PPT,
                  },
                  {
                    id: 'criterios',
                    titulo: 'Una buena actividad preventiva',
                    resumen: 'Pertinente, focalizada y evaluable',
                    relacion: 'propone',
                    detalle: [
                      'Es pertinente, focalizada, con agentes, práctica y lúdica, sostenible y evaluable. Se evitan el soplo y las praxias no verbales, las charlas solo expositivas y las actividades sin indicador.',
                    ],
                    fuente: 'Ficha de teoría de la semana 14.',
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Convertir lo observado en acciones preventivas',
            detalle: [
              'El terapeuta de lenguaje convierte lo que observa en la comunidad en acciones preventivas. Observa un hecho, identifica el factor de riesgo que revela y propone una actividad dirigida a esa necesidad, con una persona de la comunidad que pueda continuarla.',
            ],
            fuente: 'Ficha de teoría de la semana 14.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'OSP: tamizaje auditivo',
    proposito: 'Realizar, con toda la clase, un tamizaje auditivo a unos 30 niños en Operación Sonrisa Perú.',
    actividad:
      'Con toda mi clase (15 alumnas) realizamos un tamizaje auditivo en Operación Sonrisa Perú a unos 30 niños, desde menores de 1 año hasta 10 años. Cada niño pasaba por cuatro estaciones. Nos distribuimos por estaciones y acompañamos a los niños con su hoja de registro, anotando los resultados de cada prueba. Como eran evaluaciones objetivas con equipos, adaptamos nuestra forma de acercarnos a cada edad para que los niños estuvieran tranquilos. La audióloga Jacky Malqui nos apoyó en todas las estaciones.',
    etiquetaCategorias: 'Las cuatro estaciones',
    categorias: [
      'Historia clínica: recogimos antecedentes y datos de la familia.',
      'Otoscopía: observamos el conducto auditivo y el tímpano.',
      'Timpanometría: medimos el funcionamiento del oído medio.',
      'Emisiones otoacústicas: comprobamos la respuesta de las células ciliadas externas.',
    ],
    modalidad: 'Grupal, con toda la clase.',
    producto: 'Fotos o videos de las estaciones o del grupo.',
    aprendizaje: [
      'Afiancé la práctica con los instrumentos y entendí mejor para qué sirve cada uno. Otoscopía: permite ver el conducto y la membrana timpánica, y descartar cerumen, secreción o signos de inflamación antes de las otras pruebas. Timpanometría: mide cómo se mueve el tímpano al variar la presión, lo que indica si el oído medio funciona bien o si podría haber líquido o alguna alteración. En bebés se usa la timpanometría pediátrica de alta frecuencia. Emisiones otoacústicas: registran la respuesta de las células de la cóclea a un sonido. Es una prueba rápida y no dolorosa, pero necesita que el niño esté tranquilo y en silencio.',
      'Con la audióloga aprendí también cómo explicar los resultados a las familias: contar con palabras sencillas qué se hizo en cada estación; aclarar que las pruebas no duelen; explicar que un resultado que "no pasa" no significa que el niño no oiga, sino que hay que volver a evaluar o consultar con un otorrinolaringólogo; y dar recomendaciones claras y verificar que los padres entendieron. En un contexto comunitario real usaría este mismo recorrido, y a las familias les entregaría el resultado y la indicación de qué hacer a continuación, para que se vayan con la información clara.',
    ],
    evidencia: {
      titulo: 'Fotos y videos del tamizaje auditivo',
      descripcion: 'Evidencia de la práctica: las estaciones y el equipo en Operación Sonrisa Perú.',
      boton: 'Ver las fotos y los videos',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'Un tamizaje auditivo detecta a tiempo y permite derivar para que la dificultad no pase desapercibida.',
    original:
      'Esta semana en teoría reflexionamos sobre los talleres de las sedes con el ciclo de Gibbs y vimos los niveles de prevención en lenguaje, y en práctica hicimos el tamizaje auditivo con unos 30 niños en OSP, pasando por la historia clínica, la otoscopía, la timpanometría y las emisiones otoacústicas. Lo que más me sirvió fue usar los equipos con la guía de la audióloga y entender qué mide cada prueba, además de aprender cómo explicar los resultados a las familias con palabras sencillas y cuándo derivar a un otorrinolaringólogo. Esto se relaciona con la clase porque un tamizaje auditivo es prevención secundaria, ya que detecta a tiempo y permite derivar para que la dificultad no pase desapercibida, y el ciclo de Gibbs me ayuda a mirar la experiencia ordenadamente, desde lo que hice hasta lo que haría la próxima vez. En una próxima jornada seguiría practicando con los equipos y con la explicación a los padres, para hacerlo con más seguridad. Me falta ganar más fluidez en la interpretación de los resultados.',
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
              'Esta semana en teoría reflexionamos sobre los talleres de las sedes con el ciclo de Gibbs y vimos los niveles de prevención en lenguaje, y en práctica hicimos el tamizaje auditivo con unos 30 niños en OSP, pasando por la historia clínica, la otoscopía, la timpanometría y las emisiones otoacústicas.',
          },
          {
            pregunta: '¿Qué me sirvió más?',
            texto:
              'Lo que más me sirvió fue usar los equipos con la guía de la audióloga y entender qué mide cada prueba, además de aprender cómo explicar los resultados a las familias con palabras sencillas y cuándo derivar a un otorrinolaringólogo.',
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
              'Esto se relaciona con la clase porque un tamizaje auditivo es prevención secundaria, ya que detecta a tiempo y permite derivar para que la dificultad no pase desapercibida, y el ciclo de Gibbs me ayuda a mirar la experiencia ordenadamente, desde lo que hice hasta lo que haría la próxima vez.',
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
            texto: 'En una próxima jornada seguiría practicando con los equipos y con la explicación a los padres, para hacerlo con más seguridad.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta ganar más fluidez en la interpretación de los resultados.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [fotos, videos] },

  referencias: [
    {
      id: 'gibbs-1988',
      fragmentos: [{ texto: 'Gibbs, G. (1988). ' }, { texto: 'Learning by doing: A guide to teaching and learning methods', cursiva: true }, { texto: '. Further Education Unit.' }],
    },
    {
      id: 'leavell-1965',
      fragmentos: [{ texto: 'Leavell, H. R. y Clark, E. G. (1965). ' }, { texto: 'Preventive medicine for the doctor in his community', cursiva: true }, { texto: ' (3.ª ed.). McGraw-Hill.' }],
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
