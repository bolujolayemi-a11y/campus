import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function AppShell() {
  return (
    <div className="app-shell">
      <div className="app-shell__top">
        <TopBar />
      </div>
      <aside className="app-shell__side">
        <Sidebar />
      </aside>
      <main className="app-shell__main">
        <Outlet />
      </main>
    </div>
  )
}
