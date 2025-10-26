import React from 'react'
import Card from '../Components/Card'

const Cards = ({user}) => {
  return (
    <div className='w-full h-60 p-4 bg-zinc-600 flex items-center gap-3 overflow-auto rounded-md'>
    {user.map((item , index)=><Card value={item} key={index} />)}
    </div>
  )
}

export default Cards
