import { describe, it, expect, beforeEach } from 'vitest'
import { useAppStore } from '@/stores/appStore'

describe('appStore', () => {
  beforeEach(() => {
    useAppStore.setState({ count: 0 })
  })

  it('starts with count at 0', () => {
    expect(useAppStore.getState().count).toBe(0)
  })

  it('increments count', () => {
    useAppStore.getState().increment()

    expect(useAppStore.getState().count).toBe(1)
  })

  it('decrements count', () => {
    useAppStore.setState({ count: 5 })
    useAppStore.getState().decrement()

    expect(useAppStore.getState().count).toBe(4)
  })

  it('resets count to 0', () => {
    useAppStore.setState({ count: 42 })
    useAppStore.getState().reset()

    expect(useAppStore.getState().count).toBe(0)
  })
})
