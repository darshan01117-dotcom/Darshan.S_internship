import { AlertCircle, LoaderCircle, RefreshCw, Upload, UserRound, UserRoundPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import Api from '../Api.jsx'

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || error.message || fallback
}

function Students() {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [uploadingId, setUploadingId] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadStudents() {
      setIsLoading(true)
      setError('')
      try {
        const response = await Api.get('/students', { signal: controller.signal })
        if (!Array.isArray(response.data)) {
          throw new Error('The student service returned an unexpected response.')
        }
        setStudents(response.data)
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(loadError, 'Could not load students.'))
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadStudents()
    return () => controller.abort()
  }, [reloadKey])

  async function createStudent(event) {
    event.preventDefault()
    setFormError('')
    setNotice('')
    setIsCreating(true)

    try {
      const response = await Api.post('/students', {
        name: name.trim(),
        email: email.trim(),
      })
      setStudents((currentStudents) => [response.data, ...currentStudents])
      setName('')
      setEmail('')
      setNotice('Student added.')
    } catch (createError) {
      setFormError(getErrorMessage(createError, 'Could not add the student.'))
    } finally {
      setIsCreating(false)
    }
  }

  async function uploadAvatar(studentId, file) {
    if (!file) return

    setError('')
    setNotice('')
    setUploadingId(studentId)
    const formData = new FormData()
    formData.append('avatar', file)

    try {
      const response = await Api.post(`/students/${encodeURIComponent(studentId)}/avatar`, formData)
      setStudents((currentStudents) =>
        currentStudents.map((student) => student.id === studentId ? response.data : student),
      )
      setNotice('Avatar updated.')
    } catch (uploadError) {
      setError(getErrorMessage(uploadError, 'Could not upload the avatar.'))
    } finally {
      setUploadingId('')
    }
  }

  return (
    <section className="integration-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">BACKEND WORKSPACE</span>
          <h1>Students</h1>
          <p>Student records are saved by the backend.</p>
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

      <div className="integration-grid">
        <form className="integration-card student-form" onSubmit={createStudent}>
          <div className="integration-card-heading">
            <span className="overview-icon icon-purple"><UserRoundPlus size={19} /></span>
            <div>
              <h2>Add a student</h2>
              <p>Create a record in the student API.</p>
            </div>
          </div>
          <label className="form-field">
            <span>Name</span>
            <input
              autoComplete="name"
              maxLength={100}
              onChange={(event) => setName(event.target.value)}
              placeholder="Student name"
              required
              value={name}
            />
          </label>
          <label className="form-field">
            <span>Email</span>
            <input
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@example.com"
              required
              type="email"
              value={email}
            />
          </label>
          {formError && <p className="integration-error" role="alert">{formError}</p>}
          <button className="primary-link integration-submit" type="submit" disabled={isCreating}>
            {isCreating ? <LoaderCircle className="spin" size={16} /> : <UserRoundPlus size={16} />}
            {isCreating ? 'Saving…' : 'Add student'}
          </button>
        </form>

        <div className="integration-card student-list-card" aria-busy={isLoading}>
          <div className="integration-card-heading student-list-heading">
            <div>
              <h2>Student directory</h2>
              <p>{isLoading ? 'Loading records…' : `${students.length} students`}</p>
            </div>
          </div>
          {notice && <p className="integration-notice" role="status">{notice}</p>}
          {error ? (
            <div className="integration-state error-state" role="alert">
              <AlertCircle size={22} />
              <span>{error}</span>
              <button className="refresh-button" type="button" onClick={() => setReloadKey((key) => key + 1)}>
                Try again
              </button>
            </div>
          ) : isLoading ? (
            <div className="integration-state" role="status">
              <LoaderCircle className="spin" size={23} />
              <span>Connecting to the student API…</span>
            </div>
          ) : students.length === 0 ? (
            <div className="integration-state">
              <UserRound size={23} />
              <span>No students yet. Add the first student.</span>
            </div>
          ) : (
            <ul className="student-list">
              {students.map((student) => (
                <li className="student-row" key={student.id}>
                  {student.avatarUrl ? (
                    <img className="student-avatar" src={student.avatarUrl} alt="" />
                  ) : (
                    <span className="student-avatar student-avatar-placeholder" aria-hidden="true">
                      {student.name?.charAt(0)?.toUpperCase() || <UserRound size={18} />}
                    </span>
                  )}
                  <div className="student-details">
                    <strong>{student.name}</strong>
                    <span>{student.email}</span>
                  </div>
                  <label className="avatar-upload" aria-label={`Upload avatar for ${student.name}`}>
                    <Upload size={15} />
                    <span>{uploadingId === student.id ? 'Uploading…' : 'Avatar'}</span>
                    <input
                      accept="image/jpeg,image/png,image/webp"
                      disabled={uploadingId === student.id}
                      onChange={(event) => {
                        const file = event.target.files?.[0]
                        uploadAvatar(student.id, file)
                        event.target.value = ''
                      }}
                      type="file"
                    />
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

export default Students
