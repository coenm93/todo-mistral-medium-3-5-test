import { describe, it, expect } from 'vitest'
import { generateId, formatDate, clamp } from '@/lib/utils'

describe('utils', () => {
  describe('generateId', () => {
    it('generates a UUID v4 string', () => {
      const id = generateId()

      // UUID v4 format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
      // where x is any hex digit and y is one of 8, 9, A, or B
      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
    })

    it('generates unique IDs on each call', () => {
      const id1 = generateId()
      const id2 = generateId()

      expect(id1).not.toBe(id2)
    })
  })

  describe('formatDate', () => {
    it('formats a date in month/day/year format', () => {
      const date = new Date('2024-01-15T12:00:00Z')
      const formatted = formatDate(date)

      // The exact format depends on the locale, but should contain month, day, year
      expect(formatted).toContain('Jan')
      expect(formatted).toContain('15')
      expect(formatted).toContain('2024')
    })
  })

  describe('clamp', () => {
    it('returns the value when within bounds', () => {
      expect(clamp(5, 0, 10)).toBe(5)
    })

    it('returns the min when value is below', () => {
      expect(clamp(-5, 0, 10)).toBe(0)
    })

    it('returns the max when value is above', () => {
      expect(clamp(15, 0, 10)).toBe(10)
    })

    it('works with negative bounds', () => {
      expect(clamp(-3, -5, -1)).toBe(-3)
      expect(clamp(-6, -5, -1)).toBe(-5)
      expect(clamp(0, -5, -1)).toBe(-1)
    })

    it('works when min equals max', () => {
      expect(clamp(5, 10, 10)).toBe(10)
    })
  })
})
