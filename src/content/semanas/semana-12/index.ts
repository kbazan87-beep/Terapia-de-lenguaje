import type { EvidenciaGaleria, EvidenciaImagen, Semana } from '../../tipos'

/**
 * Semana 12 — contenido tomado de «Portafolio semana 12» (Word), la presentación «Construcción del programa de
 * atención comunitaria» y las evidencias de la práctica en Operación Sonrisa Perú (OSP).
 */

const PPT = 'Presentación de clase «Construcción del programa de atención comunitaria», semana 12'
// Archivos servidos aparte (public/media/semana-12) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-12`
const paginas = (carpeta: string, n: number, nombre: string, etiqueta = 'Página') =>
  Array.from({ length: n }, (_, i) => ({
    src: `${MEDIA}/${carpeta}/p-${String(i + 1).padStart(n > 9 ? 2 : 1, '0')}.jpg`,
    etiqueta: `${etiqueta} ${i + 1}`,
    alt: `${nombre}, ${etiqueta.toLowerCase()} ${i + 1} de ${n}.`,
  }))

const calendario: EvidenciaImagen = {
  tipo: 'imagen',
  id: 'calendario-talleres',
  titulo: 'Calendario de los próximos talleres',
  descripcion: 'Trabajo grupal en salas de Zoom de 40 minutos y explicación de los próximos talleres por grupos.',
  autoria: 'Captura de la clase teórica',
  src: `${MEDIA}/calendario-talleres.jpg`,
  alt: 'Cuadro con las fechas de las actividades: 12 y 14 de noviembre, talleres por sede (IEI: «Estimulando el habla»; CEBE: «¿Cómo elaborar un calendario de rutinas en casa con apoyos visuales?»; OSP: «Estimulando el habla, niños de 5 a 8 años»; PRITE: «Estimulando el lenguaje de mi hijo»); 21 de noviembre, tamizajes de audición; 28 de noviembre, jornada quirúrgica; 5 de diciembre, Divertilenguaje.',
}

const materialesOsp: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'materiales-osp',
  titulo: 'Díptico y protocolos del tamizaje en OSP',
  descripcion: 'El díptico que entregamos a los padres y los instrumentos que usamos con los niños.',
  materiales: [
    {
      id: 'diptico',
      nombre: 'Díptico',
      formato: 'Impreso, 2 caras',
      modalidad: 'Grupal',
      publico: 'las familias',
      descripcion: '«Pequeños sonidos, grandes historias»: guía para familias sobre el desarrollo fonético-fonológico, con los sonidos que se espera que el niño tenga según su edad y cómo apoyarlo en casa.',
      paginas: [
        { src: `${MEDIA}/diptico/p-1.jpg`, etiqueta: 'Cara exterior', alt: 'Cara exterior del díptico «Pequeños sonidos, grandes historias: guía para familias sobre el desarrollo del habla», con las etapas del desarrollo fonético-fonológico de 2 a 6 años.' },
        { src: `${MEDIA}/diptico/p-2.jpg`, etiqueta: 'Cara interior', alt: 'Cara interior del díptico: «¿Cómo podemos apoyar en casa?» y los sonidos esperados de 2 a 3, 3 a 4, 4 a 5 y 5 a 6 años, con ejemplos de palabras.' },
      ],
    },
    {
      id: 'tamizaje',
      nombre: 'Tamizaje fonético-fonológico',
      formato: 'Protocolo en blanco, 4 páginas',
      modalidad: 'Instrumento',
      descripcion: 'El niño mira una imagen y la nombra, y se registra si produce bien los sonidos.',
      paginas: paginas('tamizaje', 4, 'Protocolo en blanco del tamizaje fonético-fonológico'),
    },
    {
      id: 'protocolo',
      nombre: 'Protocolo de habla de OSP',
      formato: 'Protocolo en blanco, 2 páginas',
      modalidad: 'Instrumento',
      descripcion: 'El niño repite palabras y luego frases, y se escribe la transcripción de lo que dice.',
      paginas: paginas('protocolo', 2, 'Protocolo de habla de Operación Sonrisa Perú en blanco'),
    },
    {
      id: 'laminas',
      nombre: 'Láminas del tamizaje',
      formato: 'Imágenes por edad, 40 láminas',
      modalidad: 'Material de apoyo',
      descripcion: 'Las imágenes que los niños nombraban durante el tamizaje, ordenadas por rango de edad.',
      paginas: paginas('laminas', 40, 'Lámina de imágenes del tamizaje fonético-fonológico', 'Lámina'),
    },
  ],
}

export const semana12: Semana = {
  numero: 12,
  slug: 'semana-12',
  titulo: 'Construcción del programa de atención comunitaria',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 4 de noviembre de 2026', fechaISO: '2026-11-04' },
    { tipo: 'Práctica', fecha: 'Sábado 7 de noviembre de 2026', fechaISO: '2026-11-07' },
  ],

  teoria: {
    titulo: 'Decidir con datos, no con suposiciones',
    introduccion: 'Clase 12 · Construcción del programa de atención comunitaria',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencias',
        titulo: 'EVIDENCIA',
        descripcion: 'Trabajo grupal en salas de Zoom y explicación de los próximos talleres.',
        evidencias: [calendario],
        procedencia: 'Evidencia de teoría',
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'plan-programa-proyecto',
            titulo: 'Plan, programa y proyecto',
            sintesis: 'El PIC de cada grupo es un proyecto: la parte operativa del programa de su sede.',
            desarrollo:
              'El plan es el marco de prioridades a largo plazo, el programa es un conjunto organizado de proyectos con un mismo fin y el proyecto es una intervención concreta con inicio y fin. El PIC de cada grupo es un proyecto: la parte operativa del programa de atención comunitaria de su sede.',
            cita: '(UPCH, 2026a)',
          },
          {
            id: 'diez-secciones',
            titulo: 'Formato de diez secciones',
            sintesis: 'Cuatro momentos: conocer, decidir, planificar, y medir y difundir.',
            desarrollo:
              'Ordena el programa en cuatro momentos: conocer (datos generales y diagnóstico), decidir (fundamentación y objetivos), planificar (población y agentes, componentes y actividades, cronograma) y medir y difundir (difusión, recursos y evaluación). La sede se elige a partir de los resultados del tamizaje y de lo que preguntan las familias, y el problema se redacta como situación negativa, no como "falta de talleres".',
            cita: '(UPCH, 2026b)',
          },
          {
            id: 'evidencia-sostenibilidad',
            titulo: 'Actividades con evidencia y sostenibilidad',
            sintesis: 'Actividades con respaldo y algo que quede en la comunidad.',
            desarrollo:
              'Se proponen juegos con la palabra, lectura compartida, modelado y expansión del lenguaje en rutinas, y juego simbólico con la familia. Se evitan los ejercicios de soplo y las praxias no verbales, porque no tienen respaldo para mejorar el habla. El programa debe explicar qué queda en la comunidad al terminar: agentes capacitados, materiales y compromisos de la sede.',
            cita: '(UPCH, 2026b)',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'Cómo se construye el programa de atención comunitaria de la sede, del diagnóstico a la evaluación.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 12.',
          raiz: {
            id: 'raiz',
            titulo: 'Programa de atención comunitaria de la sede',
            resumen: 'Completo, coherente y evaluable',
            detalle: ['Cada grupo construye el programa para la sede elegida, con el formato del curso, integrando APS, RBC, agentes comunitarios y evaluación.'],
            fuente: PPT,
            hijos: [
              {
                id: 'niveles',
                titulo: 'Plan, programa y proyecto',
                resumen: 'El plan es el mapa, el programa la ruta y el proyecto el viaje',
                relacion: 'se ubica entre',
                fuente: PPT,
                hijos: [
                  {
                    id: 'tres-niveles',
                    titulo: 'Tres niveles',
                    resumen: 'Del largo plazo a la intervención concreta',
                    relacion: 'distingue',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'plan', titulo: 'Plan', detalle: ['Marco de prioridades a largo plazo; por ejemplo, la Política Nacional de Salud.'], fuente: PPT },
                      { id: 'programa', titulo: 'Programa', detalle: ['Conjunto organizado de proyectos con un mismo fin; por ejemplo, el PP 1001 Desarrollo Infantil Temprano.'], fuente: PPT },
                      { id: 'proyecto', titulo: 'Proyecto', detalle: ['Intervención concreta con inicio y fin, como el PIC de cada grupo en su sede.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'sede',
                titulo: 'Elegir la sede y el problema',
                resumen: 'A partir del tamizaje y de la comunidad',
                relacion: 'parte de',
                detalle: ['Se revisan los resultados del tamizaje, se escucha a la comunidad y se valora la viabilidad. El problema se escribe en una oración, como situación negativa.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'sedes',
                    titulo: 'Las cuatro sedes',
                    resumen: 'Cada una con su población y su tamizaje',
                    relacion: 'elige entre',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'osp', titulo: 'Operación Sonrisa Perú', detalle: ['Niños con fisura labiopalatina y sus familias. Tamizaje fonético-fonológico.'], fuente: PPT },
                      { id: 'cebe', titulo: 'CEBE', detalle: ['Estudiantes con discapacidad severa o multidiscapacidad.'], fuente: PPT },
                      { id: 'iei', titulo: 'IEI Paz y Amor', detalle: ['Niños de 3 a 5 años, docentes y familias. Tamizaje fonético-fonológico.'], fuente: PPT },
                      { id: 'prite', titulo: 'PRITE', detalle: ['Niños de 0 a 3 años con discapacidad o en riesgo, y sus familias. Tamizaje del desarrollo comunicativo.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'formato',
                titulo: 'Formato de diez secciones',
                resumen: 'Cuatro momentos, una lógica',
                relacion: 'se construye con el',
                fuente: PPT,
                hijos: [
                  {
                    id: 'momentos',
                    titulo: 'Cuatro momentos',
                    resumen: 'Conocer, decidir, planificar, medir y difundir',
                    relacion: 'se ordena en',
                    fuente: PPT,
                    fichasEnColumna: true,
                    hijos: [
                      { id: 'conocer', titulo: 'Conocer', detalle: ['Datos generales y diagnóstico situacional, con los resultados del tamizaje y el problema priorizado.'], fuente: PPT },
                      { id: 'decidir', titulo: 'Decidir', detalle: ['Fundamentación (APS, RBC, marco normativo y evidencia) y objetivos medibles.'], fuente: PPT },
                      { id: 'planificar', titulo: 'Planificar', detalle: ['Población y actores, componentes y actividades, y cronograma.'], fuente: PPT },
                      { id: 'medir', titulo: 'Medir y difundir', detalle: ['Difusión, recursos y evaluación.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'actividades',
                titulo: 'Actividades con evidencia',
                resumen: 'Que tengan respaldo y se sostengan',
                relacion: 'propone',
                fuente: PPT,
                hijos: [
                  {
                    id: 'si',
                    titulo: 'Se proponen',
                    resumen: 'Juego y conversación en las rutinas',
                    relacion: 'incluye',
                    lista: ['Juegos con la palabra', 'Lectura compartida', 'Modelado y expansión del lenguaje en rutinas', 'Juego simbólico con la familia'],
                    fuente: PPT,
                  },
                  {
                    id: 'no',
                    titulo: 'Se evitan',
                    resumen: 'Ejercicios sin respaldo',
                    relacion: 'descarta',
                    detalle: ['Los ejercicios de soplo y las praxias no verbales, porque no tienen respaldo para mejorar el habla.'],
                    fuente: PPT,
                  },
                  {
                    id: 'queda',
                    titulo: 'Qué queda en la comunidad',
                    resumen: 'Sostenibilidad',
                    relacion: 'asegura',
                    lista: ['Agentes capacitados', 'Materiales', 'Compromisos de la sede'],
                    fuente: PPT,
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Decidir con base en datos y diseñar un programa evaluable',
            detalle: [
              'El terapeuta de lenguaje decide qué sede y qué problema atender con base en datos, no en suposiciones, y diseña un programa completo, coherente y evaluable. También elige actividades que tengan respaldo y piensa desde el inicio en qué quedará en la comunidad cuando se vaya.',
            ],
            fuente: 'Ficha de teoría de la semana 12.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'OSP: tamizaje fonético-fonológico',
    proposito: 'Realizar un tamizaje fonético-fonológico directo con niños de 4 a 10 años y orientar a sus familias sobre los sonidos esperados según la edad.',
    actividad:
      'Con mi grupo fui a Operación Sonrisa Perú (OSP) a realizar un tamizaje fonético-fonológico, esta vez de forma directa con los niños, de 4 a 10 años. Usamos dos instrumentos. Con el primero, el tamizaje fonético-fonológico, el niño miraba una imagen y la nombraba, y observábamos si producía bien los sonidos. Con el segundo, el protocolo de habla de OSP, el niño repetía palabras y luego frases que le decíamos, y escribíamos la transcripción de lo que decía. Entre todo mi grupo evaluamos a 15 niños. Para mantener la atención y la participación adaptamos la evaluación a cada niño: con uno relacionamos el dragón de la imagen con los Pokémon que le gustaban, y a otros les dijimos que al terminar recibirían un incentivo. Cuando un niño tenía dificultad para decir una palabra, le pedíamos que mirara la boca de la terapeuta para imitarla. Al final le dimos una bebida por su participación y a su padre o madre un díptico sobre los fonemas que se espera que su hijo tenga según su edad.',
    etiquetaCategorias: 'Instrumentos que usamos',
    categorias: ['Tamizaje fonético-fonológico: nombrar imágenes', 'Protocolo de habla de OSP: repetir palabras y frases'],
    modalidad: 'Grupal, con Ahnyela Paucar, Arantza Gamarra y Claudia de la Cruz.',
    producto: 'El díptico de desarrollo fonético-fonológico y los protocolos en blanco (el tamizaje y el protocolo de habla de OSP).',
    aprendizaje: [
      'Aprendí que evaluar a un niño requiere paciencia y flexibilidad, porque a veces se quiere parar, se distrae o no quiere hablar. Entendí que primero hay que ganarse su confianza, y que adaptar la actividad a sus intereses ayuda a que participe sin perder el objetivo del tamizaje. También practiqué transcribir con atención lo que el niño realmente dice, porque de esa transcripción depende identificar qué sonidos necesita reforzar. Me di cuenta de que el díptico es una buena forma de devolver información a las familias, porque les muestra qué sonidos suelen aparecer en cada edad, con ejemplos, y que los rangos son una guía, pues cada niño tiene su propio ritmo.',
      'En un contexto comunitario real usaría este tamizaje para detectar a tiempo a los niños que necesitan una evaluación más completa. Explicaría a los padres los resultados con palabras sencillas y los orientaría sobre cómo apoyar en casa con juegos, cuentos y conversación, sin hacerles sentir que algo está mal con su hijo.',
    ],
    evidencia: {
      titulo: 'Materiales del tamizaje en OSP',
      descripcion: 'Evidencia de la práctica: el díptico para las familias y los protocolos en blanco.',
      boton: 'Ver el díptico y los protocolos',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'Un tamizaje bien hecho, con registros claros, hace posible un programa pertinente para la sede.',
    original:
      'Esta semana en teoría vimos cómo construir el programa de atención comunitaria para una sede, con un formato de diez secciones, y en práctica fui a OSP a realizar el tamizaje fonético-fonológico con niños de 4 a 10 años. Me costó más de lo que esperaba mantener la atención de algunos niños, y tuve que adaptarme a sus intereses para que quisieran participar. Esto se relaciona con la clase porque el formato del programa empieza por el diagnóstico situacional, que se apoya en los resultados del tamizaje, así que lo que registramos en las transcripciones pasa a ser la base de lo que se propone después. Entendí que un tamizaje bien hecho, con registros claros, hace posible un programa pertinente para la sede. En una próxima jornada prepararía más material atractivo para distintas edades y practicaría la transcripción para hacerla más rápido sin perder precisión. Me falta mejorar en reconocer a simple vista qué sonidos requieren más atención, para anotar con más seguridad.',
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
              'Esta semana en teoría vimos cómo construir el programa de atención comunitaria para una sede, con un formato de diez secciones, y en práctica fui a OSP a realizar el tamizaje fonético-fonológico con niños de 4 a 10 años.',
          },
          {
            pregunta: '¿Qué me costó?',
            texto: 'Me costó más de lo que esperaba mantener la atención de algunos niños, y tuve que adaptarme a sus intereses para que quisieran participar.',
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
              'Esto se relaciona con la clase porque el formato del programa empieza por el diagnóstico situacional, que se apoya en los resultados del tamizaje, así que lo que registramos en las transcripciones pasa a ser la base de lo que se propone después.',
          },
          {
            pregunta: '¿Por qué es importante para la atención comunitaria?',
            texto: 'Entendí que un tamizaje bien hecho, con registros claros, hace posible un programa pertinente para la sede.',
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
            texto: 'En una próxima jornada prepararía más material atractivo para distintas edades y practicaría la transcripción para hacerla más rápido sin perder precisión.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta mejorar en reconocer a simple vista qué sonidos requieren más atención, para anotar con más seguridad.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [materialesOsp] },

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
