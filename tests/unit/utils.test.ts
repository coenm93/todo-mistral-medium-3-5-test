import { describe, it, expect } from 'vitest'
import { formatDate, clamp } from '@/lib/utils'

describe('formatDate', () => {
  it('formats a date in short month format', () => {
    const date = new Date('2026-04-04')
    const result = formatDate(date)

    expect(result).toBe('Apr 4, 2026')
  })
})

describe('clamp', () => {
  it('returns the value when within range', () => {
    expect(clamp(5, 0, 10)).toBe(5)
  })

  it('returns min when value is below range', () => {
    expect(clamp(-5, 0, 10)).toBe(0)
  })

  it('returns max when value is above range', () => {
    expect(clamp(15, 0, 10)).toBe(10)
  })

  it('handles equal min and max', () => {
    expect(clamp(5, 3, 3)).toBe(3)
  })
})
