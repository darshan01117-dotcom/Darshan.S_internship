import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { useTheme } from './useTheme.js'
import LegacyApp from './App.jsx'
import './Chat.css'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
})

const starterMessages = [
  { role: 'assistant', content: 'Hello! I am your AI assistant. What would you like to learn or create today?' }
]

function getErrorMessage(error) {
  return error.response?.data?.message || 'Unable to reach the chatbot. Please try again.'
}

export default function ChatApp() {
  const { theme, toggleTheme } = useTheme()
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [authError, setAuthError] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [activeView, setActiveView] = useState('chat')
  const [messages, setMessages] = useState(starterMessages)
  const [input, setInput] = useState('')
  const [chatError, setChatError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const chatEnd = useRef(null)

  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setAuthChecked(true))
  }, [])

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function handleAuthSubmit(event) {
    event.preventDefault()
    setAuthBusy(true)
    setAuthError('')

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
    } catch (error) {
      setAuthError(getErrorMessage(error))
    } finally {
      setAuthBusy(false)
    }
  }

  async function handleLogout() {
    await api.post('/auth/logout').catch(() => {})
    setUser(null)
    setActiveView('chat')
  }

  async function sendMessage(event) {
    event?.preventDefault()
    const message = input.trim()
    if (!message || loading) return

    setInput('')
    setChatError('')
    setMessages((current) => [...current, { role: 'user', content: message }])
    setLoading(true)

    try {
      const history = messages
        .filter((item) => item.role === 'user' || item.role === 'assistant')
        .slice(-10)
      const { data } = await api.post('/ai/chat', { message, history })
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }])
    } catch (error) {
      setChatError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  function clearChat() {
    setMessages(starterMessages)
    setChatError('')
  }

  if (!authChecked) {
    return <div className="chat-loading"><span className="chat-spinner" />Loading workspace…</div>
  }

  if (!user) {
    return (
      <main className="auth-shell">
        <section className="auth-brand">
          <div className="auth-logo"><span>AI</span><strong>Chat Assistant</strong></div>
          <div className="auth-brand-copy">
            <p>DAY 9 · GEMINI INTEGRATION</p>
            <h1>Ask anything.<br />Learn quickly.</h1>
            <span>Chat securely with a Gemini-powered assistant.</span>
          </div>
        </section>
        <section className="auth-form-panel">
          <button className="theme-button auth-theme" type="button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <div className="auth-card">
            <p className="auth-kicker">WELCOME</p>
            <h2>{authMode === 'login' ? 'Sign in to continue' : 'Create an account'}</h2>
            {authError && <div className="chat-alert">{authError}</div>}
            <form onSubmit={handleAuthSubmit} className="auth-form">
              {authMode === 'register' && (
                <label>Full name<input required maxLength="100" value={authForm.name} onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })} /></label>
              )}
              <label>Email address<input required type="email" value={authForm.email} onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })} /></label>
              <label>Password<input required type="password" minLength="8" maxLength="72" value={authForm.password} onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })} /></label>
              <button className="primary-button" disabled={authBusy} type="submit">{authBusy ? 'Please wait…' : authMode === 'login' ? 'Sign in' : 'Create account'}</button>
            </form>
            <button className="switch-button" type="button" onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError('') }}>
              {authMode === 'login' ? 'Create an account' : 'Sign in instead'}
            </button>
          </div>
        </section>
      </main>
    )
  }

  if (activeView === 'students') {
    return (
      <div className="chat-app-shell">
        <aside className={`chat-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <button className="sidebar-close" type="button" onClick={() => setSidebarOpen(false)}>×</button>
          <div className="assistant-mark"><span>AI</span><strong>Workspace</strong></div>
          <button className="new-chat-button" type="button" onClick={() => { setActiveView('chat'); setSidebarOpen(false) }}>＋ New chat</button>
          <button className="sidebar-link" type="button" onClick={() => setActiveView('chat')}>AI Chat</button>
          <button className="sidebar-link active" type="button">Student Manager</button>
          <div className="sidebar-bottom">
            <button className="theme-button" type="button" onClick={toggleTheme}>{theme === 'dark' ? '☀ Light' : '☾ Dark'}</button>
            <button className="sidebar-user" type="button" onClick={handleLogout}><span>{user.name?.charAt(0).toUpperCase()}</span><div><strong>{user.name}</strong><small>Sign out</small></div></button>
          </div>
        </aside>
        {sidebarOpen && <button className="sidebar-backdrop" type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} />}
        <main className="legacy-view"><LegacyApp /></main>
      </div>
    )
  }

  return (
    <div className="chat-app-shell">
      <aside className={`chat-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button className="sidebar-close" type="button" onClick={() => setSidebarOpen(false)}>×</button>
        <div className="assistant-mark"><span>AI</span><strong>Workspace</strong></div>
        <button className="new-chat-button" type="button" onClick={clearChat}>＋ New chat</button>
        <button className="sidebar-link active" type="button">AI Chat</button>
        <button className="sidebar-link" type="button" onClick={() => { setActiveView('students'); setSidebarOpen(false) }}>Student Manager</button>
        <div className="sidebar-bottom">
          <button className="theme-button" type="button" onClick={toggleTheme}>{theme === 'dark' ? '☀ Light mode' : '☾ Dark mode'}</button>
          <button className="sidebar-user" type="button" onClick={handleLogout}><span>{user.name?.charAt(0).toUpperCase()}</span><div><strong>{user.name}</strong><small>Sign out</small></div></button>
        </div>
      </aside>
      {sidebarOpen && <button className="sidebar-backdrop" type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} />}

      <main className="chat-main">
        <header className="chat-header">
          <button className="menu-button" type="button" onClick={() => setSidebarOpen(true)}>☰</button>
          <div><strong>Gemini Assistant</strong><span><i />Online</span></div>
          <button className="clear-button" type="button" onClick={clearChat}>Clear chat</button>
        </header>

        <section className="conversation" aria-live="polite">
          {messages.map((message, index) => (
            <article className={`message-row ${message.role}`} key={`${message.role}-${index}`}>
              <div className="message-avatar">{message.role === 'user' ? user.name?.charAt(0).toUpperCase() : 'AI'}</div>
              <div className="message-content">
                <strong>{message.role === 'user' ? 'You' : 'Gemini Assistant'}</strong>
                <p>{message.content}</p>
              </div>
            </article>
          ))}
          {loading && (
            <article className="message-row assistant">
              <div className="message-avatar">AI</div>
              <div className="message-content"><strong>Gemini Assistant</strong><div className="typing"><span /><span /><span /></div></div>
            </article>
          )}
          {chatError && <div className="chat-alert conversation-alert">{chatError}</div>}
          <div ref={chatEnd} />
        </section>

        <footer className="composer-wrap">
          <form className="composer" onSubmit={sendMessage}>
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) sendMessage(event)
              }}
              placeholder="Message Gemini..."
              maxLength="4000"
              rows="1"
              aria-label="Chat message"
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message">↑</button>
          </form>
          <p>Gemini can make mistakes. Check important information.</p>
        </footer>
      </main>
    </div>
  )
}
