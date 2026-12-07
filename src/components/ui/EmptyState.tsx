import type { ReactNode } from 'react'
import './EmptyState.css'

export function EmptyState({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {children ? <p className="muted">{children}</p> : null}
    </div>
  )
}
