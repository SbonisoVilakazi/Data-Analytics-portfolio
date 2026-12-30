
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { LockKeyhole, BarChart3 } from 'lucide-react'
import { signInAdmin } from '../lib/auth'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signInAdmin(email.trim(), password)
      navigate('/admin')
    } catch {
      setError('Login failed. Check your email and password, and make sure your account has admin access.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080808] px-5 py-16 text-white">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-700 bg-neutral-900">
            <BarChart3 size={27} />
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">
            Admin Access
          </h1>

          <p className="mt-3 text-sm text-neutral-400">
            Sign in to manage your portfolio achievements.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-neutral-800 bg-[#101010] p-7 shadow-2xl"
        >
          <div className="mb-6 flex items-center gap-2 text-sm text-neutral-300">
            <LockKeyhole size={16} />
            Secure administrator login
          </div>

          <div className="mb-5">
            <label
              htmlFor="email"
              className="mb-2 block text-sm text-neutral-300"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your admin email"
              className="w-full rounded-lg border border-neutral-700 bg-[#080808] px-4 py-3 text-sm text-white outline-none transition focus:border-white"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="password"
              className="mb-2 block text-sm text-neutral-300"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-neutral-700 bg-[#080808] px-4 py-3 text-sm text-white outline-none transition focus:border-white"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="mb-5 rounded-lg border border-red-900 bg-red-950/30 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <p className="mt-6 text-center text-xs text-neutral-500">
            Restricted access. Administrator accounts only.
          </p>
        </form>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-7 block w-full text-center text-sm text-neutral-500 transition hover:text-white"
        >
          ← Return to portfolio
        </button>
      </div>
    </main>
  )
}

export default AdminLogin
