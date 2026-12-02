export const perfil = {
  nombre: 'Kimberli Zaleth Cardozo Casimiro',
  nombreCorto: 'Kimberli Cardozo',
  carrera: 'Terapia de Audición, Voz y Lenguaje',
  universidad: 'Universidad Peruana Cayetano Heredia',
  curso: 'Terapia de Lenguaje en Atención Comunitaria',
  codigo: 'T0351',
  periodo: '2026-II',
  docente: 'Dra. Nelly Milagros Rojas Llerena',
  /** Número de semanas del curso; las que aún no tienen materiales se muestran como próximas. */
  totalSemanas: 15,
  /** Semanas sin sesión temática: solo figuran en el menú, con su motivo. */
  semanasSinSesion: [{ numero: 8, motivo: 'Examen parcial' }],
  concepto: 'Cada voz cuenta: mi recorrido hacia una terapia de lenguaje más cercana a la comunidad',
  frase: 'Creo en una comunicación que llegue a todas las personas, empezando por donde viven.',
  sobreMi: [
    'Soy estudiante de octavo ciclo de Terapia de Audición, Voz y Lenguaje en la UPCH y tengo 21 años. Me atrae entender cómo funciona el lenguaje humano y qué pasa cuando comunicarse se vuelve difícil, sea en el habla, la audición o el lenguaje. Elegí esta carrera por vocación de servicio: quiero que las personas que enfrentan barreras para expresarse encuentren apoyo cercano y respetuoso.',
    'En este curso descubrí que ese apoyo no siempre se da en un consultorio, sino también en la familia, la escuela y el barrio. Por eso me motiva trabajar en comunidad, donde la prevención y la participación pueden llegar a más personas.',
  ],
  /** Ámbitos mencionados en la presentación personal. */
  ambitos: ['la familia', 'la escuela', 'el barrio'],
  metas: [
    'Comprender cómo se organiza la atención primaria y dónde actúa el terapeuta de lenguaje.',
    'Diseñar materiales de difusión claros, respetuosos y accesibles para las familias.',
    'Proponer acciones concretas que pueda aplicar en mi práctica.',
  ],
} as const
