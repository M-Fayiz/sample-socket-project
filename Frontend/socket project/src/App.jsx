import { useState } from 'react'
import ChatApp from './components/Chat'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ChatApp/>
    </>
  )
}

export default App
