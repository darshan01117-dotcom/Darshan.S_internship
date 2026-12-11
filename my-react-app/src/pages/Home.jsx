import { ArrowRight, Check, Clock3, ListTodo } from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="home-page">
      <div className="welcome-card">
        <div className="welcome-copy">
          <span className="eyebrow">YOUR TASK SPACE</span>
          <h1>A little more focus.<br />A lot more done.</h1>
          <p>Welcome to your workspace. Keep track of what matters and make today count.</p>
          <Link className="primary-link" to="/tasks">
            Explore your tasks <ArrowRight size={17} />
          </Link>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="art-check"><Check size={43} strokeWidth={2.5} /></div>
          <div className="art-card art-card-top"><span className="art-mini-check"><Check size={11} /></span><span /></div>
          <div className="art-card art-card-bottom"><span className="art-mini-check"><Check size={11} /></span><span /></div>
        </div>
      </div>

      <div className="home-section-heading">
        <div>
          <span className="eyebrow">GET STARTED</span>
          <h2>Your workspace, at a glance</h2>
        </div>
      </div>
      <div className="overview-grid">
        <article className="overview-card">
          <span className="overview-icon icon-purple"><ListTodo size={19} /></span>
          <div><h3>One clear list</h3><p>See all your tasks together, in one place.</p></div>
        </article>
        <article className="overview-card">
          <span className="overview-icon icon-green"><Check size={19} /></span>
          <div><h3>Progress at a glance</h3><p>Completed and pending work is easy to spot.</p></div>
        </article>
        <article className="overview-card">
          <span className="overview-icon icon-amber"><Clock3 size={19} /></span>
          <div><h3>Ready when you are</h3><p>Your task list is just a click away.</p></div>
        </article>
      </div>
    </section>
  )
}

export default Home
