import { useState } from 'react'
import './App.css'
import TodoPage from './components/todo-page'

function App() {
  const [count, setCount] = useState(0)

  return (
 <TodoPage />
  )
}

export default App
