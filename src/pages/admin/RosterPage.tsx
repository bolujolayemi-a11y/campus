import { getUsersByTenant } from '../../data/users'
import { useTenant } from '../../hooks/useTenant'

export function RosterPage() {
  const { tenant } = useTenant()
  const roster = getUsersByTenant(tenant.id)

  return (
    <div className="stack">
      <header className="section-head">
        <h1>Roster</h1>
        <p>Admin-only directory for {tenant.name}.</p>
      </header>
      <table className="roster-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {roster.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
