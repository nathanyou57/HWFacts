import { useEffect, useState } from 'react'
import './App.css'

const ACCESS_CODE = 'hwguest'

const milestones = [
  { year: '1900s', title: 'Harvard School for Boys', detail: 'Founded in 1900 in Hollywood with a focus on rigorous academics and character education.' },
  { year: '1937', title: 'Westlake School for Girls', detail: 'Established in Holmby Hills, emphasizing leadership and the liberal arts for young women.' },
  { year: '1980s', title: 'Growing reputations', detail: 'Both schools expand programs in arts, athletics, and college preparatory curriculum.' },
  { year: '1991', title: 'The merger', detail: 'Harvard and Westlake unite to form Harvard-Westlake School, becoming a leading independent coed day school.' },
  { year: '1990s', title: 'Two campuses', detail: 'Upper School moves to Coldwater Canyon in Studio City; Middle School anchored on North Faring Road in Holmby Hills.' },
  { year: '2000s', title: 'Academic distinction', detail: 'Enrollment grows to roughly 1,600 students with extensive AP and honors offerings.' },
  { year: '2010s', title: 'Facilities investment', detail: 'Athletic complex, arts spaces, and renovated classrooms reflect commitment to balanced excellence.' },
  { year: 'Today', title: 'Forward-looking', detail: 'Continues its mission to inspire purpose beyond self through scholarship, integrity, and service.' },
]

function App() {
  const [isAuthed, setIsAuthed] = useState(false)
  const [form, setForm] = useState({ email: '', code: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('hw-auth')
    if (saved === 'true') setIsAuthed(true)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const email = form.email.trim()
    const code = form.code.trim().toLowerCase()
    if (!email || !code) {
      setError('Enter an email and access code.')
      return
    }
    if (code === ACCESS_CODE) {
      setIsAuthed(true)
      localStorage.setItem('hw-auth', 'true')
      setError('')
    } else {
      setError('Invalid access code. Try "hwguest".')
    }
  }

  const handleSignOut = () => {
    setIsAuthed(false)
    localStorage.removeItem('hw-auth')
    setForm({ email: '', code: '' })
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero__text">
          <p className="eyebrow">Harvard-Westlake School</p>
          <h1>History of a Los Angeles Institution</h1>
          <p className="lede">
            From two single-sex schools in the early 20th century to a unified, nationally
            recognized college-preparatory community, Harvard-Westlake has evolved while
            holding fast to scholarship, integrity, and purpose beyond self.
          </p>
          <div className="hero__meta">
            <span>Founded: 1900 (Harvard), 1937 (Westlake)</span>
            <span>Merger: 1991</span>
            <span>Students: ~1,600</span>
          </div>
        </div>
        {isAuthed ? (
          <div className="hero__card">
            <h2>Signed in</h2>
            <p className="muted">You&apos;re viewing protected content as a guest.</p>
            <ul className="list">
              <li>Two campuses: Holmby Hills (7-9) and Studio City (10-12)</li>
              <li>Signature programs in debate, performing arts, STEM, and athletics</li>
              <li>Motto: Veritas, Fidelitas (Truth, Loyalty)</li>
            </ul>
            <button className="btn ghost" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
        ) : (
          <div className="hero__card auth-card">
            <h2>Sign in to explore</h2>
            <p className="muted">
              Use the guest access code to unlock the full history experience.
            </p>
            <form onSubmit={handleSubmit}>
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="field">
                <span>Access code</span>
                <input
                  type="password"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="Enter code (try hwguest)"
                  required
                />
              </label>
              {error && <div className="error">{error}</div>}
              <button className="btn" type="submit">
                Sign in
              </button>
              <p className="hint">Guest code: hwguest</p>
            </form>
          </div>
        )}
      </header>

      {isAuthed ? (
        <>
          <section className="section">
            <h2>Origins</h2>
            <p>
              Harvard School for Boys opened in 1900, serving a small cohort of students in
              Hollywood. Westlake School for Girls followed in 1937, offering a progressive
              education for young women in Holmby Hills. Both schools built reputations for
              rigorous academics, values-driven leadership, and deep engagement with Los Angeles
              culture.
            </p>
          </section>

          <section className="section section--grid">
            <div className="card">
              <h3>The 1991 merger</h3>
              <p>
                After decades of collaboration and shared values, the two schools merged in 1991
                to create Harvard-Westlake, one of the first large-scale independent coeducational
                day schools in Southern California.
              </p>
              <p>
                The merger brought together complementary strengths: Westlake&apos;s leadership
                development and arts programs with Harvard&apos;s emphasis on scholarship and
                athletics.
              </p>
            </div>
            <div className="card card--accent">
              <h3>Campuses</h3>
              <ul className="list">
                <li><strong>Middle School (grades 7-9):</strong> North Faring Road, Holmby Hills</li>
                <li><strong>Upper School (grades 10-12):</strong> Coldwater Canyon, Studio City</li>
                <li>Modern facilities for science, arts, athletics, and student life</li>
                <li>Focus on balancing intellectual challenge with wellbeing</li>
              </ul>
            </div>
          </section>

          <section className="section">
            <h2>Academic and co-curricular life</h2>
            <div className="pill-row">
              <span className="pill">Advanced STEM courses & research</span>
              <span className="pill">Humanities seminars & writing</span>
              <span className="pill">Performing & visual arts</span>
              <span className="pill">Debate & journalism</span>
              <span className="pill">Championship athletics</span>
              <span className="pill">Service learning</span>
            </div>
            <p>
              Harvard-Westlake prioritizes both depth and breadth, encouraging students to explore
              new fields while pursuing excellence in their passions. Advising, deans, and a robust
              support system help students navigate rigorous schedules with balance.
            </p>
          </section>

          <section className="section">
            <h2>Financial context</h2>
            <div className="card">
              <p>
                Federal Student Aid uses a composite financial responsibility score (from -1.0 to
                3.0) to monitor institutions that receive Title IV funds; a score of 1.5 or higher
                is considered financially responsible. While Harvard-Westlake is an independent
                secondary school and not governed by Title IV composite-score oversight, the school
                has historically invested in facilities and programs—echoing the financial
                stewardship standards highlighted in federal guidance.
              </p>
              <p className="cite">
                Source: U.S. Department of Education, Federal Student Aid—Financial Responsibility
                Composite Scores (<a href="https://studentaid.gov/data-center/school/composite-scores" target="_blank" rel="noreferrer">studentaid.gov/data-center/school/composite-scores</a>).
              </p>
            </div>
          </section>

          <section className="section">
            <h2>Milestones</h2>
            <div className="timeline">
              {milestones.map((item) => (
                <div key={item.year} className="timeline__item">
                  <div className="timeline__year">{item.year}</div>
                  <div>
                    <div className="timeline__title">{item.title}</div>
                    <p className="timeline__detail">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Traditions and culture</h2>
            <ul className="list">
              <li>Honor Code underpins academic integrity and community trust.</li>
              <li>Performing arts showcases, orchestra and jazz concerts, and theater seasons.</li>
              <li>Student-run publications like the Chronicle and yearbook El Molino.</li>
              <li>Rivalry games and league championships across CIF sports.</li>
              <li>Service partnerships throughout Los Angeles with an emphasis on impact.</li>
            </ul>
          </section>

          <section className="section section--grid">
            <div className="card">
              <h3>Notable alumni</h3>
              <p>
                Graduates span fields from entertainment and media to science, business, and public
                service, reflecting the school&apos;s wide-ranging opportunities.
              </p>
            </div>
            <div className="card card--accent">
              <h3>Learn more</h3>
              <ul className="list">
                <li><a href="https://www.hw.com" target="_blank" rel="noreferrer">Official school site</a></li>
                <li><a href="https://en.wikipedia.org/wiki/Harvard-Westlake_School" target="_blank" rel="noreferrer">Wikipedia overview</a></li>
                <li><a href="https://www.hw.com/about" target="_blank" rel="noreferrer">About & mission</a></li>
              </ul>
            </div>
          </section>
        </>
      ) : (
        <section className="section lockout">
          <h2>Content locked</h2>
          <p>
            Sign in with the guest access code to view the full historical timeline, campus
            details, traditions, and alumni highlights.
          </p>
          <ul className="list">
            <li>Use code <strong>hwguest</strong> to unlock.</li>
            <li>Your session stays active locally until you sign out.</li>
          </ul>
        </section>
      )}

      <footer className="footer">
        <p>Harvard-Westlake School — purpose beyond self.</p>
      </footer>
    </div>
  )
}

export default App
