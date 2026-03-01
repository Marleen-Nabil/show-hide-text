import { useState } from 'react'


function App() {
  const [text, setText] = useState( );
  const sayHello = () => {
    setText ('Hello');
  }

  return (
<div className='flex justify-center m-4 gap-3'>
<div className='border-2 text-lg text-white border-rose-800 bg-blue-800'>Hello</div>
<button onClick={sayHello} className='border-2 text-lg text-white border-rose-800 bg-blue-800'>Say Hello</button>
</div>
  )
}

export default App
