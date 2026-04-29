import { ListItem, Checkbox } from 'konsta/react'
import type { Todo } from '../types/todo'
import { useTodoStore } from '../stores/todoStore'

interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo } = useTodoStore()

  return (
    <ListItem
      title={todo.text}
      after={
        <Checkbox
          component="div"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          aria-label={`Mark as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
      }
      onClick={() => toggleTodo(todo.id)}
      className={`fade-in ${todo.completed ? 'opacity-50' : ''}`}
      style={{ transition: 'opacity 200ms ease-in' }}
    />
  )
}
