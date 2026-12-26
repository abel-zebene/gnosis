import { BookOpen, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { books, GRADES, NATURAL, SOCIAL, PORTAL, photo, streamLabel, type Book } from './data'
import { Shelf } from './ui'

const gallery = [
  ['quote-shelf','Dark bookshelf with a quote about reading'], ['math-11','Ethiopian Grade 11 Mathematics textbook cover'],
  ['medical-stack','Tall stack of Class XI medical study books'], ['lamp-shelves','Lamp over antique bookshelves'],
  ['notebook-stack','Stack of Big Fat Notebooks'], ['subject-stack','Colourful stack of subject textbooks'],
  ['library-aisle','Long library aisle'], ['workbooks','Ethiopian high-school workbooks on a table'],
  ['map-book','Book cover showing a map of Ethiopia'],
] as const
const spine = ['bg-crimson','bg-green','bg-ink','bg-wood']
const onColor = 'text-on-dark [[data-theme=dark]_&]:text-bg'

export function Home() {
  return (<>
    <section className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="font-semibold text-crimson">Ethiopian academic</p>
        <h1>Gnosis</h1>
        <p className="mt-4 max-w-prose text-xl">Gnosis is Greek for knowledge. This is a shelf for Ministry of Education student textbooks, Grades 9 to 12, new curriculum.</p>
      </div>
      <img src={photo('glowing-book')} alt="Open book with glowing letters rising from its pages" className="max-h-[28rem] w-full rounded-lg object-cover" />
    </section>
    <h2>Choose your grade</h2>
    <ul className="grid grid-cols-2 gap-3 border-b-12 border-wood md:grid-cols-4">
      {GRADES.map((g, i) => <li key={g}><Link to={`/grade/${g}`} className={`flex h-44 flex-col justify-end rounded-t-md border-x-8 border-gold p-4 ${onColor} ${spine[i]}`}><span className="font-display text-5xl">{g}</span><span>Grade {g}</span></Link></li>)}
    </ul>
    <section className="mt-10 rounded-lg border border-line bg-surface p-6">
      <h2 className="mt-0!">How the shelf works</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Pick a grade. Grades 11 and 12 split into natural and social science.</li>
        <li>Open a subject to see its topic list.</li>
        <li>Open the official file on the Ministry portal, or try reading it here.</li>
      </ol>
    </section>
    <h2>From the library</h2>
    <ul className="columns-2 gap-3 md:columns-3">
      {gallery.map(([n, alt]) => <li key={n} className="mb-3"><img src={photo(n)} alt={alt} loading="lazy" className="w-full rounded-md" /></li>)}
    </ul>
  </>)
}

export function NotFound() {
  return <><h1>Page not found</h1><p className="my-4">That grade, book or page is not on the shelf.</p><Link to="/" className="btn">Go to the home page</Link></>
}

export function GradePage() {
  const { grade: raw } = useParams()
  const [params, setParams] = useSearchParams()
  const grade = GRADES.find((g) => String(g) === raw)
  if (!grade) return <NotFound />
  const social = params.get('stream') === 'social'
  const subjects = social ? SOCIAL : NATURAL
  const items = books.filter((b) => b.grade === grade && (grade < 11 || subjects.includes(b.subject)))
  return (<>
    <h1>Grade {grade}</h1>
    {grade > 10 && <div role="group" aria-label="Stream" className="mt-4 flex flex-wrap gap-2">
      <button className="btn" aria-pressed={!social} onClick={() => setParams({}, { replace: true })}>Natural science</button>
      <button className="btn" aria-pressed={social} onClick={() => setParams({ stream: 'social' }, { replace: true })}>Social science</button>
    </div>}
    <div className="mt-8"><Shelf items={items} /></div>
  </>)
}

export function BookPage() {
  const { id } = useParams()
  const book = books.find((b) => b.id === id)
  return book ? <BookView key={book.id} book={book} /> : <NotFound />
}

function BookView({ book }: { book: Book }) {
  const [reading, setReading] = useState(false)
  return (<>
    <div className="grid gap-8 md:grid-cols-[18rem_1fr]">
      <img src={book.cover} alt="" className="w-full max-w-72 rounded-r-lg shadow-xl" />
      <div>
        <h1>{book.subject}, Grade {book.grade}</h1>
        <p className="mt-2 font-semibold text-crimson">{streamLabel[book.stream]} stream</p>
        <p className="mt-2">{book.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className={`btn bg-green ${onColor}`} href={book.pdfUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} />Open official PDF</a>
          <button className="btn" aria-expanded={reading} onClick={() => setReading(!reading)}><BookOpen size={18} />Read here</button>
        </div>
        {book.pdfUrl === PORTAL && <p className="mt-2 text-muted">This opens the official portal. Find the book there.</p>}
        <h2>Units</h2>
        <p className="text-muted">Indicative topics, not yet checked against the official textbook.</p>
        <ol className="mt-2 list-decimal pl-5">{book.units.map((u) => <li key={u}>{u}</li>)}</ol>
      </div>
    </div>
    {reading && <section className="mt-8">
      <p className="mb-2">Some portals block embedding. If the frame stays blank, use “Open official PDF”.</p>
      <iframe src={book.pdfUrl} title={`${book.subject} Grade ${book.grade} on the official site`} className="h-[75vh] w-full rounded-md border border-line bg-surface" />
    </section>}
  </>)
}

export function SearchPage() {
  const q = (useSearchParams()[0].get('q') ?? '').trim()
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  const results = terms.length ? books.filter((b) => {
    const text = [b.subject, ...b.units].join(' ').toLowerCase()
    return terms.every((t) => t === 'grade' || (/^\d+$/.test(t) ? Number(t) === b.grade : text.includes(t)))
  }) : []
  return (<>
    <h1>Search</h1>
    <p className="my-4" role="status">{!terms.length ? 'Type a subject, grade or unit title in the search box.' : results.length ? `${results.length} ${results.length === 1 ? 'book matches' : 'books match'} “${q}”.` : `No books match “${q}”. Try a subject such as Biology, or a grade such as 11.`}</p>
    <Shelf items={results} />
  </>)
}
