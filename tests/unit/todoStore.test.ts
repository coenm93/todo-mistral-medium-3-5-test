import { describe, it, expect, beforeEach } from 'vitest'
import { useTodoStore } from '@/stores/todoStore'

describe('todoStore', () => {
  beforeEach(() => {
    useTodoStore.setState({ todos: [], error: null })
  })

  describe('addTodo', () => {
    it('adds a todo with valid text', () => {
      const result = useTodoStore.getState().addTodo('Buy milk')

      expect(result).toBe(true)
      const state = useTodoStore.getState()
      expect(state.todos).toHaveLength(1)
      expect(state.todos[0]!.text).toBe('Buy milk')
      expect(state.todos[0]!.completed).toBe(false)
      expect(state.todos[0]!.id).toBeDefined()
    })

    it('adds todo to the beginning of the list', () => {
      useTodoStore.getState().addTodo('First task')
      useTodoStore.getState().addTodo('Second task')

      const state = useTodoStore.getState()
      expect(state.todos[0]!.text).toBe('Second task')
      expect(state.todos[1]!.text).toBe('First task')
    })

    it('rejects empty input', () => {
      const result = useTodoStore.getState().addTodo('')

      expect(result).toBe(false)
      const state = useTodoStore.getState()
      expect(state.error).toBe('Task cannot be empty')
      expect(state.todos).toHaveLength(0)
    })

    it('rejects whitespace-only input', () => {
      const result = useTodoStore.getState().addTodo('   ')

      expect(result).toBe(false)
      const state = useTodoStore.getState()
      expect(state.error).toBe('Task cannot be empty')
      expect(state.todos).toHaveLength(0)
    })

    it('truncates input over 200 characters', () => {
      const longText = 'a'.repeat(250)
      useTodoStore.getState().addTodo(longText)

      const state = useTodoStore.getState()
      expect(state.todos[0]!.text.length).toBe(200)
    })

    it('escapes special characters', () => {
      useTodoStore.getState().addTodo('<script>alert("xss")</script>')

      const state = useTodoStore.getState()
      expect(state.todos[0]!.text).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')
    })
  })

  describe('clearError', () => {
    it('clears the error state', () => {
      useTodoStore.setState({ error: 'Some error' })
      useTodoStore.getState().clearError()

      expect(useTodoStore.getState().error).toBeNull()
    })
  })

  describe('toggleTodo', () => {
    it('toggles todo completed status', () => {
      useTodoStore.getState().addTodo('Toggle test')
      const state1 = useTodoStore.getState()
      const id = state1.todos[0]!.id

      useTodoStore.getState().toggleTodo(id)

      const state2 = useTodoStore.getState()
      expect(state2.todos[0]!.completed).toBe(true)
    })

    it('toggles todo back to incomplete', () => {
      useTodoStore.getState().addTodo('Toggle test')
      const state1 = useTodoStore.getState()
      const id = state1.todos[0]!.id

      useTodoStore.getState().toggleTodo(id)
      useTodoStore.getState().toggleTodo(id)

      const state3 = useTodoStore.getState()
      expect(state3.todos[0]!.completed).toBe(false)
    })
  })

  describe('removeTodo', () => {
    it('removes a todo by id', () => {
      useTodoStore.getState().addTodo('Remove me')
      const state1 = useTodoStore.getState()
      const id = state1.todos[0]!.id

      useTodoStore.getState().removeTodo(id)

      const state2 = useTodoStore.getState()
      expect(state2.todos).toHaveLength(0)
    })

    it('does nothing for non-existent id', () => {
      useTodoStore.getState().addTodo('Keep me')
      useTodoStore.getState().removeTodo('non-existent')

      const state = useTodoStore.getState()
      expect(state.todos).toHaveLength(1)
    })
  })
})
