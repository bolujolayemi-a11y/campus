import { useState } from 'react'
import { useTenant } from '../../hooks/useTenant'
import { useNoticeStore } from '../../store/noticeStore'
import { Button } from '../../components/ui/Button'
import type { Role } from '../../types'
import './NoticesPage.css'

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'student', label: 'Students' },
  { value: 'instructor', label: 'Instructors' },
  { value: 'admin', label: 'Admins' },
]

export function NoticesPage() {
  const { tenant } = useTenant()
  const { notices, addNotice, removeNotice } = useNoticeStore()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [roles, setRoles] = useState<Role[]>(['student', 'instructor', 'admin'])
  const [submitted, setSubmitted] = useState(false)

  const tenantNotices = notices.filter((n) => n.tenantId === tenant.id)

  function toggleRole(role: Role) {
    setRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !body.trim() || roles.length === 0) return
    addNotice({ tenantId: tenant.id, title, body, roles })
    setTitle('')
    setBody('')
    setRoles(['student', 'instructor', 'admin'])
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 2500)
  }

  return (
    <div className="stack">
      <header className="section-head">
        <p className="dashboard__eyebrow">Campus administration</p>
        <h1>Post a notice</h1>
        <p>
          Create a notice for {tenant.shortName}. It will appear in the notification
          centre for the selected roles.
        </p>
      </header>

      <form className="panel notices-form" onSubmit={handleSubmit}>
        <div className="notices-form__field">
          <label htmlFor="notice-title">Title</label>
          <input
            id="notice-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Library closes early Friday"
            required
          />
        </div>

        <div className="notices-form__field">
          <label htmlFor="notice-body">Message</label>
          <textarea
            id="notice-body"
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write the notice students, instructors, or admins should see…"
            required
          />
        </div>

        <fieldset className="notices-form__roles">
          <legend>Audience</legend>
          {ROLE_OPTIONS.map((option) => (
            <label key={option.value} className="notices-form__role">
              <input
                type="checkbox"
                checked={roles.includes(option.value)}
                onChange={() => toggleRole(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>

        <div className="row">
          <Button type="submit" disabled={!title.trim() || !body.trim() || roles.length === 0}>
            Publish notice
          </Button>
          {submitted ? <span className="muted">Notice published.</span> : null}
        </div>
      </form>

      <section className="panel">
        <h2>Custom notices for {tenant.shortName}</h2>
        {tenantNotices.length === 0 ? (
          <p className="muted">No custom notices yet.</p>
        ) : (
          <ul className="list-plain notices-list">
            {tenantNotices.map((notice) => (
              <li key={notice.id} className="notices-list__item">
                <div>
                  <strong>{notice.title}</strong>
                  <p className="muted">{notice.body}</p>
                  <span className="notices-list__roles">
                    {notice.roles.join(', ')}
                  </span>
                </div>
                <Button variant="ghost" onClick={() => removeNotice(notice.id)}>
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
