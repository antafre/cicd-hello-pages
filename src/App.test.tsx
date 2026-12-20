import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders title', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /hello pages/i })).toBeInTheDocument()
  })

  it('renders about section', () => {
    render(<App />)
    expect(screen.getByText(/О проекте/i)).toBeInTheDocument()
  })
})
