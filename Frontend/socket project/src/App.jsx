import { useState } from 'react'
import ChatApp from './components/Chat'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='flex justify-center items-center'>
      <ChatApp/>
    </div>
    </>
  )
}

export default App
