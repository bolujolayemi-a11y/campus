import { beforeEach, describe, expect, it } from 'vitest'
import { getNotificationsFor } from '../data/notifications'
import { useNoticeStore } from '../store/noticeStore'
import { useNotificationStore } from '../store/notificationStore'

describe('notifications', () => {
  beforeEach(() => {
    useNotificationStore.setState({ readIds: {} })
    useNoticeStore.setState({ notices: [] })
  })

  it('filters notices by tenant and role', () => {
    const nbStudent = getNotificationsFor('northbridge', 'student')
    const nbInstructor = getNotificationsFor('northbridge', 'instructor')
    const hbStudent = getNotificationsFor('harbor', 'student')

    expect(nbStudent.map((n) => n.id)).toEqual(['nb-n1', 'nb-n3'])
    expect(nbInstructor.map((n) => n.id)).toEqual(['nb-n1', 'nb-n2'])
    expect(hbStudent.map((n) => n.id)).toEqual(['hb-n1', 'hb-n2'])
    expect(nbStudent.every((n) => n.tenantId === 'northbridge')).toBe(true)
    expect(hbStudent.every((n) => n.tenantId === 'harbor')).toBe(true)
  })

  it('tracks read state per notification id', () => {
    const store = useNotificationStore.getState()
    store.markRead('nb-n1')
    expect(useNotificationStore.getState().isRead('nb-n1')).toBe(true)
    expect(useNotificationStore.getState().isRead('nb-n3')).toBe(false)

    store.markAllRead(['nb-n1', 'nb-n3'])
    expect(useNotificationStore.getState().isRead('nb-n3')).toBe(true)
  })

  it('stores admin-posted notices scoped to a tenant', () => {
    const { addNotice } = useNoticeStore.getState()
    addNotice({
      tenantId: 'northbridge',
      title: 'Midterm schedule',
      body: 'Midterm timetable is posted.',
      roles: ['student', 'instructor'],
    })
    addNotice({
      tenantId: 'harbor',
      title: 'Harbor only notice',
      body: 'Should not appear for Northbridge.',
      roles: ['student'],
    })

    const state = useNoticeStore.getState()
    expect(state.notices).toHaveLength(2)
    expect(state.notices.filter((n) => n.tenantId === 'northbridge')).toHaveLength(1)
    expect(state.notices.filter((n) => n.tenantId === 'harbor')).toHaveLength(1)
  })
})
