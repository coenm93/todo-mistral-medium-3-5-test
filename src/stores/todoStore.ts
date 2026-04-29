import { create } from 'zustand'
import { generateId } from '../lib/utils'
import type { Todo } from '../types/todo'

const STORAGE_KEY = 'todos-v1'

function getLocalStorage(): Storage | null {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    return window.localStorage
  }
  return null
}

function loadTodosFromStorage(): Todo[] {
  try {
    const storage = getLocalStorage()
    if (storage) {
      const stored = storage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
    }
  } catch (error) {
    // Silently fail in test/SSR environments
  }
  return []
}

function saveTodosToStorage(todos: Todo[]): void {
  try {
    const storage = getLocalStorage()
    if (storage) {
      storage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  } catch (error) {
    // Silently fail in test/SSR environments
  }
}

function escapeText(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
  }
  return text.replace(/[&<>"']/g, (m) => map[m] as string)
}

interface TodoStore {
  todos: Todo[]
  error: string | null
  addTodo: (text: string) => boolean
  clearError: () => void
  removeTodo: (id: string) => void
  toggleTodo: (id: string) => void
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: loadTodosFromStorage(),
  error: null,

  clearError: () => {
    set({ error: null })
  },

  addTodo: (text: string) => {
    const trimmed = text.trim()

    if (!trimmed) {
      set({ error: 'Task cannot be empty' })
      return false
    }

    const escaped = escapeText(text.substring(0, 200))
    const now = Date.now()

    const newTodo: Todo = {
      id: generateId(),
      text: escaped,
      completed: false,
      createdAt: now,
      updatedAt: now,
    }

    const currentTodos = get().todos
    const updatedTodos = [newTodo, ...currentTodos]
    saveTodosToStorage(updatedTodos)
    set({ todos: updatedTodos, error: null })

    const event = new CustomEvent('todo:added', { detail: newTodo } as CustomEventInit)
    if (typeof window !== 'undefined') {
      window.dispatchEvent(event)
    }

    return true
  },

  removeTodo: (id: string) => {
    const updatedTodos = get().todos.filter((todo) => todo.id !== id)
    saveTodosToStorage(updatedTodos)
    set({ todos: updatedTodos })
  },

  toggleTodo: (id: string) => {
    const updatedTodos = get().todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed, updatedAt: Date.now() }
        : todo
    )
    saveTodosToStorage(updatedTodos)
    set({ todos: updatedTodos })
  },
}))
