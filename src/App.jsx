import { useState } from 'react'

function App() {
  const [bgColor, setbgColor] = useState('black')

  return (
    <>
    <div className=' h-screen w-full ' style={{backgroundColor:bgColor}}>

    <div className=' flex justify-between bg-white w-300 m-auto  p-3 rounded-4xl '>
      <button onClick={()=>{setbgColor('red')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-red-600'>Red</button>
      <button onClick={()=>{setbgColor('green')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-green-600'>Green</button>
      <button onClick={()=>{setbgColor('blue')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-blue-600'>Blue</button>
      <button onClick={()=>{setbgColor('yellow')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-yellow-300'>Yellow</button>
      <button onClick={()=>{setbgColor('pink')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-pink-200'>Pink</button>
      <button onClick={()=>{setbgColor('purple')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-purple-700'>Purple</button>
      <button onClick={()=>{setbgColor('gray')}} className='py-2 px-8 gap-1 space-x-1.5 rounded-full  bg-gray-400'>Gray</button>
    </div>

    </div>
    </>
  )
}

export default App
