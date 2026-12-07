import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LoginForm } from '../components/auth/LoginForm'
import { LandingPage } from '../pages/LandingPage'
import { useAuthStore } from '../store/authStore'

function CurrentPath() {
  const location = useLocation()
  return <output data-testid="current-path">{location.pathname}{location.search}</output>
}

describe('landing page interactions', () => {
  afterEach(() => {
    useAuthStore.setState({ user: null })
  })

  it('lets visitors explore campuses, open FAQs, and start the campus guide', () => {
    useAuthStore.setState({ user: null })

    render(
      <MemoryRouter initialEntries={['/']}>
        <LandingPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: /Explore Northbridge/ })).toHaveAttribute(
      'href',
      '/login?tenant=northbridge',
    )

    expect(
      screen.getByText(/Choose Northbridge University or Harbor Tech College/),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /How do I get into my campus space/ }))
    expect(
      screen.queryByText(/Choose Northbridge University or Harbor Tech College/),
    ).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Ask Campus Guide' }))
    fireEvent.click(screen.getByRole('button', { name: /Northbridge University/ }))
    expect(screen.getByLabelText('What are you looking for?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Change campus' })).toBeInTheDocument()
  })

  it('preselects the campus requested by the landing page', () => {
    render(
      <MemoryRouter initialEntries={['/login?tenant=harbor']}>
        <LoginForm />
      </MemoryRouter>,
    )

    expect(screen.getByLabelText(/Campus/)).toHaveValue('harbor')
    expect(screen.getByLabelText(/Sample user/)).toHaveValue('hb-student-1')
  })

  it('returns to the requested campus route after signing in', () => {
    useAuthStore.setState({ user: null })

    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/login',
            state: {
              from: {
                pathname: '/t/harbor/services/connect',
                search: '?source=guide',
                hash: '',
              },
            },
          },
        ]}
      >
        <LoginForm />
        <CurrentPath />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: /Enter campus portal/ }))
    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/t/harbor/services/connect?source=guide',
    )
  })
})
