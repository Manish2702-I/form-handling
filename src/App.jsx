import React, { useState } from 'react'
import Cards from './Components/Cards'
import Form from './Components/Form'

const App = () => {
  const [users , setusers] = useState([])

  const handelsubmitform = (data)=>{
    setusers([...users , data])
  }
  return (
    <div className='flex flex-col bg-zinc-400 gap-3 w-full h-screen justify-center items-center p-5'>
      <Cards user={users}/>
      <Form handelsubmitform={handelsubmitform} />
    </div>
  )
}

export default App
