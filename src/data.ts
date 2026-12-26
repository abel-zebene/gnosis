export type Stream = 'common' | 'natural' | 'social'
export type Grade = 9 | 10 | 11 | 12
export interface Book { id: string; grade: Grade; subject: string; stream: Stream; units: string[]; blurb: string; cover: string; pdfUrl: string }

export const PORTAL = 'https://elearn.moe.gov.et/'
export const GRADES: Grade[] = [9, 10, 11, 12]
export const photo = (n: string) => `${import.meta.env.BASE_URL}photos/${n}.jpg`

// Unit titles are indicative topics, NOT verified against the 2023 textbooks. Replace from the official books.
type Info = [blurb: string, cover: string, lower: string, upper: string]
const S: Record<string, Info> = {
  English: ['Reading, writing, grammar and speaking.', 'glowing-book', 'Reading skills|Grammar|Writing|Speaking and listening', 'Academic reading|Advanced grammar|Essay writing|Presentations'],
  Mathematics: ['Algebra, functions, geometry and data.', 'subject-stack', 'Sets and numbers|Equations and functions|Geometry|Statistics and probability', 'Functions|Matrices|Vectors|Calculus basics'],
  Physics: ['Motion, energy and the laws behind them.', 'notebook-stack', 'Measurement|Motion and forces|Work and energy|Electricity', 'Vectors|Dynamics|Electromagnetism|Waves and optics'],
  Chemistry: ['Matter, structure and reactions.', 'notebook-stack', 'Atomic structure|Periodic table|Chemical bonding|Reactions', 'Equilibrium|Acids and bases|Electrochemistry|Organic chemistry'],
  Biology: ['Living things, from cells to ecosystems.', 'medical-stack', 'Cells|Human biology|Genetics|Ecology', 'Biochemistry|Enzymes|Genetics|Evolution and ecology'],
  Geography: ['Land, climate and people.', 'map-book', 'Landforms|Climate|Natural resources|Population', 'Physical geography|Climate change|Development|Map skills'],
  History: ['Ethiopia, Africa and the world.', 'lamp-shelves', 'Study of history|Ancient civilisations|The Horn of Africa|World history', 'Historiography|Ethiopian states|Africa|The modern world'],
  'Citizenship Education': ['Rights, duties and public life.', 'quote-shelf', 'Democracy|Rule of law|Rights and duties|Ethics', ''],
  Economics: ['Choices, markets and development.', 'library-aisle', 'Basic concepts|Demand and supply|Production|Money and banking', 'Consumer behaviour|Market structures|National income|Development'],
  'Information Technology': ['Computers, software, networks and code.', 'library-aisle', 'Computer systems|Applications|Networks|Programming basics', 'Databases|Web design|Programming|Information security'],
  'Health and Physical Education': ['Fitness, health and sport.', 'workbooks', 'Physical fitness|Health|Athletics|Team sports', ''],
  Agriculture: ['Crops, livestock and resource care.', 'workbooks', '', 'Crop production|Animal production|Natural resources|Agribusiness'],
}
const LOWER = ['English','Mathematics','Physics','Chemistry','Biology','Geography','History','Citizenship Education','Economics','Information Technology','Health and Physical Education']
export const NATURAL = ['Mathematics','Physics','Chemistry','Biology','Agriculture','English','Information Technology']
export const SOCIAL = ['Mathematics','Economics','Geography','History','English','Information Technology']

export const books: Book[] = GRADES.flatMap((grade) => {
  const upper = grade > 10
  return (upper ? [...new Set([...NATURAL, ...SOCIAL])] : LOWER).map((subject): Book => {
    const [blurb, cover, lower, higher] = S[subject]!
    const n = NATURAL.includes(subject), s = SOCIAL.includes(subject)
    return {
      id: `g${grade}-${subject.toLowerCase().replaceAll(' ', '-')}`, grade, subject, blurb,
      stream: !upper || (n && s) ? 'common' : n ? 'natural' : 'social',
      units: (upper ? higher : lower).split('|'),
      cover: photo(grade === 11 && subject === 'Mathematics' ? 'math-11' : cover),
      pdfUrl: PORTAL, // replace only with a real official PDF URL
    }
  })
})
export const streamLabel: Record<Stream, string> = { common: 'Common', natural: 'Natural science', social: 'Social science' }
