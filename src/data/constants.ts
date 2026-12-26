export const navLinks = [
  { label: 'Directiva', path: '/directiva' },
  { label: 'Quiénes Somos', path: '/quienes-somos' },
  { label: 'Programa', path: '/programa' },
  { label: 'Transparencia', path: '/transparencia' },
  { label: 'Cabildos', path: '/cabildos' },
  { label: 'Empleos', path: '/empleos' },
  { label: 'Presupuestos participativos', path: '/presupuestos-participativos' },
  //{ label: 'Becas', path: '/becas-feuc-cs' },
  { label: 'Representación', path: '/representacion' },
  { label: 'Archivo', path: '/archivo' },
  { label: 'Contacto', path: '/contacto' },
]

export const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/feuc.cl', icon: 'instagram' },
  { name: 'Twitter', href: 'https://twitter.com/feuc', icon: 'twitter' },
  { name: 'Facebook', href: 'https://facebook.com/FEUC', icon: 'facebook' },
]

export const events = [
  { title: 'Consejo FEUC Abierto', date: 'Lun 15 dic · 18:00', place: 'Casa Central, Auditorio' },
  { title: 'Feria de Bienestar', date: 'Vie 19 dic · 12:00', place: 'Campus San Joaquín, Plaza de Honor' },
  { title: 'Encuentro de Centros de Estudiantes', date: 'Mar 6 ene · 17:00', place: 'Casa Central, Sala de Consejos' },
]

export const directiva = [
  { name: 'Florencia Yáñez', role: 'Presidencia', area: 'Derecho', photo: '/assets/florencia_yanez.jpg' },
  { name: 'Valentina Gaete', role: '1° Vicepresidencia', area: 'Ingeniería', photo: '/assets/valentina_truck_gaete.jpg' },
  { name: 'Javier Castro', role: '2° Vicepresidencia', area: 'Periodismo', photo: '/assets/javier_castro2.jpg' },
  { name: 'Diego Inostroza', role: 'Secretaría General', area: 'Ingeniería', photo: '/assets/diego_inostroza.jpg' },
  { name: 'María Ignacia Serrano', role: '1° Secretaría Ejecutiva', area: 'Psicología', photo: '/assets/ignacia_serrano.jpg' },
  { name: 'Martina Atala', role: '2° Secretaría Ejecutiva', area: 'Arquitectura', photo: '/assets/martina_atala.jpg' },
]

export const coordinaciones = [ 
  { name: 'Camila Ortíz', role: 'Coordinación General', area: '', photo: '/assets/camila_ortiz.jpg' }, // Foto pendiente
  { name: 'Gabriela Cabezas', role: 'Coordinación General', area: '', photo: '/assets/gabriela_cabezas2.jpg' },
  { name: 'Benjamín Urra', role: 'Coordinación General', area: '', photo: '/assets/benjamin_urra.jpg' },
  { name: 'Juanan Gutiérrez', role: 'Coordinación General', area: '', photo: '/assets/juan_gutierrez.jpg' },
  { name: 'Nuny Passache', role: 'Coordinación General', area: '', photo: '/assets/nuny_passache2.jpg' },
  { name: 'Manuel Osses', role: 'Coordinación General', area: '', photo: '/assets/manuel_osses.jpg' },
  { name: 'Toto Etcheverry', role: 'Coordinación General', area: '', photo: '/assets/toto_etcheverry2.jpg' },
  { name: 'Christell Flores', role: 'Coordinación General', area: '', photo: '/assets/.jpg' },
  { name: 'Diego Márquez', role: 'Coordinación General', area: '', photo: '/assets/diego_marquez2.jpg' },
]
  
export const consejeriaSuperior = [
  { name: 'Constanza Inostroza', role: 'Consejera Superior', area: 'Periodismo', photo: '/assets/coni_inostroza.jpg' },
  { name: 'Maya Chamorro', role: 'Sub Consejera Superior', area: 'Enfermería', photo: '/assets/maya_chamorro.jpg' },
]

export const summary = [
  { label: 'Creación', value: '26 julio 1938', detail: 'Organismo oficial de representación estudiantil.' },
  { label: 'Miembros representados', value: '+30.000 alumnos', detail: 'Directiva, Consejería Superior y Territoriales.' },
  { label: 'Tipo', value: 'Federación de estudiantes', detail: 'Estatutos FEUC.' },
  { label: 'Sistema electoral', value: 'Mayoría absoluta', detail: 'Votación universal anual.' },
]

export const historyHighlights = [
  { year: '1938', text: 'Fundación de la FEUC; primer presidente José Piñera Carvallo.' },
  { year: '1967', text: 'Reforma Universitaria: toma de Casa Central y cambios en el gobierno universitario.' },
  { year: '1985', text: 'Se restablece la votación universal para la Federación.' },
  { year: '2009-2014', text: 'FEUC liderada por NAU; impulso a reformas educacionales.' },
  { year: '2014', text: 'Retorno del Movimiento Gremial con Ricardo Sande.' },
  { year: '2016-2019', text: 'NAU retoma presidencia; plebiscitos y mayor participación estudiantil.' },
  { year: '2025', text: 'Consejo Ejecutivo electo 7-8 octubre 2025; próxima elección en octubre 2026.' },
]

export const territories = [
  {
    name: 'Agronomía y Sistemas Naturales',
    centers: [
      { name: 'Centro de Alumnos de Agronomía y Forestal UC (CAAIF)', president: 'Catalina Ramírez' },
      { name: 'Centro de Estudiantes Ingeniería en Recursos Naturales (CAIREN)', president: 'Julián Yáñez' },
    ],
    counselors: [{ name: 'Kika Besnier', movement: 'BUS-UC' }, { name: 'Martín Swett', movement: 'MG' }],
  },
  {
    name: 'Ciencias Biológicas',
    centers: [
      { name: 'Centro de Estudiantes de Ciencias Biológicas (CECB)', president: 'Esperanza Gárate' },
    ],
    counselors: [{ name: 'Martina Venegas', movement: 'JJCC-UC' }],
  },
  {
    name: 'Ciencias de la Salud',
    centers: [
      { name: 'Centro de Estudiantes de Fonoaudiología (CEFo)', president: 'Belén Fica' },
      { name: 'Centro de Estudiantes Kineseología (CEK)', president: '' },
      { name: 'Centro de Estudiantes Medicina Veterinaria (CEMVET)', president: 'Valentina León' },
      { name: 'Centro de Estudiantes de Nutrición (CENUD)', president: '' },
      { name: 'Centro de Estudiantes de Terapia Ocupacional (CETO)', president: 'Valentina Garrido' },
    ],
    counselors: [{ name: 'Juan Reveco', movement: 'NAU!' }, { name: 'Lucas Donoso', movement: 'SURG' }, { name: 'Isidora Langevin', movement: 'SDD' }],
  },
  {
    name: 'Ciencias Exactas',
    centers: [
      { name: 'Licenciatura en Ingeniería en Ciencia de Datos', president: 'Joaquín Ortúzar' },
      { name: 'Centro de Estudiantes Facultad de Física (CEFF)', president: 'Ishtar Madrid' },
      { name: 'Centro de Estudiantes Facultad de Matemáticas (CEFMAT)', president: '' },
    ],
    counselors: [{ name: 'Bastián Núñez', movement: 'FA-UC' }, { name: 'Guillermo Cea', movement: 'IND' }],
  },
  {
    name: 'College',
    centers: [
      { name: 'Centro de Estudiantes de College (CECO)', president: 'Gabriel Jofré' },
    ],
    counselors: [{ name: 'Enrique Hrdalo', movement: 'MG' }, { name: 'Matías Ocaranza', movement: 'FA-UC' }, { name: 'Sofía Moraga', movement: 'NAU!' }],
  },
  {
    name: 'Comunicaciones',
    centers: [
      { name: 'Centro de Estudiantes de Comunicaciones (CECOM)', president: 'Fabián Ponce' },
    ],
    counselors: [{ name: 'Victoria Muñoz', movement: 'NAU!' }],
  },
  {
    name: 'Construcción Civil',
    centers: [
      { name: 'Centro de Estudiantes Construcción Civil (CECC)', president: 'Juan Quintana (2026)' },
    ],
    counselors: [{ name: 'Emilia Labrín', movement: 'NAU!' }],
  },
  {
    name: 'Derecho',
    centers: [
      { name: 'Centro de Alumnos de Derecho (CADE)', president: 'Fernando Ramírez' },
    ],
    counselors: [{ name: 'Agustín Jiménez', movement: 'MG' }, { name: 'Josefa Yacometti', movement: 'AVZ' }, { name: 'Josefina Movillo', movement: 'NAU!' }],
  },
  {
    name: 'Educación',
    centers: [
      { name: 'Centro de Estudiantes de Pedagogía General Básica (CEPe)', president: 'Mariana Lazo' },
      { name: 'Centros de Estudiantes de Pedagogía en Educación Media y PFP (CEPEM)', president: '' },
      { name: 'Centro de Estudiantes de Pedagogía en Educación Parvularia (CEPEP)', president: 'Liss Zamorano' },
      { name: 'Pedagogía en Educación Especial', president: 'Kata Sanhueza' },
      { name: 'Centro de estudiantes de Pedagogía en Educación Fisica y Salud (CEEFI)', president: 'Breiscy Jiménez' },
      { name: 'Centro de Estudiantes de Pedagogía en Inglés (CEPI)', president: 'Fernanda Courdier' },
    ],
    counselors: [{ name: 'Martín Vásquez', movement: 'FA-UC' }, { name: 'Camila Olvia', movement: 'BUS-UC' }, { name: 'Magda Vidal', movement: 'NAU!' }],
  },
  {
    name: 'Enfermería',
    centers: [
      { name: 'Centro de Alumnos de Enfermería y Obstetricia (CAEO)', president: 'Catalina Piña' },
    ],
    counselors: [{ name: 'Santiago Foix', movement: 'NAU!' }],
  },
  {
    name: 'Gobierno',
    centers: [
      { name: 'Centro de Estudiantes de Administración Pública (CEAPUC)', president: 'Antonia Llanos' },
    ],
    counselors: [{ name: 'Valentina López', movement: 'SURG' }],
  },
  {
    name: 'Humanidades',
    centers: [
      { name: 'Centro de Estudiantes Ciencia Política (CECIP)', president: 'Felipa Galaz' },
      { name: 'Centro de Estudiantes de Filosofía (CEF)', president: 'Maximiliano Ávila' },
      { name: 'Centro de Estudiantes Geografía (CEG)', president: 'Beatriz Cifuentes' },
      { name: 'Centro de Estudiantes Historia (CEHi)', president: 'Rosario "Rous"' },
      { name: 'Centro de Estudiantes de Letras (CEL)', president: 'Rachel Llajaruna' },
    ],
    counselors: [{ name: 'Valentina Figueroa', movement: 'SURG' }, { name: 'Javiera Huerta', movement: 'FA-UC' }],
  },
  {
    name: 'Ingeniería Civil',
    centers: [
      { name: 'Centro Alumnos Ingeniería (CAI)', president: 'Gabriel Figueroa' },
    ],
    counselors: [{ name: 'Gabriel Vilugrón', movement: 'NAU!' }, { name: 'Victoria Trejo', movement: 'NAU!' }, { name: 'Tomás Vásquez', movement: 'SDD' }, { name: 'Carlos Abogabir', movement: 'MG' }, { name: 'Antonia Ríos', movement: 'MG' }],
  },
  {
    name: 'Ingeniería Comercial',
    centers: [
      { name: 'Centro de Alumnos Administración y Economía (CAAE)', president: 'León Guzmán' },
    ],
    counselors: [{ name: 'Luciano Semprevivo', movement: 'AVZ' }, { name: 'Fernando Chahuán', movement: 'SDD' }, { name: 'Florencia Inglesi', movement: 'MG' }],
  },
  {
    name: 'Lo Contador',
    centers: [
      { name: 'Centro de Estudiantes Arquitectura (CEARQ)', president: 'Antonia Rioseco' },
      { name: 'Centro de Estudiantes Diseño (CED)', president: 'Jeve Bruna' },
      { name: 'Estudios Urbanos', president: 'Emanuel Velasco' },
    ],
    counselors: [{ name: 'Ant Labra', movement: 'JJCC-UC' }, { name: 'Jo Leiva', movement: 'NAU!' }, { name: 'Florencia Villalón', movement: 'IND-FA-UC' }],
  },
  {
    name: 'Medicina',
    centers: [
      { name: 'Centro Estudiantes Medicina (CEMUC)', president: 'León Rodríguez' },
    ],
    counselors: [{ name: 'Valentina López', movement: 'NAU!' }],
  },
  {
    name: 'Odontología',
    centers: [
      { name: 'Centro de Estudiantes Odontología (CEO)', president: 'Nitay Espinoza' },
    ],
    counselors: [{ name: 'Martina Berríos', movement: 'NAU!' }],
  },
  {
    name: 'Oriente',
    centers: [
      { name: 'Centro de Estudiantes Actuación (CETRA)', president: 'Milena' },
      { name: 'Centro de Estudiantes de la Escuela de Arte (CEEARTE)', president: '' },
      { name: 'Centro de Estudiantes de Estética (CEEST)', president: 'Max Mendoza' },
      { name: 'Centro de Estudiantes de Música (CEEM)', president: 'Emilia Taboada' },
    ],
    counselors: [{ name: 'Martina Bustos', movement: 'JJCC-UC' }],
  },
  {
    name: 'Psicología',
    centers: [
      { name: 'Centro de Estudiantes de Psicología (CEPs)', president: 'Catalina Baginsky' },
    ],
    counselors: [{ name: 'Natalia González', movement: 'NAU!' }],
  },
  {
    name: 'Química',
    centers: [
      { name: 'Centro de Estudiantes de Química y de Farmacia (CEQUIF)', president: 'Cristóbal De La Jara' },
    ],
    counselors: [{ name: 'Luis Lobos', movement: 'SURG' }],
  },
  {
    name: 'Sociales y Teología',
    centers: [
      { name: 'Centro de Estudiantes Antropología y Arqueología (CEANARQ)', president: 'Matilde Concha' },
      { name: 'Centro de Estudiantes de Sociología (CESO)', president: 'Diego Gálvez' },
      { name: 'Centro de Estudiantes de Teología (CET)', president: 'Samuel Mansilla' },
      { name: 'Centro de Estudiantes de Trabajo Social (CETS)', president: 'Camila Banderas' },
    ],
    counselors: [{ name: 'Violeta Devotto', movement: 'IND-NAU!' }, { name: 'Martina Rojas', movement: 'FA-UC' }],
  },
  {
    name: 'Villarrica',
    centers: [
      { name: 'Centro de Estudiantes Villarrica (CEV)', president: 'Catalina Dinamarca' },
    ],
    counselors: [{ name: 'Elías Fuentes', movement: 'SURG' }],
  },
]

export const movements = [
  { name: 'Movimiento Gremial (MG)', instagram: 'https://instagram.com/movimientogremialuc', logo: '/assets/movimiento_gremial.jpg' },
  { name: 'Solidaridad (SDD)', instagram: 'https://instagram.com/solidaridaduc', logo: '/assets/solidaridad.jpg' },
  { name: 'Avanzar (AVZ)', instagram: 'https://instagram.com/avanzaruc', logo: '/assets/avanzar.jpg' },
  { name: 'Nueva Acción Universitaria (NAU!)', instagram: 'https://instagram.com/nau.puc', logo: '/assets/nau.jpg' },
  { name: 'Brigada Universitaria Socialista UC (BUS-UC)', instagram: 'https://instagram.com/bus_uc', logo: '/assets/bus.jpg' },
  { name: 'Juventudes Comunistas UC (JJCC-UC)', instagram: 'https://instagram.com/jota.puc', logo: '/assets/jjcc.jpg' },
  { name: 'Frente Amplio UC (FA-UC)', instagram: 'https://instagram.com/frenteamplio.uc', logo: '/assets/frente_amplio.jpg' },
  { name: 'Surgencia (SURG)', instagram: 'https://instagram.com/surgencia.uc', logo: '/assets/surgencia.jpg' },
]

export const consejoEjecutivo = [
  { movement: 'Nueva Acción Universitaria (NAU!)', count: 14, color: '#22c55e', logo: '/assets/nau.jpg' }, // verde
  { movement: 'Frente Amplio UC (FA-UC)', count: 6, color: '#3b82f6', logo: '/assets/frente_amplio.jpg' }, // azul claro
  { movement: 'Movimiento Gremial (MG)', count: 6, color: '#f97316', logo: '/assets/movimiento_gremial.jpg' }, // naranja
  { movement: 'Surgencia (SURG)', count: 5, color: '#a855f7', logo: '/assets/surgencia.jpg' }, // morado
  { movement: 'Solidaridad (SDD)', count: 3, color: '#ef4444', logo: '/assets/solidaridad.jpg' }, // rojo
  { movement: 'Juventudes Comunistas UC (JJCC-UC)', count: 3, color: '#1e40af', logo: '/assets/jjcc.jpg' }, // azul oscuro
  { movement: 'Brigada Universitaria Socialista UC (BUS-UC)', count: 2, color: '#991b1b', logo: '/assets/bus.jpg' }, // rojo oscuro
  { movement: 'Avanzar (AVZ)', count: 2, color: '#3b82f6', logo: '/assets/avanzar.jpg' }, // azul claro
  { movement: 'Independiente (IND)', count: 1, color: '#6b7280', logo: null }, // gris
]

export const offices = [
  { campus: 'Casa Central', location: 'Patio de la Virgen' },
  { campus: 'San Joaquín', location: 'Patio de Sociales' },
  { campus: 'Lo Contador', location: 'Patio de los Naranjos' },
  { campus: 'Oriente', location: 'A un costado del Patio Central' },
  { campus: 'Villarrica', location: 'Hablar con nuestra Coordinadora Christell Flores, tu CT o CEV' },
]

