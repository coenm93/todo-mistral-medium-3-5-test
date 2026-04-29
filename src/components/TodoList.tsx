import { List } from 'konsta/react'
import { useTodoStore } from '../stores/todoStore'
import { TodoItem } from './TodoItem'

export function TodoList() {
  const { todos } = useTodoStore()

  if (todos.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8" role="status">
        No tasks yet. Add one above!
      </div>
    )
  }

  return (
    <List strong inset>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </List>
  )
}
