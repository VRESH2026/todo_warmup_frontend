import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { clearToken } from './api'

export function Header() {
  function logout() {
    clearToken()
    window.location.assign('/login')
  }
  return (
    <header className="top">
      <Link to="/" className="logo sm" aria-label="Go to your lists">to<span>do.</span></Link>
      <nav aria-label="Main">
        <button className="btn ghost sm light" onClick={logout}>Log out</button>
      </nav>
    </header>
  )
}

export function Confirm({ title = "Are you sure?", text, onYes, onNo }) {
  const cancelRef = useRef(null)

  useEffect(() => {
    // 1. Focus Cancel when dialog opens
    cancelRef.current?.focus()

    // 2. Close on Escape
    const k = (e) => e.key === 'Escape' && onNo()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onNo])

  return (
    <div className="overlay" onClick={onNo}>
      <div
        className="card dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-text"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title">{title}</h2>
        <p id="confirm-text">{text}</p>
        <div className="actions">
          <button ref={cancelRef} className="btn" onClick={onNo}>Cancel</button>
          <button className="btn primary danger-fill" onClick={onYes}>Delete</button>
        </div>
      </div>
    </div>
  )
}
