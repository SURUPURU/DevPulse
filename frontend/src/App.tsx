import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Check,
  ChevronDown, CircleAlert, Clock3, Command, GitBranch, GitCommitHorizontal,
  GitPullRequest, Github, LayoutDashboard, ListTodo, Search, Settings2,
  ShieldCheck, Sparkles, Zap
} from 'lucide-react'

type Recommendation = {
  id: string; title: string; repo: string; kind: string; score: number;
  level: 'Critical' | 'High' | 'Medium'; age: string; reason: string;
  factors: { label: string; points: number }[]
}

const demoRecommendations: Recommendation[] = [
  { id: 'PR #142', title: 'Fix payment webhook retry handling', repo: 'checkout-service', kind: 'Pull request', score: 94, level: 'Critical', age: 'Waiting 2d 4h', reason: 'A failing workflow is blocking a change with a pending review.', factors: [{ label: 'CI failure', points: 35 }, { label: 'Review waiting', points: 25 }, { label: 'Age', points: 19 }, { label: 'Repository activity', points: 15 }] },
  { id: '#89', title: 'Resolve token refresh race condition', repo: 'auth-platform', kind: 'Issue', score: 82, level: 'High', age: 'Open 3 days', reason: 'A high-severity authentication issue has remained open while the repository is active.', factors: [{ label: 'Severity', points: 30 }, { label: 'Age', points: 22 }, { label: 'Repository activity', points: 18 }, { label: 'Labels', points: 12 }] },
  { id: 'PR #136', title: 'Add request tracing to worker jobs', repo: 'checkout-service', kind: 'Pull request', score: 71, level: 'High', age: 'Review requested 19h ago', reason: 'A teammate is waiting for review and the change has moderate delivery impact.', factors: [{ label: 'Review waiting', points: 28 }, { label: 'Age', points: 18 }, { label: 'Repository activity', points: 15 }, { label: 'Change size', points: 10 }] },
  { id: '#74', title: 'Document local development setup', repo: 'developer-portal', kind: 'Issue', score: 43, level: 'Medium', age: 'Open 6 days', reason: 'Useful maintenance work, but no urgent delivery or failure signal is present.', factors: [{ label: 'Age', points: 18 }, { label: 'Repository activity', points: 15 }, { label: 'Labels', points: 10 }] },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My priorities', icon: ListTodo, count: '4' },
  { label: 'Repositories', icon: GitBranch },
  { label: 'Activity', icon: Activity },
]

function App() {
  const [selected, setSelected] = useState('PR #142')
  const [query, setQuery] = useState('')
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking')
  const [filter, setFilter] = useState('All')
  const [showDetails, setShowDetails] = useState(true)

  useEffect(() => {
    fetch('/api/health')
      .then(r => { if (!r.ok) throw new Error('API unavailable'); return r.json() })
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'))
  }, [])

  const filtered = useMemo(() => demoRecommendations.filter(item =>
    (filter === 'All' || item.level === filter) &&
    (item.title + item.repo + item.id).toLowerCase().includes(query.toLowerCase())
  ), [filter, query])
  const active = demoRecommendations.find(item => item.id === selected) ?? demoRecommendations[0]

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Activity size={19} /></div><span>dev<span className="brand-accent">pulse</span></span><span className="beta">BETA</span></div>
      <div className="workspace-label">WORKSPACE</div>
      <button className="workspace-switch"><div className="workspace-avatar">SP</div><span><b>Personal workspace</b><small>Developer account</small></span><ChevronDown size={15} /></button>
      <div className="nav-label">WORKSPACE</div>
      <nav>{navItems.map(({ label, icon: Icon, count }) => <button key={label} className={label === 'Overview' ? 'nav-item active' : 'nav-item'}><Icon size={17}/><span>{label}</span>{count && <em>{count}</em>}</button>)}</nav>
      <div className="nav-label repo-label">CONNECTED REPOSITORIES <button aria-label="Add repository"><span>+</span></button></div>
      {['checkout-service', 'auth-platform', 'developer-portal'].map((r, i) => <button className="repo-item" key={r}><span className={'repo-dot dot-' + i}/>{r}</button>)}
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><Sparkles size={16}/></div><b>Make work feel clear.</b><p>DevPulse helps you focus on the next best action.</p><span>How it works <ArrowRight size={12}/></span></div>
        <button className="nav-item"><Settings2 size={17}/>Settings</button>
        <div className="profile"><div className="profile-avatar">SP</div><span><b>Suryansh Pahuja</b><small>Free workspace</small></span><ChevronDown size={15}/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <b>Overview</b></div><div className="top-actions"><div className={'api-pill ' + apiStatus}><span/>API {apiStatus === 'checking' ? 'checking' : apiStatus}</div><button className="icon-button" aria-label="Notifications"><Bell size={17}/><i/></button><div className="top-avatar">SP</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR DEVELOPER COMMAND CENTER</div><h1>Good afternoon, Suryansh <span>✦</span></h1><p className="subtitle">Here's what deserves your attention today.</p></div><button className="connect-button" onClick={() => alert('GitHub OAuth is the next integration milestone. This dashboard currently uses demo data.')}><Github size={17}/> Connect GitHub <ArrowUpRight size={15}/></button></div>
        <div className="demo-banner"><div><CircleAlert size={16}/><b>Preview workspace</b><span>These are sample activities to demonstrate DevPulse. Connect GitHub to see your own data.</span></div><span className="demo-tag">DEMO DATA</span></div>

        <section className="stats-grid">
          <Stat icon={<GitBranch size={17}/>} label="Repositories" value="12" note="Across your workspace" trend="+2 this month" />
          <Stat icon={<GitPullRequest size={17}/>} label="Open pull requests" value="08" note="3 need your review" trend="2 urgent" warn />
          <Stat icon={<ListTodo size={17}/>} label="Open issues" value="24" note="6 high priority" trend="4 new" />
          <Stat icon={<Zap size={17}/>} label="Failed workflows" value="02" note="Across 2 repositories" trend="Needs attention" warn />
        </section>

        <section className="section-heading"><div><div className="eyebrow">INTELLIGENCE LAYER</div><h2>Recommended next actions <span className="count-badge">4</span></h2><p>Ranked by urgency, impact and waiting time.</p></div><button className="text-button">View all priorities <ArrowRight size={14}/></button></section>
        <div className="dashboard-grid">
          <section className="panel priorities-panel">
            <div className="panel-toolbar"><div className="filter-tabs">{['All', 'Critical', 'High', 'Medium'].map(f => <button key={f} className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div><label className="search-box"><Search size={14}/><input placeholder="Search actions..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></label></div>
            <div className="recommendation-list">{filtered.map(item => <button key={item.id} className={'recommendation ' + (selected === item.id ? 'selected' : '')} onClick={() => { setSelected(item.id); setShowDetails(true) }}><div className="rec-icon">{item.kind === 'Pull request' ? <GitPullRequest size={17}/> : <ListTodo size={17}/>}</div><div className="rec-main"><div className="rec-meta"><span>{item.id}</span><span className="meta-dot">·</span><span>{item.repo}</span><span className={'priority-label ' + item.level.toLowerCase()}>{item.level}</span></div><b>{item.title}</b><small><Clock3 size={12}/>{item.age}</small></div><div className="score"><strong>{item.score}</strong><small>score</small></div><ArrowUpRight className="rec-arrow" size={16}/></button>)}
              {filtered.length === 0 && <div className="empty-state">No actions match this filter.</div>}
            </div>
            <div className="panel-footer"><span><ShieldCheck size={14}/> Explainable scoring · Updated just now</span><span>Sample data</span></div>
          </section>

          <section className="panel explanation-panel">
            <div className="explanation-head"><div><div className="eyebrow">WHY THIS MATTERS</div><h3>Priority breakdown</h3></div><button className="icon-button subtle" onClick={() => setShowDetails(!showDetails)} aria-label="Toggle explanation"><ChevronDown size={17}/></button></div>
            <div className="focus-card"><div className="focus-top"><span className="focus-icon"><Sparkles size={16}/></span><span className="priority-label critical">{active.level} priority</span></div><div className="focus-score"><strong>{active.score}</strong><span>/ 100</span><div className="score-track"><i style={{width: active.score + '%'}}/></div></div><h4>{active.title}</h4><p>{active.reason}</p></div>
            {showDetails && <><div className="factor-heading"><b>Contributing factors</b><span>POINTS</span></div><div className="factor-list">{active.factors.map(f => <div className="factor" key={f.label}><span>{f.label}</span><div className="factor-bar"><i style={{width: (f.points / 35 * 100) + '%'}}/></div><b>+{f.points}</b></div>)}</div><div className="explain-note"><ShieldCheck size={15}/><span><b>Transparent by design.</b> Every recommendation shows the signals behind its score. We don't hide the reasoning.</span></div></>}
            <button className="open-github" onClick={() => alert('GitHub links become available when live repository data is connected.')}>Open on GitHub <ArrowUpRight size={15}/></button>
          </section>
        </div>

        <section className="bottom-grid"><div className="panel activity-panel"><div className="panel-title"><div><div className="eyebrow">YOUR WORK</div><h3>Recent activity</h3></div><button className="text-button">Activity log <ArrowRight size={13}/></button></div><ActivityRow icon={<GitCommitHorizontal size={16}/>} title="Merged: improve checkout validation" repo="checkout-service" time="24 min ago" color="green"/><ActivityRow icon={<GitPullRequest size={16}/>} title="Review requested: add request tracing" repo="checkout-service" time="1 hour ago" color="purple"/><ActivityRow icon={<CircleAlert size={16}/>} title="Workflow failed: integration-tests" repo="auth-platform" time="2 hours ago" color="red"/></div><div className="panel health-panel"><div className="eyebrow">WORKSPACE PULSE</div><h3>Project health</h3><div className="health-score"><strong>78</strong><span>/ 100</span><span className="health-change"><ArrowUpRight size={13}/> 6.2%</span></div><div className="health-track"><i/></div><p>Good momentum. Resolve the failing workflow and pending reviews to keep delivery moving.</p><div className="health-legend"><span><i className="green-dot"/>Healthy</span><span><i className="yellow-dot"/>Needs attention</span></div></div></section>
        <footer className="footer"><span>© 2026 DevPulse</span><span>Built for focused developers <span className="footer-heart">♥</span></span><span><Command size={12}/> v0.1.0-preview</span></footer>
      </div>
    </main>
  </div>
}

function Stat({ icon, label, value, note, trend, warn = false }: { icon: React.ReactNode; label: string; value: string; note: string; trend: string; warn?: boolean }) {
  return <div className="stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className={warn ? 'stat-trend warning' : 'stat-trend'}>{warn ? <ArrowDownRight size={12}/> : <ArrowUpRight size={12}/>} {trend}</span></div><div className="stat-value">{value}</div><div className="stat-label">{label}</div><div className="stat-note">{note}</div></div>
}
function ActivityRow({ icon, title, repo, time, color }: { icon: React.ReactNode; title: string; repo: string; time: string; color: string }) {
  return <div className="activity-row"><span className={'activity-icon ' + color}>{icon}</span><span className="activity-copy"><b>{title}</b><small>{repo}</small></span><time>{time}</time></div>
}
export default App
