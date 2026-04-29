import { Page, Navbar, Block } from 'konsta/react'
import { TodoForm } from '../components/TodoForm'
import { TodoList } from '../components/TodoList'

export function HomePage() {
  return (
    <Page>
      <Navbar title="Todo App" />
      <Block strong inset className="p-4">
        <TodoForm />
        <TodoList />
      </Block>
    </Page>
  )
}
