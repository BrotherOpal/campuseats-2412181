import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router'
import ProtectedRoute from '../components/ProtectedRoute.jsx'

vi.mock('../hooks/useAuth.js', () => ({
  useAuth: vi.fn(),
}))

import { useAuth } from '../hooks/useAuth.js'

function renderWithRouter(initialEntry = '/checkout') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<p>Secret checkout</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProtectedRoute', () => {
  it('shows a loading message while auth state is loading', () => {
    useAuth.mockReturnValue({ user: null, loading: true })
    renderWithRouter()
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it('redirects to /login when signed out', () => {
    useAuth.mockReturnValue({ user: null, loading: false })
    renderWithRouter()
    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('renders child route when signed in', () => {
    useAuth.mockReturnValue({ user: { uid: 'u1' }, loading: false })
    renderWithRouter()
    expect(screen.getByText('Secret checkout')).toBeInTheDocument()
  })
})
