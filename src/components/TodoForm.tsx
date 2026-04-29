import { useState, useEffect, useRef, KeyboardEvent, ChangeEvent } from 'react'
import { useTodoStore } from '../stores/todoStore'

export function TodoForm() {
  const [inputValue, setInputValue] = useState('')
  const { addTodo, error, clearError } = useTodoStore()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (error) {
      inputRef.current?.focus()
    }
  }, [error])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    if (value.length > 200) {
      setInputValue(value.substring(0, 200))
    }
    if (error) {
      clearError()
    }
  }

  const handleSubmit = () => {
    if (addTodo(inputValue)) {
      setInputValue('')
      setTimeout(() => {
        inputRef.current?.focus()
      }, 0)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const isInvalid = !inputValue.trim()
  const charCount = inputValue.length

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit()
      }}
      className="mb-4"
    >
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label htmlFor="todo-input" className="block text-sm font-medium mb-1">
            Add a new task
          </label>
          <input
            ref={inputRef}
            id="todo-input"
            type="text"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            aria-label="Add a new task"
            aria-describedby={error ? 'todo-error' : undefined}
            className={`w-full px-3 py-2 border rounded-md ${
              error ? 'border-red-500' : 'border-gray-300'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
        </div>
        <button
          type="submit"
          disabled={isInvalid}
          aria-label="Add"
          className="min-w-[48px] min-h-[48px] px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
        >
          Add
        </button>
      </div>
      {charCount > 180 && (
        <div
          className="text-xs text-gray-500 mt-1 text-right"
          aria-live="polite"
        >
          {charCount}/200
        </div>
      )}
      {error && (
        <p
          id="todo-error"
          className="text-sm text-red-500 mt-1"
          role="alert"
        >
          {error}
        </p>
      )}
    </form>
  )
}
