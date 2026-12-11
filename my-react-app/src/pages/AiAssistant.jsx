import { AlertCircle, LoaderCircle, Send, Sparkles } from 'lucide-react'
import { useState } from 'react'
import Api from '../Api.jsx'

function AiAssistant() {
  const [prompt, setPrompt] = useState('')
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  async function generateAnswer(event) {
    event.preventDefault()
    setError('')
    setAnswer('')
    setIsGenerating(true)

    try {
      const response = await Api.post('/ai/generate', { prompt: prompt.trim() })
      setAnswer(response.data.text)
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Could not generate a response.',
      )
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section className="integration-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">GEMINI</span>
          <h1>AI tools</h1>
          <p>Send a prompt to the backend and view the generated response.</p>
        </div>
      </div>

      <div className="integration-card ai-card">
        <div className="integration-card-heading">
          <span className="overview-icon icon-purple"><Sparkles size={19} /></span>
          <div>
            <h2>Text generation</h2>
            <p>Keep prompts under 4000 characters. Requests are rate-limited.</p>
          </div>
        </div>
        <form className="ai-form" onSubmit={generateAnswer}>
          <label className="form-field">
            <span>Prompt</span>
            <textarea
              maxLength={4000}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="What would you like help with?"
              required
              rows={6}
              value={prompt}
            />
          </label>
          <div className="ai-form-footer">
            <span>{prompt.length}/4000 characters</span>
            <button className="primary-link integration-submit" type="submit" disabled={isGenerating || !prompt.trim()}>
              {isGenerating ? <LoaderCircle className="spin" size={16} /> : <Send size={16} />}
              {isGenerating ? 'Generating…' : 'Generate'}
            </button>
          </div>
        </form>
        {error && (
          <div className="integration-error ai-error" role="alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
        {answer && (
          <section className="ai-answer" aria-live="polite">
            <h2>Response</h2>
            <p>{answer}</p>
          </section>
        )}
      </div>
    </section>
  )
}

export default AiAssistant
