import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge } from '../Badge'

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Active</Badge>)
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('applies success variant styles', () => {
    render(<Badge variant="success">Success</Badge>)
    expect(screen.getByText('Success').className).toMatch(/bg-emerald-100/)
  })

  it('applies warning variant styles', () => {
    render(<Badge variant="warning">Warning</Badge>)
    expect(screen.getByText('Warning').className).toMatch(/bg-amber-100/)
  })

  it('applies danger variant styles', () => {
    render(<Badge variant="danger">Danger</Badge>)
    expect(screen.getByText('Danger').className).toMatch(/bg-red-100/)
  })

  it('applies info variant styles', () => {
    render(<Badge variant="info">Info</Badge>)
    expect(screen.getByText('Info').className).toMatch(/bg-blue-100/)
  })

  it('applies neutral variant by default', () => {
    render(<Badge>Neutral</Badge>)
    expect(screen.getByText('Neutral').className).toMatch(/bg-gray-100/)
  })

  it('renders dot indicator when dot=true', () => {
    const { container } = render(<Badge dot>Active</Badge>)
    // dot is a sibling span inside the badge
    const spans = container.querySelectorAll('span')
    expect(spans.length).toBeGreaterThan(1)
  })

  it('does not render dot when dot=false (default)', () => {
    const { container } = render(<Badge>Active</Badge>)
    // Only the outer span
    expect(container.querySelectorAll('span').length).toBe(1)
  })
})
