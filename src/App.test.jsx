import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(cleanup)

describe('App', () => {
  it('renders the getting started content', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Get started' })).toBeTruthy()
    expect(screen.getByText(/Edit/)).toBeTruthy()
  })

  it('increments the counter when clicked', () => {
    render(<App />)

    const counter = screen.getByRole('button', { name: 'Count is 0' })
    fireEvent.click(counter)
    fireEvent.click(counter)

    expect(screen.getByRole('button', { name: 'Count is 2' })).toBeTruthy()
  })
})
