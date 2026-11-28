import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { Monitor, Sun, Moon } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClient';
import { logoutUser } from '../authSlice';

const filterOptions = {
  status: { all: 'All statuses', solved: 'Solved' },
  difficulty: { all: 'All difficulties', easy: 'Easy', medium: 'Medium', hard: 'Hard' },
  tag: { all: 'All topics', array: 'Array', linkedList: 'Linked list', graph: 'Graph', dp: 'DP' }
};

const themeKey = 'algonix.homepage.theme';
const themeOptions = [
  { value: 'system', label: 'Use device theme', Icon: Monitor },
  { value: 'light', label: 'Light mode', Icon: Sun },
  { value: 'dark', label: 'Dark mode', Icon: Moon }
];

function readTheme() {
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage can be disabled by the browser.
  }
  return 'system';
}

function Homepage() {
  const dispatch = useDispatch();
  const [theme, setTheme] = useState(readTheme);

  function changeTheme(event) {
    const nextTheme = event.target.value;
    setTheme(nextTheme);
    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The selection still applies for this visit.
    }
  }
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: 'all',
    tag: 'all',
    status: 'all' 
  });

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/getAllProblem');
        setProblems(data);
      } catch (error) {
        setLoadFailed(true);
        console.error('Error fetching problems:', error);
      }
    };

    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/problemSolvedByUser');
        setSolvedProblems(data);
      } catch (error) {
        console.error('Error fetching solved problems:', error);
      }
    };

    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]); // Clear solved problems on logout
  };

  const solvedIds = new Set(solvedProblems.map(problem => problem._id));
  const filteredProblems = problems?.filter(problem =>
    (filters.difficulty === 'all' || problem.difficulty === filters.difficulty) &&
    (filters.tag === 'all' || problem.tags === filters.tag) &&
    (filters.status === 'all' || solvedIds.has(problem._id))
  );

  return (
    <div className="practice" style={{ colorScheme: theme === 'system' ? 'light dark' : theme }}>
      <style>{homepageStyles}</style>
      <header className="practice-header">
        <nav className="practice-wrap flex items-center justify-between" aria-label="Main navigation">
          <NavLink className="practice-brand" to="/"><span aria-hidden="true">/&gt;</span>Algonix</NavLink>
          <fieldset className="practice-theme">
            <legend className="sr-only">Appearance</legend>
            {themeOptions.map(({ value, label, Icon }) => (
              <label key={value} title={label}>
                <input className="sr-only" type="radio" name="homepage-theme" value={value}
                  checked={theme === value} onChange={changeTheme} aria-label={label} />
                <Icon size={17} aria-hidden="true" />
              </label>
            ))}
          </fieldset>
          <details className="dropdown dropdown-end">
            <summary className="practice-profile">
              <span className="practice-avatar" aria-hidden="true">{user?.firstName?.[0]}</span>
              <span className="practice-account-name">{user?.firstName || 'Account'}</span>
              <svg className="practice-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                <path d="m3.5 6 4.5 4 4.5-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <ul className="practice-menu dropdown-content menu">
              {user?.role === 'admin' && <li><NavLink to="/admin">Admin</NavLink></li>}
              <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </details>
        </nav>
      </header>

      <main className="practice-wrap">
        <section className="practice-hero">
          <div className="relative z-10">
            <h1>Practice<br /><em>workspace.</em></h1>
            <p>Explore algorithm problems by topic and difficulty.</p>
            <a className="practice-action" href="#problem-library">Browse problems</a>
          </div>
          <div className="practice-bars" aria-hidden="true">
            {[34, 58, 45, 76, 60, 88, 100].map(height => (
              <i key={height} style={{ height: height + '%' }} />
            ))}
          </div>
        </section>

        <section id="problem-library" aria-labelledby="library-title">
          <div className="practice-heading">
            <h2 id="library-title">Problem library</h2>
            {problems && <span>{problems.length} total</span>}
          </div>
          <div className="practice-filters">
            {Object.entries(filterOptions).map(([key, options]) => (
              <label key={key}>
                {key === 'tag' ? 'Topic' : key}
                <select className="select" value={filters[key]}
                  onChange={event => setFilters({ ...filters, [key]: event.target.value })}>
                  {Object.entries(options).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div className="practice-list">
            {filteredProblems?.map(problem => (
              <NavLink className="practice-row" to={`/problem/${problem._id}`} key={problem._id}>
                <span className="practice-name">{problem.title}</span>
                <span className="practice-topic">{filterOptions.tag[problem.tags] || problem.tags}</span>
                <span className={`practice-level level-${problem.difficulty}`}>{problem.difficulty}</span>
                <span className="practice-status">{solvedIds.has(problem._id) && '✓ Solved'}</span>
              </NavLink>
            ))}
            {!filteredProblems?.length && (
              <p className="practice-empty" role="status">
                {problems ? (problems.length ? 'No problems match these filters.' : 'No problems available yet.')
                  : loadFailed ? 'Problem library could not load. Refresh to try again.' : 'Loading problems…'}
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

const homepageStyles = `
.practice {
  min-height: 100vh;
  padding-bottom: 4rem;
  background: light-dark(#f6f8f3, #101b16);
  color: light-dark(#172e25, #edf5ef);
  --surface: light-dark(white, #192922);
  font-family: Inter, system-ui, sans-serif;
}
.practice-wrap { width: min(72rem, 92%); margin-inline: auto; }
.practice-header { background: var(--surface); border-bottom: 1px solid light-dark(#dbe1d9, #33473b); }
.practice-header nav { min-height: 4.5rem; }
.practice-brand, .practice-profile { display: inline-flex; align-items: center; gap: .65rem; }
.practice-brand { font-size: 1.45rem; font-weight: 750; letter-spacing: -.06em; }
.practice-brand span, .practice-avatar { display: grid; place-items: center; width: 2rem; height: 2rem; }
.practice-brand span { background: #173d30; color: #cef49a; border-radius: .55rem; font: bold 1.1rem monospace; }
.practice-profile { cursor: pointer; font-weight: 600; }
.practice-theme { display: flex; padding: 3px; margin-inline: auto clamp(.5rem, 2vw, 1.5rem); border: 1px solid light-dark(#d4ded4, #40554a); border-radius: 2rem; background: light-dark(#f3f6f1, #101d17); }
.practice-theme label { position: relative; display: grid; place-items: center; width: 2.1rem; height: 2rem; cursor: pointer; border-radius: 2rem; color: light-dark(#52645a, #b4c7ba); }
.practice-theme label:hover { background: light-dark(#e0eadd, #283d31); }
.practice-theme label:has(:checked) { background: light-dark(#244a37, #c4eaa0); color: light-dark(white, #1b3724); }
.practice-theme label:has(:focus-visible) { outline: 2px solid currentColor; outline-offset: 2px; }
.practice-account-name { max-width: 12ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 34rem) { .practice-account-name { position: absolute; clip-path: inset(50%); } }
.practice-profile::-webkit-details-marker { display: none; }
.practice-chevron { display: block; flex: none; }
details[open] > .practice-profile .practice-chevron { transform: rotate(180deg); }
.practice-avatar { border-radius: 50%; background: light-dark(#e3eed9, #345440); }
.practice-menu { z-index: 5; width: 10rem; background: var(--surface); border: 1px solid light-dark(#ccd5ca, #415447); border-radius: .6rem; }
.practice-hero {
  isolation: isolate;
  overflow: hidden;
  position: relative;
  margin-block: 2rem 2.75rem;
  padding: clamp(1.75rem, 5vw, 4rem);
  border-radius: 1.3rem;
  background-color: #123c30;
  background-image: linear-gradient(90deg, #123c30 32%, transparent 72%),
    linear-gradient(#ffffff0c 1px, transparent 1px), linear-gradient(90deg, #ffffff0c 1px, transparent 1px);
  background-size: auto, 2rem 2rem, 2rem 2rem;
  color: #fff;
}
.practice-hero h1 { font-size: clamp(3rem, 6vw, 5rem); font-weight: 600; line-height: .98; letter-spacing: -.065em; }
.practice-hero em { color: #d0f59e; font-family: Georgia, serif; font-weight: normal; }
.practice-hero p { color: #deebe3; margin: 1.25rem 0; max-width: 25rem; }
.practice-action { display: inline-flex; padding: .7rem 1.15rem; background: #d0f59e; color: #173425; border-radius: .55rem; font-weight: 650; }
.practice-action:hover { background: #e1ffc1; }
.practice-bars { position: absolute; right: 6%; bottom: 15%; width: 35%; height: 65%; display: flex; align-items: flex-end; gap: 3%; transform: skewY(-10deg); }
.practice-bars i { flex: 1; background: linear-gradient(90deg, #7eb78a 76%, #538b6d 76%); border-top: .4rem solid #d7f7ad; }
.practice-bars i:nth-child(2n) { background: linear-gradient(90deg, #b9df93 76%, #83aa76 76%); }
.practice-heading { display: flex; align-items: baseline; gap: 1rem; margin-bottom: 1rem; }
.practice-heading h2 { font-size: clamp(1.65rem, 3vw, 2.2rem); font-weight: 650; letter-spacing: -.05em; }
.practice-heading span, .practice-topic { color: light-dark(#56675c, #b4c7ba); }
.practice-filters { display: flex; gap: .85rem; flex-wrap: wrap; padding-bottom: 1.25rem; }
.practice-filters label { display: grid; gap: .35rem; font-size: .875rem; font-weight: 600; text-transform: capitalize; }
.practice-filters select { width: 10rem; background-color: var(--surface); color: light-dark(#20372c, #e3efe7); border: 1px solid light-dark(#cbd5cc, #546c5c); border-radius: .55rem; font-size: 1rem; }
.practice-list { border: 1px solid light-dark(#d4ded4, #384c3e); border-radius: .85rem; background: var(--surface); }
.practice-row { display: grid; grid-template-columns: minmax(0, 1fr) 8rem 6rem 5rem; gap: 1rem; align-items: center; padding: 1.15rem 1.4rem; }
.practice-row + .practice-row { border-top: 1px solid light-dark(#e1e8de, #324438); }
.practice-row:hover .practice-name { text-decoration: underline; }
.practice-name { font-weight: 650; overflow-wrap: anywhere; }
.practice-level { justify-self: start; padding: .22rem .65rem; border-radius: 1rem; background: light-dark(#edf0ed, #37483e); font-weight: 600; font-size: .875rem; text-transform: capitalize; }
.level-easy { background: light-dark(#e2f1db, #284634); color: light-dark(#315b2b, #b7e8b2); }
.level-medium { background: light-dark(#fff0cb, #4c4024); color: light-dark(#794e08, #f5d991); }
.level-hard { background: light-dark(#fbe3df, #4d312f); color: light-dark(#963d34, #ffb9ac); }
.practice-status { font-size: .875rem; color: light-dark(#306643, #a5dcb4); }
.practice-empty { padding: 2.25rem 1rem; text-align: center; color: light-dark(#52645a, #b4c7ba); }
.practice :focus-visible { outline: 3px solid light-dark(#408460, #8dcc9f); outline-offset: 3px; }
@media (max-width: 45rem) {
  .practice-hero { margin-block: 1.25rem 2rem; }
  .practice-bars { width: 22%; right: 3%; height: 42%; bottom: auto; top: 12%; opacity: .7; }
  .practice-filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); }
  .practice-filters select { width: 100%; }
  .practice-row { grid-template-columns: 1fr auto; gap: .5rem; padding: 1rem; }
  .practice-topic { grid-row: 2; }
  .practice-status { text-align: right; }
}
@media (max-width: 26rem) { .practice-bars { display: none; } }
`;

export default Homepage;
