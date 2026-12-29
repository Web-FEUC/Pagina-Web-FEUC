export type FeucMember = {
  role: string
  name: string
  movement?: string
}

export type FeucBoard = {
  year: number
  note?: string
  movement?: string
  members: FeucMember[]
}

export const feucHistory: FeucBoard[] = [
  {
    year: 1939,
    movement: 'Directiva provisoria',
    members: [
      { role: 'Presidente', name: 'Manuel José Piñera' },
      { role: 'Vicepresidente', name: 'Javier Lagarrigue' },
      { role: 'Vicepresidente', name: 'Gonzalo Cabrera' },
      { role: 'Secretario general', name: 'Aquiles Savagnac' },
      { role: 'Secretario', name: 'Renato Pinochet' },
      { role: 'Secretario', name: 'Hernán Lacalle' },
      { role: 'Tesorero', name: 'William Thayer' },
    ],
  },
  {
    year: 1940,
    movement: 'Elección indirecta',
    members: [
      { role: 'Presidente', name: 'Manuel José Piñera' },
      { role: 'Vicepresidente', name: 'Aquiles Savagnac' },
      { role: 'Secretario general', name: 'Gabriel Cuevas' },
      { role: 'Secretario', name: 'Renato Pinochet' },
      { role: 'Secretario', name: 'Hernán Lacalle' },
      { role: 'Tesorero', name: 'Ester Roa' },
    ],
  },
  {
    year: 1941,
    movement: 'Elección indirecta',
    members: [
      { role: 'Presidente', name: 'Aquiles Savagnac' },
      { role: 'Vicepresidente', name: 'Ignacio Santa María' },
      { role: 'Vicepresidente', name: 'Rodolfo Jaramillo' },
      { role: 'Secretario general', name: 'Pedro Santa María' },
      { role: 'Secretario', name: 'Antonio López' },
      { role: 'Secretario', name: 'Jaime Coutts' },
      { role: 'Tesorero', name: 'Washington Cañas' },
    ],
  },
  {
    year: 1942,
    movement: 'Elección indirecta',
    members: [
      { role: 'Presidente', name: 'Manuel Cruz' },
      { role: 'Vicepresidente', name: 'José Larraín' },
      { role: 'Vicepresidente', name: 'René Ayala' },
      { role: 'Secretario general', name: 'Renato Pinochet' },
      { role: 'Secretario', name: 'Hernán Corvera' },
      { role: 'Secretario', name: 'Graciela León' },
      { role: 'Tesorero', name: 'Pablo Sahli' },
    ],
  },
  {
    year: 1943,
    members: [{ role: 'Presidente', name: 'Sergio Gutiérrez' }],
  },
  {
    year: 1944,
    members: [{ role: 'Presidente', name: 'Gabriel Cuevas' }],
  },
  {
    year: 1945,
    members: [
      { role: 'Presidente', name: 'Salvador Lluch' },
      { role: 'Vicepresidente', name: 'Juan de Dios Vial Larraín' },
      { role: 'Segundo vicepresidente', name: 'Vicente Sota' },
      { role: 'Secretario general', name: 'Luis Rafael Hernández' },
    ],
  },
  {
    year: 1946,
    members: [
      { role: 'Presidente', name: 'Jaime Sanfuentes' },
      { role: 'Vicepresidente', name: 'Samuel González' },
      { role: 'Segundo vicepresidente', name: 'José Pardo Aguirre' },
      { role: 'Secretario general', name: 'Manuel Muñoz' },
    ],
  },
  {
    year: 1947,
    members: [
      { role: 'Presidente', name: 'José Pardo Aguirre' },
      { role: 'Primer vicepresidente', name: 'Edmundo Miquel Bañados' },
      { role: 'Secretario general', name: 'Francisco Javier Díaz' },
    ],
  },
  {
    year: 1948,
    members: [
      { role: 'Presidente', name: 'Edmundo Miquel Bañados' },
      { role: 'Primer vicepresidente', name: 'Gil Pinto' },
      { role: 'Segundo vicepresidente', name: 'Óscar Gana' },
      { role: 'Secretario general', name: 'Julio Güemes' },
      { role: 'Tesorero', name: 'Carlos Vial Castillo' },
    ],
  },
  {
    year: 1949,
    note: 'Ordinaria',
    members: [
      { role: 'Presidente', name: 'Carlos Vial Castillo' },
      { role: 'Primer vicepresidente', name: 'Luis Garretón' },
      { role: 'Segundo vicepresidente', name: 'Julio Güemes' },
      { role: 'Secretario general', name: 'María Feliú' },
    ],
  },
  {
    year: 1949,
    note: 'Extraordinaria',
    members: [
      { role: 'Presidente', name: 'Álvaro Leiva' },
      { role: 'Primer vicepresidente', name: 'Javier Yrarrázaval' },
      { role: 'Segundo vicepresidente', name: 'Bartolomé Fluxá' },
      { role: 'Secretario general', name: 'Gonzalo Vial Correa' },
    ],
  },
  {
    year: 1950,
    members: [
      { role: 'Presidente', name: 'José Antonio Infante' },
      { role: 'Primer vicepresidente', name: 'Bartolomé Fluxá' },
      { role: 'Segundo vicepresidente', name: 'Eliana Jara' },
      { role: 'Secretario general', name: 'Alfredo Jara' },
    ],
  },
  {
    year: 1951,
    movement: 'MRC / FAU',
    members: [
      { role: 'Presidente', name: 'Jaime Cerda', movement: 'MRC' },
      { role: 'Primer vicepresidente', name: 'Gustavo Serrano', movement: 'FAU' },
    ],
  },
  {
    year: 1952,
    movement: 'FUSC',
    members: [
      { role: 'Presidente', name: 'Jaime Zañartu' },
      { role: 'Primer vicepresidente', name: 'Fernando Sanhueza' },
      { role: 'Segundo vicepresidente', name: 'Eduardo Sepúlveda' },
      { role: 'Secretario general', name: 'Ricardo Miranda' },
    ],
  },
  {
    year: 1953,
    movement: 'FUSC / GIU',
    members: [
      { role: 'Presidente', name: 'Fernando Sanhueza', movement: 'FUSC' },
      { role: 'Primer vicepresidente', name: 'María Elena Herrera', movement: 'GIU' },
      { role: 'Segundo vicepresidente', name: 'Tomás Voticky', movement: 'FUSC' },
      { role: 'Secretario general', name: 'Augusto Donoso', movement: 'FUSC' },
    ],
  },
  {
    year: 1954,
    movement: 'FUSC',
    members: [
      { role: 'Presidente', name: 'Fernando Sanhueza' },
      { role: 'Primer vicepresidente', name: 'Eduardo Humeres' },
      { role: 'Segundo vicepresidente', name: 'Carlos Gajardo' },
      { role: 'Secretario general', name: 'Sergio Mellado' },
    ],
  },
  {
    year: 1955,
    members: [{ role: 'Presidente', name: 'Eugenio Varela' }],
  },
  {
    year: 1956,
    members: [
      { role: 'Presidente', name: 'José Fernando Lira' },
      { role: 'Primer vicepresidente', name: 'Fernando Rodríguez' },
      { role: 'Secretario general', name: 'Orlando Sáenz' },
    ],
  },
  {
    year: 1957,
    movement: 'FUSC',
    members: [
      { role: 'Presidente', name: 'Roberto Gil' },
      { role: 'Primer vicepresidente', name: 'Orlando Sáenz' },
      { role: 'Segundo vicepresidente', name: 'Max Fernández' },
      { role: 'Secretario general', name: 'Antonio Gómez' },
    ],
  },
  {
    year: 1958,
    movement: 'Movimiento Gremialista Independiente',
    members: [
      { role: 'Presidente', name: 'Pablo Baraona' },
      { role: 'Primer vicepresidente', name: 'Hugo Campos' },
      { role: 'Segundo vicepresidente', name: 'Miguel Luis Amunátegui' },
      { role: 'Secretario general', name: 'Andrés Allemany' },
    ],
  },
  {
    year: 1959,
    movement: 'Movimiento Gremialista Independiente',
    members: [
      { role: 'Presidente', name: 'Pablo Baraona' },
      { role: 'Primer vicepresidente', name: 'Pompeyo Caldera' },
      { role: 'Segundo vicepresidente', name: 'Alfredo Ovalle' },
      { role: 'Secretario general', name: 'Antonio Kuscevic' },
    ],
  },
  {
    year: 1960,
    movement: 'Democracia Cristiana Universitaria',
    members: [
      { role: 'Presidente', name: 'Fernando Munita' },
      { role: 'Primer vicepresidente', name: 'Hernán Santis' },
      { role: 'Segundo vicepresidente', name: 'Ricardo Bohme' },
      { role: 'Secretario general', name: 'Raimundo Beca' },
    ],
  },
  {
    year: 1961,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Claudio Orrego Vicuña' },
      { role: 'Vicepresidente', name: 'Luciano Riquelme' },
      { role: 'Secretario general', name: 'Claudio Huepe' },
    ],
  },
  {
    year: 1962,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Claudio Orrego Vicuña' },
      { role: 'Vicepresidente', name: 'Álvaro Barros' },
      { role: 'Secretario general', name: 'Juan José Illanes' },
    ],
  },
  {
    year: 1963,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Andrés Varela' },
      { role: 'Vicepresidente', name: 'José García' },
      { role: 'Secretario general', name: 'Juan Phillips' },
    ],
  },
  {
    year: 1964,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Manuel Antonio Garretón' },
      { role: 'Vicepresidente', name: 'José Corro' },
      { role: 'Secretario general', name: 'Carlos Eugenio Beca' },
    ],
  },
  {
    year: 1965,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Carlos Eugenio Beca' },
      { role: 'Vicepresidente', name: 'Arturo Montes' },
      { role: 'Secretario general', name: 'José Luis López' },
    ],
  },
  {
    year: 1966,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Fernán Díaz' },
      { role: 'Vicepresidente', name: 'Patricio Rojas' },
      { role: 'Secretario general', name: 'Emilio Klein' },
    ],
  },
  {
    year: 1967,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Miguel Ángel Solar' },
      { role: 'Vicepresidente', name: 'Luis Hevia' },
      { role: 'Secretario general', name: 'Rodrigo Caro' },
    ],
  },
  {
    year: 1968,
    movement: 'DCU',
    members: [
      { role: 'Presidente', name: 'Rafael Echeverría' },
      { role: 'Vicepresidente', name: 'Pedro Morandé' },
      { role: 'Secretario general', name: 'Juan Gabriel Valdés' },
    ],
  },
  {
    year: 1969,
    movement: 'Movimiento Gremial',
    members: [
      { role: 'Presidente', name: 'Ernesto Illanes' },
      { role: 'Vicepresidente', name: 'Hernán Larraín' },
      { role: 'Secretario general', name: 'Ignacio Swett' },
    ],
  },
  {
    year: 1970,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Hernán Larraín' },
      { role: 'Vicepresidente', name: 'Sergio Gutiérrez' },
      { role: 'Secretario general', name: 'Javier Figueroa' },
    ],
  },
  {
    year: 1971,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Tomás Irarrázaval' },
      { role: 'Vicepresidente', name: 'Raúl Lecaros' },
      { role: 'Secretario general', name: 'Miguel Kast' },
    ],
  },
  {
    year: 1972,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Atilio Caorsi' },
      { role: 'Vicepresidente', name: 'Felipe Lamarca' },
      { role: 'Secretario general', name: 'Javier Leturia' },
    ],
  },
  {
    year: 1973,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Javier Leturia' },
      { role: 'Vicepresidente', name: 'Alberto Hardessen' },
      { role: 'Secretario general', name: 'Guillermo Correa' },
    ],
  },
  {
    year: 1974,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Arturo Fontaine' },
      { role: 'Vicepresidente', name: 'Cristián García-Huidobro' },
      { role: 'Secretario general', name: 'Erwin Hahn' },
    ],
  },
  {
    year: 1975,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Cristián Larroulet' },
      { role: 'Vicepresidente', name: 'Andrés Rodríguez' },
      { role: 'Secretario general', name: 'Jorge Ehlers' },
    ],
  },
  {
    year: 1976,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Miguel Allamand' },
      { role: 'Vicepresidente', name: 'Hernán Fontaine' },
      { role: 'Secretario general', name: 'Jorge González' },
    ],
  },
  {
    year: 1977,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Juan Antonio Coloma' },
      { role: 'Vicepresidente', name: 'Cristián Varela' },
      { role: 'Secretario general', name: 'Jaime del Valle' },
    ],
  },
  {
    year: 1978,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Andrés Chadwick' },
      { role: 'Vicepresidente', name: 'Juan Antonio Bolumburu' },
      { role: 'Secretario general', name: 'Domingo Arteaga' },
    ],
  },
  {
    year: 1979,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'José Miguel Olivares' },
      { role: 'Vicepresidente', name: 'Guillermo Tagle' },
      { role: 'Secretario general', name: 'Gonzalo van Wersch' },
    ],
  },
  {
    year: 1980,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Domingo Arteaga' },
      { role: 'Vicepresidente', name: 'Felipe Larraín' },
      { role: 'Secretario general', name: 'Mikel Urquiza' },
    ],
  },
  {
    year: 1981,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Mikel Urquiza' },
      { role: 'Vicepresidente', name: 'Salvador Valdés' },
      { role: 'Secretario general', name: 'Raimundo Monge' },
    ],
  },
  {
    year: 1982,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Jaime Orpis' },
      { role: 'Vicepresidente', name: 'Cristián Neely' },
      { role: 'Secretario general', name: 'Juan Pablo Honorato' },
    ],
  },
  {
    year: 1983,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Juan Jaime Díaz' },
      { role: 'Vicepresidente', name: 'Alfredo Burgos' },
      { role: 'Secretario general', name: 'Felipe Rodríguez' },
    ],
  },
  {
    year: 1984,
    movement: 'MG',
    members: [
      { role: 'Presidente', name: 'Alfredo Burgos' },
      { role: 'Vicepresidente', name: 'Cristián Sainz' },
      { role: 'Secretario general', name: 'Alfredo Tagle' },
    ],
  },
  {
    year: 1985,
    movement: 'Lista B',
    members: [
      { role: 'Presidente', name: 'Tomás Jocelyn-Holt' },
      { role: 'Vicepresidente', name: 'Esteban Valenzuela' },
      { role: 'Secretario general', name: 'Eduardo Abarzúa' },
    ],
  },
  {
    year: 1986,
    movement: 'Lista B',
    members: [
      { role: 'Presidente', name: 'Tomás Jocelyn-Holt' },
      { role: 'Primer vicepresidente', name: 'Óscar Santelices' },
      { role: 'Segundo vicepresidente', name: 'Enrique París' },
      { role: 'Secretario general', name: 'Eduardo Nicholls' },
      { role: 'Primer secretario ejecutivo', name: 'Germán Venegas' },
      { role: 'Segundo secretario ejecutivo', name: 'Jorge Iribarra' },
    ],
  },
  {
    year: 1987,
    movement: 'Lista 2',
    members: [
      { role: 'Presidente', name: 'Álex Figueroa' },
      { role: 'Primer vicepresidente', name: 'Juan Andrés González' },
      { role: 'Segundo vicepresidente', name: 'Fernando van de Wyngard' },
      { role: 'Secretario general', name: 'Leticia González' },
      { role: 'Primer secretario ejecutivo', name: 'Jorge Iribarra' },
      { role: 'Segundo secretario ejecutivo', name: 'Luis Eduardo Bresciani' },
    ],
  },
  {
    year: 1988,
    movement: 'Lista 2',
    members: [
      { role: 'Presidente', name: 'Patricio Zapata' },
      { role: 'Primer vicepresidente', name: 'Jorge Segura' },
      { role: 'Segundo vicepresidente', name: 'Ricardo Fábrega' },
      { role: 'Secretario general', name: 'Patricio Valenzuela' },
      { role: 'Primer secretario ejecutivo', name: 'Gonzalo García' },
      { role: 'Segundo secretario ejecutivo', name: 'Patricio Wong' },
    ],
  },
  {
    year: 1989,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'José Antonio Silva' },
      { role: 'Primer vicepresidente', name: 'Felipe Errázuriz' },
      { role: 'Segundo vicepresidente', name: 'Mauricio Silva' },
      { role: 'Secretario general', name: 'Mariela Vargas' },
      { role: 'Primer secretario ejecutivo', name: 'Soledad Correa' },
      { role: 'Segundo secretario ejecutivo', name: 'Pablo Muxica' },
    ],
  },
  {
    year: 1990,
    movement: '2B',
    members: [
      { role: 'Presidente', name: 'Claudio Orrego Larraín' },
      { role: 'Primer vicepresidente', name: 'Pablo Zapata' },
      { role: 'Segundo vicepresidente', name: 'Macarena González' },
      { role: 'Secretario general', name: 'Alberto Undurraga' },
      { role: 'Primer secretario ejecutivo', name: 'Eugenio Severín' },
      { role: 'Segundo secretario ejecutivo', name: 'Renato Bernasconi' },
    ],
  },
  {
    year: 1991,
    movement: '2B',
    members: [
      { role: 'Presidente', name: 'Clemente Pérez' },
      { role: 'Primer vicepresidente', name: 'Gonzalo Pumarino' },
      { role: 'Segundo vicepresidente', name: 'Loreto Muñoz' },
      { role: 'Secretario general', name: 'Carlos Foxley' },
      { role: 'Primer secretario ejecutivo', name: 'Marco Opazo' },
      { role: 'Segundo secretario ejecutivo', name: 'Gonzalo Mardones' },
    ],
  },
  {
    year: 1992,
    movement: '2B',
    members: [
      { role: 'Presidente', name: 'Alberto Undurraga' },
      { role: 'Primer vicepresidente', name: 'Fulvio Rossi' },
      { role: 'Segundo vicepresidente', name: 'Patricio Vilaplana' },
      { role: 'Secretario general', name: 'Sebastián Ortega' },
      { role: 'Primer secretario ejecutivo', name: 'Marcela Cornejo' },
      { role: 'Segundo secretario ejecutivo', name: 'Paulette Olhabé' },
    ],
  },
  {
    year: 1993,
    movement: '4N',
    members: [
      { role: 'Presidente', name: 'Fulvio Rossi' },
      { role: 'Primer vicepresidente', name: 'Valeria Zalaquett' },
      { role: 'Segundo vicepresidente', name: 'Mauricio Soto' },
      { role: 'Secretario general', name: 'Ricardo Calderón' },
      { role: 'Primer secretario ejecutivo', name: 'Luis Araneda' },
      { role: 'Segundo secretario ejecutivo', name: 'Andrés Spotorno' },
    ],
  },
  {
    year: 1994,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Alejandro San Francisco' },
      { role: 'Primer vicepresidente', name: 'Álvaro Cruzat' },
      { role: 'Segundo vicepresidente', name: 'Masami Yamamoto' },
      { role: 'Secretario general', name: 'Julio Poblete' },
      { role: 'Primer secretario ejecutivo', name: 'Catalina García-Huidobro' },
      { role: 'Segundo secretario ejecutivo', name: 'Alberto García' },
    ],
  },
  {
    year: 1995,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Álvaro Cruzat' },
      { role: 'Primer vicepresidente', name: 'Francisca Correa' },
      { role: 'Segundo vicepresidente', name: 'Matías Bascuñán' },
      { role: 'Secretario general', name: 'Claudio Osorio' },
      { role: 'Primer secretario ejecutivo', name: 'Thomas Leisewitz' },
      { role: 'Segundo secretario ejecutivo', name: 'Carolina Tapia' },
    ],
  },
  {
    year: 1996,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Francisca Correa' },
      { role: 'Primer vicepresidente', name: 'Matías Poblete' },
      { role: 'Segundo vicepresidente', name: 'Vicente Núñez' },
      { role: 'Secretario general', name: 'Fernando Gana' },
      { role: 'Primer secretario ejecutivo', name: 'Pía Ovalle' },
      { role: 'Segundo secretario ejecutivo', name: 'Felipe Kaiser' },
    ],
  },
  {
    year: 1997,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Thomas Leisewitz' },
      { role: 'Primer vicepresidente', name: 'Fernando Rojas' },
      { role: 'Segundo vicepresidente', name: 'Carolina Soto' },
      { role: 'Secretario general', name: 'Alejandro Arrau' },
      { role: 'Primer secretario ejecutivo', name: 'Cecilia Chuaqui' },
      { role: 'Segundo secretario ejecutivo', name: 'Felipe Wielandt' },
    ],
  },
  {
    year: 1998,
    movement: 'RU-97',
    members: [
      { role: 'Presidente', name: 'Álvaro Ramis' },
      { role: 'Primer vicepresidente', name: 'Carlos Insunza' },
      { role: 'Segundo vicepresidente', name: 'Viviana Castillo' },
      { role: 'Secretario general', name: 'Patricia Guerrero' },
      { role: 'Primer secretario ejecutivo', name: 'Felipe Espinoza' },
      { role: 'Segundo secretario ejecutivo', name: 'Paula Leal' },
    ],
  },
  {
    year: 1999,
    movement: 'K3',
    members: [
      { role: 'Presidente', name: 'Sebastián Zulueta' },
      { role: 'Primer vicepresidente', name: 'Iván Arcos' },
      { role: 'Segundo vicepresidente', name: 'Jaime Tohá' },
      { role: 'Secretario general', name: 'Magdalena Garretón' },
      { role: 'Primer secretario ejecutivo', name: 'Micah Ortúzar' },
      { role: 'Segundo secretario ejecutivo', name: 'Ignacio Ossa' },
    ],
  },
  {
    year: 2000,
    movement: 'K3',
    members: [
      { role: 'Presidente', name: 'Jorge Canals' },
      { role: 'Primer vicepresidente', name: 'Francisco Irarrázabal' },
      { role: 'Segundo vicepresidente', name: 'Claudio Valenzuela' },
      { role: 'Secretario general', name: 'Valentina Riffo' },
      { role: 'Primer secretario ejecutivo', name: 'Bernardo Valdés' },
      { role: 'Segundo secretario ejecutivo', name: 'Carolina Vidal' },
    ],
  },
  {
    year: 2001,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Alejandro Arrau' },
      { role: 'Primer vicepresidente', name: 'José Manuel Edwards' },
      { role: 'Segundo vicepresidente', name: 'Paulina Oyanedel' },
      { role: 'Secretario general', name: 'Sergio Vergara' },
      { role: 'Primer secretario ejecutivo', name: 'María Isabel Matas' },
      { role: 'Segundo secretario ejecutivo', name: 'Andrés Rivero' },
    ],
  },
  {
    year: 2002,
    movement: 'K3',
    members: [
      { role: 'Presidente', name: 'Enrique Álvarez' },
      { role: 'Primer vicepresidente', name: 'Pablo Filippi' },
      { role: 'Segundo vicepresidente', name: 'Sebastián Cepeda' },
      { role: 'Secretario general', name: 'Paulina Calfucoy' },
      { role: 'Primer secretario ejecutivo', name: 'Militza Vitali' },
      { role: 'Segundo secretario ejecutivo', name: 'Nicolás Mena' },
    ],
  },
  {
    year: 2003,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Jaime Bellolio' },
      { role: 'Primer vicepresidente', name: 'Fernando Herman' },
      { role: 'Segundo vicepresidente', name: 'María José Irarrázaval' },
      { role: 'Secretario general', name: 'Arturo Squella' },
      { role: 'Primer secretario ejecutivo', name: 'Sebastián Ravest' },
      { role: 'Segundo secretario ejecutivo', name: 'Francisca Cruz' },
    ],
  },
  {
    year: 2004,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Julio Pertuzé' },
      { role: 'Primer vicepresidente', name: 'Sebastián Ravest' },
      { role: 'Segundo vicepresidente', name: 'Isabel Widmer' },
      { role: 'Secretario general', name: 'Rafael Izquierdo' },
      { role: 'Primer secretario ejecutivo', name: 'Sebastián Figueroa' },
      { role: 'Segundo secretario ejecutivo', name: 'Daniela Peñaloza' },
    ],
  },
  {
    year: 2005,
    movement: 'U-05',
    members: [
      { role: 'Presidente', name: 'Rodrigo de la Calle' },
      { role: 'Primer vicepresidente', name: 'Andrés Bustamante' },
      { role: 'Segundo vicepresidente', name: 'Fernando Muñoz' },
      { role: 'Secretario general', name: 'Gonzalo Layseca' },
      { role: 'Primer secretario ejecutivo', name: 'Soledad González' },
      { role: 'Segundo secretario ejecutivo', name: 'Jenny Monsalve' },
    ],
  },
  {
    year: 2006,
    movement: 'OI',
    members: [
      { role: 'Presidente', name: 'Claudio Castro' },
      { role: 'Primer vicepresidente', name: 'Francisca Justiniano' },
      { role: 'Segundo vicepresidente', name: 'Ricardo Bahamondes' },
      { role: 'Secretario general', name: 'Pablo Vidal' },
      { role: 'Primer secretario ejecutivo', name: 'Rocío Andrade' },
      { role: 'Segundo secretario ejecutivo', name: 'Vladimir Glasinovic' },
    ],
  },
  {
    year: 2007,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Fernando Zavala' },
      { role: 'Primer vicepresidente', name: 'Alejandro Cajas' },
      { role: 'Segundo vicepresidente', name: 'Laura Thiele' },
      { role: 'Secretario general', name: 'Máximo Pavez' },
      { role: 'Primer secretario ejecutivo', name: 'Víctor Ortiz' },
      { role: 'Segundo secretario ejecutivo', name: 'Micaela Galán' },
    ],
  },
  {
    year: 2008,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Felipe Bettancourt' },
      { role: 'Primer vicepresidente', name: 'Gustavo Alcalde' },
      { role: 'Segundo vicepresidente', name: 'Carolina Samsing' },
      { role: 'Secretario general', name: 'Claudio Alvarado' },
      { role: 'Primer secretario ejecutivo', name: 'Gonzalo Hevia' },
      { role: 'Segundo secretario ejecutivo', name: 'Rosario Ugarte' },
    ],
  },
  {
    year: 2009,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Miguel Crispi' },
      { role: 'Primer vicepresidente', name: 'Jorge Leyton' },
      { role: 'Segundo vicepresidente', name: 'Lyssue Quiroga' },
      { role: 'Secretario general', name: 'Nicolás Valenzuela' },
      { role: 'Primer secretario ejecutivo', name: 'Francisco Pinochet' },
      { role: 'Segundo secretario ejecutivo', name: 'Martín Cáceres' },
    ],
  },
  {
    year: 2010,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Joaquín Walker' },
      { role: 'Primer vicepresidente', name: 'Giovanna Roa' },
      { role: 'Segundo vicepresidente', name: 'Julián Parra' },
      { role: 'Secretario general', name: 'Ignacio Saffirio' },
      { role: 'Primer secretario ejecutivo', name: 'Javiera Martínez' },
      { role: 'Segundo secretario ejecutivo', name: 'Santiago Rojas' },
    ],
  },
  {
    year: 2011,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Giorgio Jackson' },
      { role: 'Primer vicepresidente', name: 'Camila Carvallo' },
      { role: 'Segundo vicepresidente', name: 'Pedro Pablo Glatz' },
      { role: 'Secretario general', name: 'Sebastián Vielmas' },
      { role: 'Primer secretario ejecutivo', name: 'Fernando Reyes' },
      { role: 'Segundo secretario ejecutivo', name: 'Aintzane Lorca' },
    ],
  },
  {
    year: 2012,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Noam Titelman' },
      { role: 'Primer vicepresidente', name: 'Rodrigo Echecopar' },
      { role: 'Segundo vicepresidente', name: 'Francisco Fuenzalida' },
      { role: 'Secretario general', name: 'Valentina Latorre' },
      { role: 'Primer secretario ejecutivo', name: 'José Manuel Vidal' },
      { role: 'Segundo secretario ejecutivo', name: 'Emilia Malig' },
    ],
  },
  {
    year: 2013,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Diego Vela' },
      { role: 'Primer vicepresidente', name: 'Andrés Couble' },
      { role: 'Segundo vicepresidente', name: 'Francisca Vergara' },
      { role: 'Secretario general', name: 'Daniela Ramos' },
      { role: 'Primer secretario ejecutivo', name: 'José Ignacio Yáñez' },
      { role: 'Segundo secretario ejecutivo', name: 'Andrés Bartelsman' },
    ],
  },
  {
    year: 2014,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Naschla Aburman' },
      { role: 'Primer vicepresidente', name: 'Ignacio Oliva' },
      { role: 'Segundo vicepresidente', name: 'Fernanda Mansilla' },
      { role: 'Secretario general', name: 'Juan Pablo Palma' },
      { role: 'Primer secretario ejecutivo', name: 'María Ignacia Pinto' },
      { role: 'Segundo secretario ejecutivo', name: 'Ale Fernández' },
    ],
  },
  {
    year: 2015,
    movement: '1A',
    members: [
      { role: 'Presidente', name: 'Ricardo Sande' },
      { role: 'Primer vicepresidente', name: 'Juan Pablo Ossa' },
      { role: 'Segundo vicepresidente', name: 'Andrés Besa' },
      { role: 'Secretario general', name: 'Martín Baudet' },
      { role: 'Primer secretario ejecutivo', name: 'Trinidad Giesen' },
      { role: 'Segundo secretario ejecutivo', name: 'Antonia Mayo' },
    ],
  },
  {
    year: 2016,
    movement: 'Crecer',
    members: [
      { role: 'Presidente', name: 'Daniel Gedda' },
      { role: 'Primer vicepresidente', name: 'Carla Ljubetic' },
      { role: 'Segundo vicepresidente', name: 'Sebastián Jouannet' },
      { role: 'Secretario general', name: 'Luciano Santander' },
      { role: 'Primer secretario ejecutivo', name: 'Sebastián González' },
      { role: 'Segundo secretario ejecutivo', name: 'Loreto González' },
    ],
  },
  {
    year: 2017,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Sofía Barahona' },
      { role: 'Primer vicepresidente', name: 'Vicente Iglesias' },
      { role: 'Segundo vicepresidente', name: 'Francisca Belmar' },
      { role: 'Secretario general', name: 'Aldo Carrasco' },
      { role: 'Primer secretario ejecutivo', name: 'Carmen Freed' },
      { role: 'Segundo secretario ejecutivo', name: 'Ricardo Díaz' },
    ],
  },
  {
    year: 2018,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Josefina Canales' },
      { role: 'Primer vicepresidente', name: 'Francisco Morales' },
      { role: 'Segundo vicepresidente', name: 'Araceli Farías' },
      { role: 'Secretario general', name: 'Sebastián Winter' },
      { role: 'Primer secretario ejecutivo', name: 'Tomás Vial' },
      { role: 'Segundo secretario ejecutivo', name: 'Montserrat Toledo' },
    ],
  },
  {
    year: 2019,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Belén Larrondo' },
      { role: 'Primer vicepresidente', name: 'Roberto Puga' },
      { role: 'Segundo vicepresidente', name: 'Emilia Said' },
      { role: 'Secretario general', name: 'Ester Prado' },
      { role: 'Primer secretario ejecutivo', name: 'Manuel Rivera' },
      { role: 'Segundo secretario ejecutivo', name: 'Yerko Vrsalovic' },
    ],
  },
  {
    year: 2020,
    movement: 'Interina',
    members: [
      { role: 'Presidente', name: 'Amaranta Valdivieso' },
      { role: 'Primer vicepresidente', name: 'Ayleen Salinas' },
      { role: 'Segundo vicepresidente', name: 'José Antonio Subercaseux' },
      { role: 'Secretario general', name: 'Diego de la Barra' },
      { role: 'Secretario ejecutivo', name: 'Valentina Gacitúa' },
    ],
  },
  {
    year: 2021,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Ignacia Henríquez' },
      { role: 'Primer vicepresidente', name: 'Pablo Brito' },
      { role: 'Segundo vicepresidente', name: 'Isabel Aliste' },
      { role: 'Secretario general', name: 'José Luis Campino' },
      { role: 'Primer secretario ejecutivo', name: 'Magdalena Vitores' },
      { role: 'Segundo secretario ejecutivo', name: 'Vicente Quintero' },
    ],
  },
  {
    year: 2022,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Maite Estay' },
      { role: 'Primer vicepresidente', name: 'Rafael Medina' },
      { role: 'Segundo vicepresidente', name: 'Elisa Paúl' },
      { role: 'Secretario general', name: 'Paula Castillo' },
      { role: 'Primer secretario ejecutivo', name: 'Santiago Sandoval' },
      { role: 'Segundo secretario ejecutivo', name: 'José Tomás Labbé' },
    ],
  },
  {
    year: 2023,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Sabina Orellana' },
      { role: 'Primer vicepresidente', name: 'Tania Hinostroza' },
      { role: 'Segundo vicepresidente', name: 'Nicolás Valdés' },
      { role: 'Secretario general', name: 'Benjamín Pérez' },
      { role: 'Primer secretario ejecutivo', name: 'Tamara Gross' },
      { role: 'Segundo secretario ejecutivo', name: 'Diego Brieba' },
    ],
  },
  {
    year: 2024,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Catalina Jofré' },
      { role: 'Primer vicepresidente', name: 'Javier del Valle' },
      { role: 'Segundo vicepresidente', name: 'Trinidad Ortega' },
      { role: 'Secretario general', name: 'Manuel Stevens' },
      { role: 'Primer secretario ejecutivo', name: 'Benjamín Cañas' },
      { role: 'Segundo secretario ejecutivo', name: 'Daniela Laucirica' },
    ],
  },
  {
    year: 2025,
    movement: 'SDD',
    members: [
      { role: 'Presidente', name: 'Jean Bertrand Joublan' },
      { role: 'Primer vicepresidente', name: 'María Emilia Cifuentes' },
      { role: 'Segundo vicepresidente', name: 'Clemente Fernández' },
      { role: 'Secretario general', name: 'María Jesús Ebner' },
      { role: 'Primer secretario ejecutivo', name: 'Martín Medel' },
      { role: 'Segundo secretario ejecutivo', name: 'Carolina Mingo' },
    ],
  },
  {
    year: 2026,
    movement: 'NAU',
    members: [
      { role: 'Presidente', name: 'Martina Matus' },
      { role: 'Primer vicepresidente', name: 'Juan Agüero' },
      { role: 'Segundo vicepresidente', name: 'Elisa Horn' },
      { role: 'Secretario general', name: 'Antonia Rebolledo' },
      { role: 'Primer secretario ejecutivo', name: 'Arantzazu Larraguibel' },
      { role: 'Segundo secretario ejecutivo', name: 'Ethiel Barrientos' },
    ],
  },
  {
    year: 2027,
    movement: 'NAU',
    members: [
      { role: 'Presidenta', name: 'Florencia Yáñez' },
      { role: 'Primer vicepresidenta', name: 'Valentina Gaete' },
      { role: 'Segundo vicepresidente', name: 'Javier Castro' },
      { role: 'Secretaría general', name: 'Diego Inostroza' },
      { role: 'Primera secretaría ejecutiva', name: 'María Ignacia Serrano' },
      { role: 'Segunda secretaría ejecutiva', name: 'Martina Atala' },
    ],
  },
]
