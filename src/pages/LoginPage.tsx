import { useEffect, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Panel } from '../components/common/Panel'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { authService } from '../services/authService'

interface QuickAccessProfile {
  username: string
  password: string
  role: string
  label: string
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [accounts, setAccounts] = useState<QuickAccessProfile[]>([])
  const [username, setUsername] = useState('nova')
  const [password, setPassword] = useState('premium12345')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  usePageTitle('Sign in')

  useEffect(() => {
    let active = true
    authService.getQuickAccessProfiles().then((data) => {
      if (active) {
        setAccounts(data)
      }
    })

    return () => {
      active = false
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await login({ username, password })
      const nextPath = (location.state as { from?: string } | null)?.from ?? routes.forum
      navigate(nextPath, { replace: true })
    } catch {
      setError('Invalid credentials. Use one of the quick access profiles.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-layout">
      <Panel eyebrow="Access" title="Sign in with ready-to-use member profiles">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field">
            <span>Username or email</span>
            <input onChange={(event) => setUsername(event.target.value)} value={username} />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              value={password}
            />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button className="button" disabled={submitting} type="submit">
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </Panel>

      <Panel eyebrow="Quick access" title="Instant role switching">
        <div className="list-stack">
          {accounts.map((account) => (
            <button
              className="account-switcher"
              key={account.username}
              onClick={() => {
                setUsername(account.username)
                setPassword(account.password)
              }}
              type="button"
            >
              <strong>{account.label}</strong>
              <span>
                {account.username} / {account.password}
              </span>
            </button>
          ))}
        </div>
      </Panel>
    </div>
  )
}
