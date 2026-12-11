import { AlertCircle, CheckCircle2, Circle, ListTodo, LoaderCircle, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { TASKS_API_URL } from '../config.js'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTasks() {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetch(TASKS_API_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Could not load tasks (HTTP ${response.status}).`)
        }

        const data = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('The task service returned an unexpected response.')
        }
        setTasks(data)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Something went wrong while loading tasks.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchTasks()
    return () => controller.abort()
  }, [reloadKey])

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  return (
    <section className="tasks-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h1>Tasks</h1>
          <p>Everything on your list, all in one place.</p>
        </div>
        <button
          className="refresh-button"
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
          disabled={isLoading}
        >
          <RefreshCw size={15} className={isLoading ? 'spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="task-stats" aria-live="polite">
        <div className="stat-card">
          <span className="stat-icon stat-purple"><Circle size={17} /></span>
          <div><span className="stat-label">Total tasks</span><strong>{isLoading ? '—' : tasks.length}</strong></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-green"><CheckCircle2 size={17} /></span>
          <div><span className="stat-label">Completed</span><strong>{isLoading ? '—' : completedCount}</strong></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-amber"><Circle size={17} /></span>
          <div><span className="stat-label">Pending</span><strong>{isLoading ? '—' : pendingCount}</strong></div>
        </div>
      </div>

      <div className="table-card" aria-busy={isLoading}>
        <div className="table-heading">
          <div><h2>All tasks</h2><p>Your task list and current progress</p></div>
          {!isLoading && !error && <span className="result-count">{tasks.length} items</span>}
        </div>

        {isLoading ? (
          <div className="state-message" role="status">
            <LoaderCircle className="spin state-icon" size={25} />
            <strong>Loading your tasks</strong>
            <span>Getting the latest list for you…</span>
          </div>
        ) : error ? (
          <div className="state-message error-state" role="alert">
            <AlertCircle className="state-icon" size={25} />
            <strong>We couldn’t load your tasks</strong>
            <span>{error}</span>
            <button className="primary-link retry-button" type="button" onClick={() => setReloadKey((key) => key + 1)}>
              Try again <RefreshCw size={15} />
            </button>
          </div>
        ) : tasks.length === 0 ? (
          <div className="state-message">
            <ListTodo className="state-icon" size={25} />
            <strong>No tasks found</strong>
            <span>Your task list is empty right now.</span>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="tasks-table">
              <caption className="visually-hidden">Tasks with their ID, title, and completion status</caption>
              <thead>
                <tr><th scope="col">ID</th><th scope="col">TASK TITLE</th><th scope="col">STATUS</th></tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td className="task-id">{task.id}</td>
                    <td className="task-title">{task.title}</td>
                    <td>
                      <span className={`status-badge ${task.completed ? 'status-completed' : 'status-pending'}`}>
                        <span className="status-dot" />
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default Tasks
