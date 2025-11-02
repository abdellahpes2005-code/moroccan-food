export const upcomingMatches = [
  {
    id: 'match-1',
    competition: 'Premier League',
    date: '2025-01-12',
    time: '18:30',
    stadium: 'Etihad Stadium',
    city: 'Manchester, UK',
    homeTeam: {
      name: 'Manchester City',
      shortName: 'MCI',
      primaryColor: '#38bdf8',
    },
    awayTeam: {
      name: 'Arsenal',
      shortName: 'ARS',
      primaryColor: '#f87171',
    },
  },
  {
    id: 'match-2',
    competition: 'La Liga',
    date: '2025-01-14',
    time: '20:00',
    stadium: 'Estadio Santiago Bernabéu',
    city: 'Madrid, Spain',
    homeTeam: {
      name: 'Real Madrid',
      shortName: 'RMA',
      primaryColor: '#facc15',
    },
    awayTeam: {
      name: 'FC Barcelona',
      shortName: 'FCB',
      primaryColor: '#6366f1',
    },
  },
  {
    id: 'match-3',
    competition: 'Serie A',
    date: '2025-01-16',
    time: '19:45',
    stadium: 'San Siro',
    city: 'Milan, Italy',
    homeTeam: {
      name: 'Inter Milan',
      shortName: 'INT',
      primaryColor: '#0ea5e9',
    },
    awayTeam: {
      name: 'AC Milan',
      shortName: 'ACM',
      primaryColor: '#ef4444',
    },
  },
]

export const finishedMatches = [
  {
    id: 'match-4',
    competition: 'Champions League',
    date: '2024-12-08',
    stadium: 'Allianz Arena',
    scoreline: '2 - 1',
    homeTeam: {
      name: 'Bayern Munich',
      shortName: 'FCB',
      primaryColor: '#ef4444',
    },
    awayTeam: {
      name: 'Paris Saint-Germain',
      shortName: 'PSG',
      primaryColor: '#3b82f6',
    },
    stats: {
      possession: { home: 55, away: 45 },
      shots: { home: 16, away: 10 },
      shotsOnTarget: { home: 8, away: 4 },
      corners: { home: 7, away: 3 },
      fouls: { home: 12, away: 9 },
    },
    events: {
      goals: [
        { minute: 12, team: 'home', player: 'Harry Kane' },
        { minute: 41, team: 'away', player: 'Kylian Mbappé' },
        { minute: 78, team: 'home', player: 'Jamal Musiala' },
      ],
      cards: [
        { minute: 54, team: 'away', player: 'Achraf Hakimi', type: 'yellow' },
        { minute: 83, team: 'home', player: 'Joshua Kimmich', type: 'yellow' },
      ],
      substitutions: [
        { minute: 65, team: 'home', playerIn: 'Thomas Müller', playerOut: 'Leroy Sané' },
        { minute: 72, team: 'away', playerIn: 'Marco Asensio', playerOut: 'Ousmane Dembélé' },
      ],
    },
  },
  {
    id: 'match-5',
    competition: 'Premier League',
    date: '2024-12-10',
    stadium: 'Anfield',
    scoreline: '3 - 2',
    homeTeam: {
      name: 'Liverpool',
      shortName: 'LIV',
      primaryColor: '#dc2626',
    },
    awayTeam: {
      name: 'Tottenham Hotspur',
      shortName: 'TOT',
      primaryColor: '#0f172a',
    },
    stats: {
      possession: { home: 61, away: 39 },
      shots: { home: 19, away: 9 },
      shotsOnTarget: { home: 9, away: 4 },
      corners: { home: 6, away: 2 },
      fouls: { home: 14, away: 12 },
    },
    events: {
      goals: [
        { minute: 8, team: 'home', player: 'Mohamed Salah' },
        { minute: 33, team: 'home', player: 'Dominik Szoboszlai' },
        { minute: 48, team: 'away', player: 'Son Heung-min' },
        { minute: 69, team: 'home', player: 'Darwin Núñez' },
        { minute: 88, team: 'away', player: 'James Maddison' },
      ],
      cards: [
        { minute: 51, team: 'home', player: 'Virgil van Dijk', type: 'yellow' },
        { minute: 74, team: 'away', player: 'Cristian Romero', type: 'yellow' },
      ],
      substitutions: [
        { minute: 60, team: 'home', playerIn: 'Luis Díaz', playerOut: 'Cody Gakpo' },
        { minute: 67, team: 'away', playerIn: 'Richarlison', playerOut: 'Dejan Kulusevski' },
      ],
    },
  },
]

export const standings = [
  { position: 1, team: 'Manchester City', played: 18, won: 13, drawn: 3, lost: 2, points: 42 },
  { position: 2, team: 'Arsenal', played: 18, won: 12, drawn: 4, lost: 2, points: 40 },
  { position: 3, team: 'Liverpool', played: 18, won: 11, drawn: 5, lost: 2, points: 38 },
  { position: 4, team: 'Aston Villa', played: 18, won: 10, drawn: 4, lost: 4, points: 34 },
  { position: 5, team: 'Tottenham Hotspur', played: 18, won: 9, drawn: 4, lost: 5, points: 31 },
  { position: 6, team: 'Newcastle United', played: 18, won: 8, drawn: 3, lost: 7, points: 27 },
]

export const matchDetails = {
  'match-1': {
    referee: 'Michael Oliver',
    attendance: 52418,
    weather: '8°C, Clear Skies',
    lineups: {
      home: {
        formation: '4-3-3',
        coach: 'Pep Guardiola',
        players: [
          { number: 31, name: 'Ederson', role: 'GK', coordinates: { x: 50, y: 12 } },
          { number: 2, name: 'Kyle Walker', role: 'RB', coordinates: { x: 80, y: 32 } },
          { number: 25, name: 'Manuel Akanji', role: 'CB', coordinates: { x: 60, y: 35 } },
          { number: 3, name: 'Rúben Dias', role: 'CB', coordinates: { x: 40, y: 35 } },
          { number: 24, name: 'Josko Gvardiol', role: 'LB', coordinates: { x: 20, y: 32 } },
          { number: 16, name: 'Rodri', role: 'CDM', coordinates: { x: 50, y: 48 } },
          { number: 8, name: 'Mateo Kovačić', role: 'CM', coordinates: { x: 65, y: 60 } },
          { number: 17, name: 'Kevin De Bruyne', role: 'CM', coordinates: { x: 35, y: 60 } },
          { number: 20, name: 'Bernardo Silva', role: 'RW', coordinates: { x: 75, y: 74 } },
          { number: 9, name: 'Erling Haaland', role: 'ST', coordinates: { x: 50, y: 82 } },
          { number: 10, name: 'Jack Grealish', role: 'LW', coordinates: { x: 25, y: 74 } },
        ],
      },
      away: {
        formation: '4-3-3',
        coach: 'Mikel Arteta',
        players: [
          { number: 1, name: 'Aaron Ramsdale', role: 'GK', coordinates: { x: 50, y: 88 } },
          { number: 4, name: 'Ben White', role: 'RB', coordinates: { x: 78, y: 68 } },
          { number: 2, name: 'William Saliba', role: 'CB', coordinates: { x: 60, y: 65 } },
          { number: 6, name: 'Gabriel Magalhães', role: 'CB', coordinates: { x: 40, y: 65 } },
          { number: 35, name: 'Oleksandr Zinchenko', role: 'LB', coordinates: { x: 22, y: 68 } },
          { number: 5, name: 'Thomas Partey', role: 'CDM', coordinates: { x: 50, y: 52 } },
          { number: 8, name: 'Martin Ødegaard', role: 'CM', coordinates: { x: 65, y: 40 } },
          { number: 41, name: 'Declan Rice', role: 'CM', coordinates: { x: 35, y: 40 } },
          { number: 7, name: 'Bukayo Saka', role: 'RW', coordinates: { x: 78, y: 28 } },
          { number: 9, name: 'Gabriel Jesus', role: 'ST', coordinates: { x: 50, y: 20 } },
          { number: 11, name: 'Gabriel Martinelli', role: 'LW', coordinates: { x: 24, y: 28 } },
        ],
      },
    },
  },
  'match-2': {
    referee: 'José Luis Munuera',
    attendance: 77320,
    weather: '6°C, Light Rain',
    lineups: {
      home: {
        formation: '4-3-1-2',
        coach: 'Carlo Ancelotti',
        players: [
          { number: 13, name: 'Andriy Lunin', role: 'GK', coordinates: { x: 50, y: 12 } },
          { number: 2, name: 'Dani Carvajal', role: 'RB', coordinates: { x: 78, y: 32 } },
          { number: 22, name: 'Antonio Rüdiger', role: 'CB', coordinates: { x: 60, y: 35 } },
          { number: 6, name: 'Nacho Fernández', role: 'CB', coordinates: { x: 40, y: 35 } },
          { number: 23, name: 'Ferland Mendy', role: 'LB', coordinates: { x: 20, y: 32 } },
          { number: 12, name: 'Eduardo Camavinga', role: 'CM', coordinates: { x: 65, y: 52 } },
          { number: 8, name: 'Toni Kroos', role: 'CM', coordinates: { x: 35, y: 52 } },
          { number: 15, name: 'Federico Valverde', role: 'RM', coordinates: { x: 70, y: 68 } },
          { number: 5, name: 'Jude Bellingham', role: 'AM', coordinates: { x: 50, y: 68 } },
          { number: 7, name: 'Vinícius Júnior', role: 'ST', coordinates: { x: 30, y: 82 } },
          { number: 11, name: 'Rodrygo', role: 'ST', coordinates: { x: 70, y: 82 } },
        ],
      },
      away: {
        formation: '4-3-3',
        coach: 'Xavi Hernández',
        players: [
          { number: 1, name: 'Marc-André ter Stegen', role: 'GK', coordinates: { x: 50, y: 88 } },
          { number: 2, name: 'João Cancelo', role: 'RB', coordinates: { x: 78, y: 68 } },
          { number: 4, name: 'Ronald Araújo', role: 'CB', coordinates: { x: 60, y: 65 } },
          { number: 23, name: 'Jules Koundé', role: 'CB', coordinates: { x: 40, y: 65 } },
          { number: 3, name: 'Alejandro Balde', role: 'LB', coordinates: { x: 22, y: 68 } },
          { number: 30, name: 'Gavi', role: 'CM', coordinates: { x: 35, y: 52 } },
          { number: 21, name: 'Frenkie de Jong', role: 'CM', coordinates: { x: 50, y: 52 } },
          { number: 8, name: 'Pedri', role: 'CM', coordinates: { x: 65, y: 52 } },
          { number: 27, name: 'Lamine Yamal', role: 'RW', coordinates: { x: 78, y: 40 } },
          { number: 9, name: 'Robert Lewandowski', role: 'ST', coordinates: { x: 50, y: 20 } },
          { number: 7, name: 'João Félix', role: 'LW', coordinates: { x: 24, y: 40 } },
        ],
      },
    },
  },
  'match-3': {
    referee: 'Daniele Orsato',
    attendance: 74350,
    weather: '5°C, Clear',
    lineups: {
      home: {
        formation: '3-5-2',
        coach: 'Simone Inzaghi',
        players: [
          { number: 1, name: 'Yann Sommer', role: 'GK', coordinates: { x: 50, y: 12 } },
          { number: 15, name: 'Francesco Acerbi', role: 'CB', coordinates: { x: 35, y: 32 } },
          { number: 6, name: 'Stefan de Vrij', role: 'CB', coordinates: { x: 50, y: 32 } },
          { number: 95, name: 'Alessandro Bastoni', role: 'CB', coordinates: { x: 65, y: 32 } },
          { number: 36, name: 'Matteo Darmian', role: 'RWB', coordinates: { x: 78, y: 52 } },
          { number: 22, name: 'Henrikh Mkhitaryan', role: 'CM', coordinates: { x: 60, y: 60 } },
          { number: 20, name: 'Hakan Çalhanoğlu', role: 'CM', coordinates: { x: 50, y: 52 } },
          { number: 23, name: 'Nicolò Barella', role: 'CM', coordinates: { x: 40, y: 60 } },
          { number: 32, name: 'Federico Dimarco', role: 'LWB', coordinates: { x: 22, y: 52 } },
          { number: 10, name: 'Lautaro Martínez', role: 'ST', coordinates: { x: 40, y: 82 } },
          { number: 9, name: 'Marcus Thuram', role: 'ST', coordinates: { x: 60, y: 82 } },
        ],
      },
      away: {
        formation: '4-2-3-1',
        coach: 'Stefano Pioli',
        players: [
          { number: 16, name: 'Mike Maignan', role: 'GK', coordinates: { x: 50, y: 88 } },
          { number: 2, name: 'Davide Calabria', role: 'RB', coordinates: { x: 78, y: 68 } },
          { number: 28, name: 'Malick Thiaw', role: 'CB', coordinates: { x: 60, y: 65 } },
          { number: 23, name: 'Fikayo Tomori', role: 'CB', coordinates: { x: 40, y: 65 } },
          { number: 19, name: 'Theo Hernández', role: 'LB', coordinates: { x: 22, y: 68 } },
          { number: 14, name: 'Tijjani Reijnders', role: 'CM', coordinates: { x: 35, y: 52 } },
          { number: 33, name: 'Rade Krunić', role: 'CM', coordinates: { x: 65, y: 52 } },
          { number: 10, name: 'Rafael Leão', role: 'LW', coordinates: { x: 24, y: 40 } },
          { number: 32, name: 'Tommaso Pobega', role: 'AM', coordinates: { x: 50, y: 40 } },
          { number: 11, name: 'Christian Pulisic', role: 'RW', coordinates: { x: 78, y: 40 } },
          { number: 9, name: 'Olivier Giroud', role: 'ST', coordinates: { x: 50, y: 20 } },
        ],
      },
    },
  },
}

export const getMatchById = (id) =>
  upcomingMatches.find((match) => match.id === id) ||
  finishedMatches.find((match) => match.id === id)
