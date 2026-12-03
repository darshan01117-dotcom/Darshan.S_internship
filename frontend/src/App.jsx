import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import './App.css'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
})

const emptyStudent = { name: '', email: '', age: '' }

function getErrorMessage(error) {
  return error.response?.data?.message || 'Something went wrong. Please try again.'
}

function App() {
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [students, setStudents] = useState([])
  const [studentForm, setStudentForm] = useState(emptyStudent)
  const [editingId, setEditingId] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const previewUrl = useRef('')
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const fileInput = useRef(null)

  async function loadStudents() {
    try {
      const { data } = await api.get('/students')
      setStudents(data)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }

  useEffect(() => {
    let active = true
    api.get('/auth/me')
      .then(({ data }) => {
        if (active) {
          setUser(data.user)
          return loadStudents()
        }
        return undefined
      })
      .catch((requestError) => {
        if (active && requestError.response?.status !== 401) {
          setError(getErrorMessage(requestError))
        }
      })
      .finally(() => {
        if (active) setAuthChecked(true)
      })
    return () => { active = false }
  }, [])

  useEffect(() => () => {
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
  }, [])

  function updateImage(file) {
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current = file ? URL.createObjectURL(file) : ''
    setSelectedImage(file)
    setImagePreview(previewUrl.current)
  }

  async function handleAuthSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    try {
      if (authMode === 'register') {
        await api.post('/auth/register', authForm)
      }
      const { data } = await api.post('/auth/login', {
        email: authForm.email,
        password: authForm.password,
      })
      setUser(data.user)
      setAuthForm({ name: '', email: '', password: '' })
      setNotice(authMode === 'register' ? 'Account created. You are now signed in.' : 'Welcome back.')
      await loadStudents()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  async function handleLogout() {
    setBusy(true)
    setError('')
    try {
      await api.post('/auth/logout')
      setUser(null)
      setStudents([])
      setNotice('You have been signed out.')
      setStudentForm(emptyStudent)
      setEditingId(null)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  async function handleStudentSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    const body = new FormData()
    body.set('name', studentForm.name)
    body.set('email', studentForm.email)
    body.set('age', studentForm.age)
    if (selectedImage) body.set('image', selectedImage)

    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, body)
        setNotice('Student details updated.')
      } else {
        await api.post('/students', body)
        setNotice('Student added.')
      }
      setStudentForm(emptyStudent)
      updateImage(null)
      setEditingId(null)
      if (fileInput.current) fileInput.current.value = ''
      await loadStudents()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  function startEditing(student) {
    setEditingId(student.id)
    setStudentForm({
      name: student.name,
      email: student.email || '',
      age: String(student.age),
    })
    updateImage(null)
    if (fileInput.current) fileInput.current.value = ''
    setError('')
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditing() {
    setEditingId(null)
    setStudentForm(emptyStudent)
    updateImage(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  async function deleteStudent(student) {
    if (!window.confirm(`Delete ${student.name}? This cannot be undone.`)) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await api.delete(`/students/${student.id}`)
      setNotice(`${student.name} was deleted.`)
      await loadStudents()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  const visibleStudents = students.filter((student) => (
    `${student.name} ${student.email}`.toLowerCase().includes(search.toLowerCase())
  ))

  if (!authChecked) {
    return <main className="loading-screen"><span className="spinner" />Checking your session…</main>
  }

  if (!user) {
    return (
      <main className="auth-page">
        <section className="auth-intro">
          <div className="brand"><span className="brand-mark">C</span> Campus<span className="brand-light">Board</span></div>
          <div className="intro-copy">
            <p className="eyebrow">STUDENT MANAGEMENT</p>
            <h1>Every student,<br />in one place.</h1>
            <p>Keep your student directory organized with a simple, secure workspace.</p>
          </div>
          <span className="intro-foot">A clearer view of your campus.</span>
        </section>

        <section className="auth-panel">
          <div className="auth-card">
            <p className="eyebrow">WELCOME</p>
            <h2>{authMode === 'login' ? 'Sign in to your account' : 'Create your account'}</h2>
            <p className="muted">{authMode === 'login' ? 'Enter your details to continue.' : 'Get started with your student directory.'}</p>
            {error && <div className="alert alert-error" role="alert">{error}</div>}
            {notice && <div className="alert alert-success" role="status">{notice}</div>}
            <form className="stack-form" onSubmit={handleAuthSubmit}>
              {authMode === 'register' && (
                <label>
                  Full name
                  <input
                    autoComplete="name"
                    maxLength="100"
                    required
                    value={authForm.name}
                    onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })}
                    placeholder="Your name"
                  />
                </label>
              )}
              <label>
                Email address
                <input
                  autoComplete="email"
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Password
                <input
                  autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                  type="password"
                  minLength="8"
                  maxLength="72"
                  required
                  value={authForm.password}
                  onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })}
                  placeholder="At least 8 characters"
                />
              </label>
              <button className="button button-primary button-wide" disabled={busy} type="submit">
                {busy ? 'Please wait…' : authMode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>
            <p className="switch-auth">
              {authMode === 'login' ? 'New here?' : 'Already have an account?'}
              {' '}
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login')
                  setError('')
                  setNotice('')
                }}
              >
                {authMode === 'login' ? 'Create an account' : 'Sign in'}
              </button>
            </p>
            <p className="role-note">New accounts receive the standard user role. Ask an administrator to grant elevated access.</p>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="CampusBoard home">
          <span className="brand-mark">C</span> Campus<span className="brand-light">Board</span>
        </a>
        <div className="account-area">
          <span className="account-avatar">{user.name?.charAt(0).toUpperCase()}</span>
          <span className="account-name">{user.name}<small>{user.role}</small></span>
          <button type="button" className="button button-quiet" onClick={handleLogout} disabled={busy}>Sign out</button>
        </div>
      </header>

      <section className="dashboard">
        <div className="page-heading">
          <div>
            <p className="eyebrow">DIRECTORY</p>
            <h1>Students</h1>
            <p className="muted">Manage student profiles and keep records up to date.</p>
          </div>
          <div className="directory-count"><strong>{students.length}</strong><span>students</span></div>
        </div>

        {error && <div className="alert alert-error" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="workspace-grid">
          <section className="panel editor-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{editingId ? 'UPDATE RECORD' : 'NEW RECORD'}</p>
                <h2>{editingId ? 'Edit student' : 'Add a student'}</h2>
              </div>
              {editingId && <button className="text-button" type="button" onClick={cancelEditing}>Cancel</button>}
            </div>
            <form className="student-form" onSubmit={handleStudentSubmit}>
              <label>
                Full name
                <input
                  maxLength="100"
                  required
                  value={studentForm.name}
                  onChange={(event) => setStudentForm({ ...studentForm, name: event.target.value })}
                  placeholder="e.g. Jordan Lee"
                />
              </label>
              <label>
                Email address <span className="optional">Optional</span>
                <input
                  type="email"
                  value={studentForm.email}
                  onChange={(event) => setStudentForm({ ...studentForm, email: event.target.value })}
                  placeholder="student@example.com"
                />
              </label>
              <div className="form-row">
                <label>
                  Age
                  <input
                    type="number"
                    min="1"
                    max="120"
                    required
                    value={studentForm.age}
                    onChange={(event) => setStudentForm({ ...studentForm, age: event.target.value })}
                    placeholder="e.g. 20"
                  />
                </label>
                <label>
                  Role
                  <span className="fixed-role">Student</span>
                </label>
              </div>
              <label>
                Profile image <span className="optional">JPEG, PNG or WebP · 5 MB max</span>
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => updateImage(event.target.files?.[0] || null)}
                />
              </label>
              {imagePreview && <img className="upload-preview" src={imagePreview} alt="Selected profile preview" />}
              <button className="button button-primary button-wide" disabled={busy} type="submit">
                {busy ? 'Saving…' : editingId ? 'Save changes' : 'Create student'}
              </button>
            </form>
          </section>

          <section className="directory-panel">
            <div className="directory-toolbar">
              <div>
                <h2>Student directory</h2>
                <p className="muted">{students.length === 1 ? '1 profile' : `${students.length} profiles`}</p>
              </div>
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  aria-label="Search students"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search students"
                />
              </label>
            </div>
            {visibleStudents.length ? (
              <div className="student-list">
                {visibleStudents.map((student) => (
                  <article className="student-card" key={student.id}>
                    {student.image
                      ? <img className="student-photo" src={student.image} alt={`${student.name}'s profile`} />
                      : <div className="student-photo photo-placeholder" aria-hidden="true">{student.name.charAt(0).toUpperCase()}</div>}
                    <div className="student-details">
                      <h3>{student.name}</h3>
                      <p>{student.email || 'No email provided'}</p>
                      <div className="student-tags"><span>{student.age} years</span><span>{student.role}</span></div>
                    </div>
                    <div className="student-actions">
                      <button type="button" className="button button-outline" onClick={() => startEditing(student)}>Edit</button>
                      <button type="button" className="button button-danger" disabled={busy} onClick={() => deleteStudent(student)}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon" aria-hidden="true">＋</div>
                <h3>{search ? 'No matching students' : 'Your directory is ready'}</h3>
                <p>{search ? 'Try another name or email.' : 'Add a student using the form to get started.'}</p>
              </div>
            )}
          </section>
        </div>

        {user.role === 'admin' && (
          <section className="admin-note">
            <span className="admin-dot" />
            Administrator access is active. Protected admin endpoints are available to this account.
            <a href={`${api.defaults.baseURL}/admin`} target="_blank" rel="noreferrer">Check admin access</a>
          </section>
        )}
      </section>
      <footer className="footer">CampusBoard <span>·</span> Student Management</footer>
    </main>
  )
}

export default App
