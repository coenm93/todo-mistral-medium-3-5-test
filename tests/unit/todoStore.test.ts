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

    it('removes a completed todo', () => {
      useTodoStore.getState().addTodo('Completed task')
      const state1 = useTodoStore.getState()
      const id = state1.todos[0]!.id
      useTodoStore.getState().toggleTodo(id)

      useTodoStore.getState().removeTodo(id)

      const state2 = useTodoStore.getState()
      expect(state2.todos).toHaveLength(0)
    })

    it('removes todo from beginning of list', () => {
      useTodoStore.getState().addTodo('First')
      useTodoStore.getState().addTodo('Second')
      const state1 = useTodoStore.getState()
      const firstId = state1.todos[1]!.id // First is at index 1 (most recent first)

      useTodoStore.getState().removeTodo(firstId)

      const state2 = useTodoStore.getState()
      expect(state2.todos).toHaveLength(1)
      expect(state2.todos[0]!.text).toBe('Second')
    })

    it('removes todo from middle of list', () => {
      useTodoStore.getState().addTodo('First')
      useTodoStore.getState().addTodo('Second')
      useTodoStore.getState().addTodo('Third')
      const state1 = useTodoStore.getState()
      const middleId = state1.todos[1]!.id

      useTodoStore.getState().removeTodo(middleId)

      const state2 = useTodoStore.getState()
      expect(state2.todos).toHaveLength(2)
      expect(state2.todos[0]!.text).toBe('Third')
      expect(state2.todos[1]!.text).toBe('First')
    })

    it('returns true when todo is removed', () => {
      useTodoStore.getState().addTodo('Remove me')
      const state1 = useTodoStore.getState()
      const id = state1.todos[0]!.id

      const result = useTodoStore.getState().removeTodo(id)

      expect(result).toBe(true)
    })

    it('returns false for non-existent id', () => {
      const result = useTodoStore.getState().removeTodo('non-existent')
      expect(result).toBe(false)
    })

    it('does not throw error for non-existent id', () => {
      expect(() => {
        useTodoStore.getState().removeTodo('non-existent-id')
      }).not.toThrow()
    })

    it('removes correct todo when multiple todos exist', () => {
      useTodoStore.getState().addTodo('Todo 1')
      useTodoStore.getState().addTodo('Todo 2')
      useTodoStore.getState().addTodo('Todo 3')
      const state1 = useTodoStore.getState()
      const todo2Id = state1.todos[1]!.id

      useTodoStore.getState().removeTodo(todo2Id)

      const state2 = useTodoStore.getState()
      expect(state2.todos).toHaveLength(2)
      expect(state2.todos.some(t => t.text === 'Todo 2')).toBe(false)
      expect(state2.todos.some(t => t.text === 'Todo 1')).toBe(true)
      expect(state2.todos.some(t => t.text === 'Todo 3')).toBe(true)
    })
  })
})
