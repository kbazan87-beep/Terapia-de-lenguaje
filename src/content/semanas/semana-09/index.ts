import type { EvidenciaGaleria, EvidenciaImagen, Semana } from '../../tipos'

/**
 * Semana 9 — contenido tomado de «Portafolio semana 9» (Word), la presentación «Semana 9 — Atención integral:
 * programas de salud en el Perú», la captura del Padlet de la clase y las cuatro infografías de la práctica.
 */

const PPT = 'Presentación de clase «Atención integral: programas de salud en el Perú», semana 9'
// Archivos servidos aparte (public/media/semana-9) para no recargar la página.
const MEDIA = `${import.meta.env.BASE_URL}media/semana-9`

const evidenciaPadlet: EvidenciaImagen = {
  tipo: 'imagen',
  id: 'padlet-audiomedic',
  titulo: 'Padlet «AUDIOMEDIC»',
  descripcion: 'Autoinforme y reflexión sobre nuestra visita al centro audiológico AUDIOMEDIC.',
  autoria: 'Captura de la clase teórica',
  src: `${MEDIA}/padlet-audiomedic.png`,
  alt: 'Tablero de Padlet «AUDIOMEDIC» con siete columnas: ¿Cuál conocía más?, Lo nuevo que aprendí, Lo que me costó, Lo que más me gustó, Conexión con el curso, Me quedé con la duda de las evaluaciones audiológicas y ¿Fuiste a Audiomedic?, cada una con las respuestas de las estudiantes.',
}

const infografia = (id: string, nombre: string, descripcion: string, alt: string) => ({
  id,
  nombre,
  formato: 'Infografía',
  modalidad: 'Grupal',
  publico: 'las familias',
  descripcion,
  paginas: [{ src: `${MEDIA}/infografias/${id}.jpg`, etiqueta: 'Infografía completa', alt }],
})

const infografias: EvidenciaGaleria = {
  tipo: 'galeria',
  id: 'infografias-cebe',
  titulo: 'Infografías entregadas al CEBE',
  descripcion: 'Cuatro infografías en lenguaje sencillo para familias, para que la sede las coloque en su mural u otros espacios visibles.',
  materiales: [
    infografia(
      'desarrollo-3-5',
      'Desarrollo de 3 a 5 años',
      '«Desarrollo de 3 a 5 años: información clara y sencilla para familias». Qué se desarrolla en esta etapa, el desarrollo por edad (3, 4 y 5 años), cómo pueden acompañar las familias y por qué observar también es acompañar.',
      'Infografía «Desarrollo de 3 a 5 años» con las secciones ¿Qué se desarrolla en esta etapa? (lenguaje, juego, pensamiento, movimiento y autonomía), Desarrollo por edad para 3, 4 y 5 años, ¿Cómo pueden acompañar las familias?, Observar también es acompañar y Lo más importante.',
    ),
    infografia(
      'tea',
      'Trastorno del espectro autista (TEA)',
      '«Trastorno del Espectro Autista (TEA): información clara y sencilla para familias». Qué es, qué señales pueden observarse, qué apoyos pueden ayudar y cómo ayudan la familia y la escuela.',
      'Infografía «Trastorno del Espectro Autista (TEA)» con cinco secciones numeradas: ¿Qué es?, ¿Qué señales pueden observarse?, ¿Qué apoyos pueden ayudar?, La familia y la escuela ayudan mucho y Lo más importante, con la aclaración de que las señales no significan por sí solas un diagnóstico.',
    ),
    infografia(
      'pci',
      'Parálisis cerebral infantil (PCI)',
      '«Parálisis cerebral infantil: información clara y sencilla para familias». Qué es, por qué cada niño es único, qué señales pueden observarse, qué apoyos pueden ayudar y qué controles son importantes.',
      'Infografía «Parálisis cerebral infantil» con las secciones ¿Qué es?, Cada niño es único, ¿Qué señales pueden observarse?, ¿Qué apoyos pueden ayudar?, Controles importantes, La ayuda temprana hace la diferencia y Lo más importante.',
    ),
    infografia(
      'down',
      'Síndrome de Down',
      '«Síndrome de Down: información clara y sencilla para familias». Qué es, por qué cada niño es único, qué puede necesitar, qué controles de salud son importantes y por qué ayuda la intervención temprana.',
      'Infografía «Síndrome de Down» con las secciones ¿Qué es?, Cada niño es único, ¿Qué puede necesitar?, Controles de salud importantes, La intervención temprana ayuda mucho y Lo más importante.',
    ),
  ],
}

export const semana09: Semana = {
  numero: 9,
  slug: 'semana-9',
  titulo: 'Atención integral: programas de salud en el Perú',
  sesiones: [
    { tipo: 'Teoría', fecha: 'Miércoles 14 de octubre de 2026', fechaISO: '2026-10-14' },
    { tipo: 'Práctica', fecha: 'Sábado 17 de octubre de 2026', fechaISO: '2026-10-17' },
  ],

  teoria: {
    titulo: 'Que nada de lo que la persona necesita quede suelto',
    introduccion: 'Clase 9 · Atención integral: programas de salud en el Perú',
    bloques: [
      {
        id: 'inicio',
        tipo: 'evidencia',
        titulo: 'EVIDENCIA',
        descripcion: 'Padlet de la clase teórica sobre la visita a AUDIOMEDIC.',
        evidencia: evidenciaPadlet,
        contexto: {
          pregunta: '¿Cuál conocías más? · Lo nuevo que aprendí · Lo que me costó · Lo que más me gustó · Conexión con el curso · Me quedé con la duda · ¿Fuiste a Audiomedic?',
          texto: 'Padlet sobre un autoinforme y reflexión de nuestra visita al centro audiológico AUDIOMEDIC.',
        },
      },
      {
        id: 'conceptos',
        tipo: 'conceptos',
        titulo: 'Conceptos clave',
        descripcion: 'Abre cada tarjeta para leer la definición completa.',
        conceptos: [
          {
            id: 'atencion-integral',
            titulo: 'Atención integral y Modelo de Cuidado Integral de Salud (MCI)',
            sintesis: 'Integral no significa «hacerlo todo», sino que nada de lo que la persona necesita quede suelto.',
            desarrollo:
              'Es el cuidado continuo que recibe una persona, su familia y su comunidad durante toda la vida, e integra promoción, prevención, recuperación y rehabilitación. El MCI lo organiza por curso de vida (niño, adolescente, joven, adulto y adulto mayor) y se apoya en el cuidado de la familia, la organización territorial en redes de salud, la organización de los servicios y el financiamiento por incentivos. Integral no significa "hacerlo todo", sino que nada de lo que la persona necesita quede suelto.',
            cita: '(MINSA, 2020; MINSA, 2021)',
          },
          {
            id: 'programas-presupuestales',
            titulo: 'Programas presupuestales y presupuesto por resultados',
            sintesis: 'Lo que no está programado como producto difícilmente recibe presupuesto.',
            desarrollo:
              'Son la herramienta con la que el Estado asigna recursos a productos, es decir, bienes o servicios que deben producir un cambio medible en la población. Lo que no está programado como producto difícilmente recibe presupuesto. Los que más se relacionan con la comunicación son el PP 0002 (tamizaje auditivo neonatal), el PP 1001 (desarrollo infantil temprano, con el CRED como puerta de entrada), el PP 0129 (personas con discapacidad, que financia la RBC) y el PP 0131 (salud mental comunitaria).',
            cita: '(MINSA-OGPPM, 2025)',
          },
          {
            id: 'intersectorialidad',
            titulo: 'Intersectorialidad y ruta de atención integral',
            sintesis: 'Ningún sector cuida solo: todos se articulan alrededor de la familia.',
            desarrollo:
              'Ningún sector cuida solo: el MINSA, el MIDIS (Cuna Más, Juntos), el MINEDU (PRONOEI), el MIMP, los gobiernos locales, el SIS y el CONADIS deben articularse alrededor de la familia. El caso de Mateo mostró esta ruta: captación, tamizaje, referencia, intervención, continuidad y seguimiento. La nueva norma de CRED amplía la vigilancia del desarrollo hasta los 11 años, lo que da más oportunidades de detectar TDL, dificultades de aprendizaje y TEA.',
            cita: '(MINSA, 2025, NTS 238)',
          },
        ],
      },
      {
        id: 'mapa',
        tipo: 'mapa',
        titulo: 'Mapa conceptual interactivo',
        descripcion: 'El modelo que organiza el cuidado, los programas que lo financian y los sectores que se articulan.',
        mapa: {
          nota: 'Elaboración propia a partir de la presentación de la clase de la semana 9.',
          raiz: {
            id: 'raiz',
            titulo: 'Atención integral en el Perú',
            resumen: 'Cuidado continuo para la persona, la familia y la comunidad',
            detalle: ['Integra promoción, prevención, recuperación y rehabilitación, y exige que los servicios de salud se articulen con otros sectores. El MCI organiza; los programas presupuestales financian.'],
            fuente: PPT,
            hijos: [
              {
                id: 'mci',
                titulo: 'Modelo de Cuidado Integral (MCI)',
                resumen: 'Organiza el cuidado por curso de vida',
                relacion: 'se organiza con el',
                detalle: ['Ningún componente funciona solo: el cuidado se diseña por etapa de vida, se organiza en el territorio y se financia por resultados.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'componentes',
                    titulo: 'Componentes',
                    resumen: 'Cinco pilares del MCI',
                    relacion: 'tiene',
                    fuente: PPT,
                    hijos: [
                      { id: 'curso-vida', titulo: 'Cuidado por curso de vida', detalle: ['Paquetes de cuidado según la etapa: niño, adolescente, joven, adulto y adulto mayor.'], fuente: PPT },
                      { id: 'familia', titulo: 'Cuidado de la familia', detalle: ['La familia como unidad de cuidado según su ciclo vital; visitas y plan familiar.'], fuente: PPT },
                      { id: 'territorial', titulo: 'Organización territorial', detalle: ['Redes Integradas de Salud (RIS) a cargo de una población y un territorio.'], fuente: PPT },
                      { id: 'servicios', titulo: 'Organización de los servicios', detalle: ['Primer nivel resolutivo, referencia y contrarreferencia, continuidad del cuidado.'], fuente: PPT },
                      { id: 'incentivos', titulo: 'Financiamiento por incentivos', detalle: ['El cuidado se financia por resultados.'], fuente: PPT },
                    ],
                  },
                  {
                    id: 'ruta-salud',
                    titulo: 'La Ruta de la Salud',
                    resumen: 'El MCI llevado al establecimiento',
                    relacion: 'se aplica en',
                    detalle: [
                      'Estrategia nacional del MINSA, lanzada en 2026, que reorganiza la atención del primer nivel según el curso de vida para evitar la fragmentación y promover diagnósticos tempranos.',
                      'Cada persona tiene un Plan de Cuidado Integral. La terapia de lenguaje entra en el tamizaje del desarrollo y la audición, en la consejería a familias y como prestación del Plan cuando hay un riesgo detectado.',
                    ],
                    fuente: PPT,
                  },
                ],
              },
              {
                id: 'pp',
                titulo: 'Programas presupuestales',
                resumen: 'Financian productos con metas medibles',
                relacion: 'se financia con',
                detalle: ['Problema → producto → resultado específico → indicador. Lo que no está programado como producto difícilmente recibe presupuesto.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'cuatro-pp',
                    titulo: 'Cuatro programas nos tocan de cerca',
                    resumen: 'De once en la función salud',
                    relacion: 'incluyen',
                    fuente: PPT,
                    hijos: [
                      { id: 'pp-0002', titulo: 'PP 0002 · Tamizaje neonatal', detalle: ['Salud materno neonatal. El terapeuta de lenguaje hace el seguimiento del niño que no pasa el tamizaje auditivo, orienta a la familia y vigila el desarrollo auditivo y del lenguaje en el CRED.'], fuente: PPT },
                      { id: 'pp-1001', titulo: 'PP 1001 · Desarrollo infantil temprano', detalle: ['Conducido por el MIDIS. El CRED es la puerta de entrada para detectar a tiempo los riesgos en el lenguaje y la audición.'], fuente: PPT },
                      { id: 'pp-0129', titulo: 'PP 0129 · Discapacidad', detalle: ['Incluye la rehabilitación en establecimientos, la certificación de la discapacidad y la rehabilitación basada en la comunidad: la RBC tiene presupuesto propio.'], fuente: PPT },
                      { id: 'pp-0131', titulo: 'PP 0131 · Salud mental', detalle: ['Los Centros de Salud Mental Comunitaria atienden con equipos interdisciplinarios; el terapeuta de lenguaje aporta en tamizaje y tratamiento de TEA, TDAH y comunicación social.'], fuente: PPT },
                    ],
                  },
                ],
              },
              {
                id: 'intersectorial',
                titulo: 'Intersectorialidad',
                resumen: 'Ningún sector cuida solo',
                relacion: 'se articula con la',
                detalle: ['La familia y la comunidad están en el centro, con el MINSA, el MIDIS, el MINEDU, el MIMP, el gobierno local, el SIS y el CONADIS.'],
                fuente: PPT,
                hijos: [
                  {
                    id: 'ruta-mateo',
                    titulo: 'Ruta de atención integral',
                    resumen: 'Retomamos el caso de Mateo (semana 7)',
                    relacion: 'sigue una',
                    lista: ['Captación: Cuna Más o control CRED', 'Tamizaje del desarrollo y la audición (PP 1001)', 'Referencia a un servicio con terapia de lenguaje y audiología', 'Intervención y, si corresponde, certificación (PP 0129)', 'Continuidad con RBC, Cuna Más y PRONOEI', 'Seguimiento con el Plan de Cuidado Integral'],
                    fuente: PPT,
                  },
                  {
                    id: 'nts-238',
                    titulo: 'Nueva norma CRED (NTS 238)',
                    resumen: 'Vigilancia hasta los 11 años',
                    relacion: 'se apoya en la',
                    detalle: ['Antes, la NTS 137-2017 cubría a menores de 5 años; la NTS 238-2025 amplía la vigilancia del desarrollo hasta los 11 años. Más años de vigilancia dan más oportunidades para detectar TDL, dificultades de aprendizaje y TEA.'],
                    fuente: PPT,
                  },
                ],
              },
            ],
          },
          sintesis: {
            id: 'sintesis',
            titulo: 'Conexión con el rol',
            resumen: 'Seis frentes de aporte del terapeuta de lenguaje',
            detalle: [
              'El terapeuta de lenguaje aporta en seis frentes: promoción con familias, tamizaje del desarrollo y la audición, rehabilitación, capacitación de agentes comunitarios, comunicación social en salud mental comunitaria y gestión. En la gestión se incluye el registro de prestaciones e indicadores, porque lo que no se registra no existe. Esto me sirve para saber qué programa y qué indicador usar al sustentar por qué se necesita el servicio.',
            ],
            fuente: 'Ficha de teoría de la semana 9.',
          },
        },
      },
    ],
  },

  practica: {
    titulo: 'CEBE: recorrido y entrega de infografías',
    proposito: 'Entregar al CEBE infografías en lenguaje sencillo para familias, para que la sede las coloque en su mural u otros espacios visibles.',
    actividad:
      'En la sesión de práctica 9 fui al CEBE, donde conocí las instalaciones con un recorrido guiado y entregué infografías para que la sede las coloque en el mural u otros espacios visibles. Los temas fueron el desarrollo de niños de 3 a 5 años, el trastorno del espectro autista (TEA), la parálisis cerebral infantil (PCI) y el síndrome de Down, todos redactados en lenguaje sencillo para familias. Durante el recorrido, la terapeuta de lenguaje de la sede nos explicó cómo funciona el CEBE:',
    etiquetaCategorias: 'Cómo funciona el CEBE',
    categorias: [
      'No tiene secundaria, sino primaria baja y primaria alta.',
      'Atiende a estudiantes desde los 3 hasta los 20 años.',
      'Cada aula tiene una maestra y una auxiliar.',
      'Hay una única terapeuta de lenguaje.',
      'No se hace terapia: se trabaja con talleres con todo el salón, relacionados con el tema que están viendo los niños.',
      'No es una clase ni un abordaje clínico, sino un trabajo educativo que refuerza las habilidades comunicativas del estudiante.',
    ],
    modalidad: 'Grupal, con Ximena Abanto, Arantza Gamarra y Claudia de la Cruz.',
    producto: 'Las cuatro infografías (desarrollo de 3 a 5 años, TEA, PCI y síndrome de Down).',
    aprendizaje: [
      'Aprendí que en un CEBE el trabajo del terapeuta de lenguaje es muy distinto al de un consultorio. No se plantea como terapia individual, sino como talleres con todo el aula, ligados a lo que los niños aprenden, y con foco en la comunicación. Entendí también por qué importa tener una sola terapeuta para toda la población: sus materiales deben poder usarlos las maestras, las auxiliares y las familias. Nuestras infografías cumplen esa función, porque quedan en la sede aunque nosotras ya no estemos y explican con palabras simples qué esperar en cada condición y qué apoyos ayudan.',
      'En un contexto comunitario real, antes de elaborar materiales preguntaría al equipo de la sede qué necesita, y propondría actividades que las docentes puedan seguir usando en el aula con apoyos visuales y rutinas claras.',
    ],
    evidencia: {
      titulo: 'Infografías para el CEBE',
      descripcion: 'Evidencia de la práctica: las cuatro infografías que entregamos a la sede.',
      boton: 'Ver las infografías',
    },
  },

  reflexion: {
    modelo: { nombre: 'Modelo reflexivo de Rolfe, Freshwater y Jasper', cita: '(Rolfe et al., 2001)' },
    destacada: 'Una infografía sirve más cuando la sede puede seguir usándola sin nosotras.',
    original:
      'Esta semana vimos en teoría el Modelo de Cuidado Integral de Salud y los programas presupuestales vinculados a la comunicación, y en práctica fui al CEBE a conocer sus instalaciones y entregar infografías sobre el desarrollo de 3 a 5 años, TEA, PCI y síndrome de Down. Me llamó la atención que la terapeuta de lenguaje del CEBE trabaje con talleres para todo el salón y no con terapias individuales, porque yo imaginaba que su rol allí sería más clínico. Esto importa porque muestra que el aporte del terapeuta no siempre es atender casos uno a uno, sino fortalecer la comunicación dentro de la rutina educativa, y relaciono esa idea con lo visto en la clase sobre atención integral: que nada de lo que la persona necesita quede suelto. Además, vi que una infografía sirve más cuando la sede puede seguir usándola sin nosotras. En una próxima visita preguntaría primero qué necesitan las maestras y propondría materiales que puedan aplicar en el aula. Me falta aprender más sobre cómo se adaptan las estrategias de comunicación a estudiantes con discapacidad severa.',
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
              'Esta semana vimos en teoría el Modelo de Cuidado Integral de Salud y los programas presupuestales vinculados a la comunicación, y en práctica fui al CEBE a conocer sus instalaciones y entregar infografías sobre el desarrollo de 3 a 5 años, TEA, PCI y síndrome de Down.',
          },
          {
            pregunta: '¿Qué me llamó la atención o me sorprendió?',
            texto: 'Me llamó la atención que la terapeuta de lenguaje del CEBE trabaje con talleres para todo el salón y no con terapias individuales, porque yo imaginaba que su rol allí sería más clínico.',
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
            texto:
              'Esto importa porque muestra que el aporte del terapeuta no siempre es atender casos uno a uno, sino fortalecer la comunicación dentro de la rutina educativa, y relaciono esa idea con lo visto en la clase sobre atención integral: que nada de lo que la persona necesita quede suelto.',
          },
          {
            pregunta: '¿Qué más descubrí?',
            texto: 'Además, vi que una infografía sirve más cuando la sede puede seguir usándola sin nosotras.',
          },
          {
            pregunta: '¿Qué significa para mi formación como futura terapeuta de lenguaje?',
            texto: 'Entendí por qué importa tener una sola terapeuta para toda la población: sus materiales deben poder usarlos las maestras, las auxiliares y las familias.',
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
            pregunta: '¿Cómo lo aplicaría en una próxima visita?',
            texto: 'En una próxima visita preguntaría primero qué necesitan las maestras y propondría materiales que puedan aplicar en el aula.',
          },
          {
            pregunta: '¿Qué necesito reforzar o seguir aprendiendo?',
            texto: 'Me falta aprender más sobre cómo se adaptan las estrategias de comunicación a estudiantes con discapacidad severa.',
          },
        ],
      },
    ],
  },

  evidencias: { teoria: [], practica: [infografias] },

  referencias: [
    {
      id: 'minsa-2020-mci',
      fragmentos: [
        { texto: 'Ministerio de Salud. (2020). ' },
        { texto: 'Documento técnico: Modelo de Cuidado Integral de Salud por Curso de Vida para la Persona, Familia y Comunidad (MCI)', cursiva: true },
        { texto: ' (RM N.° 030-2020/MINSA).' },
      ],
    },
    {
      id: 'minsa-2021-mci',
      fragmentos: [
        { texto: 'Ministerio de Salud. (2021). ' },
        { texto: 'Manual de implementación del Modelo de Cuidado Integral de Salud por Curso de Vida (MCI)', cursiva: true },
        { texto: ' (RM N.° 220-2021/MINSA).' },
      ],
    },
    {
      id: 'minsa-ogppm-2025',
      fragmentos: [{ texto: 'Ministerio de Salud, OGPPM. (2025). ' }, { texto: 'Evaluación de los programas presupuestales de salud, I semestre 2025', cursiva: true }, { texto: '.' }],
    },
    {
      id: 'minsa-2025-nts238',
      fragmentos: [
        { texto: 'Ministerio de Salud. (2025). ' },
        { texto: 'NTS N.° 238-MINSA/DGIESP-2025: Norma técnica de salud para el control de crecimiento y desarrollo del niño', cursiva: true },
        { texto: ' (RM N.° 682-2025-MINSA).' },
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
