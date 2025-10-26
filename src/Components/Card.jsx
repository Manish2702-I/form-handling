import React from 'react'

const Card = ({value}) => {
  return (
    <div className='h-full w-40 bg-amber-300 rounded-md flex flex-col items-center'>
      <div className='h-13 w-13 rounded-full bg-amber-600 mt-2 overflow-hidden'>
        <img className='h-full w-full object-cover' src={value.image} alt="" />
      </div>
      <h1 className='text-sm font-semibold uppercase mt-1'>{value.name}</h1>
      <h2 className='text-xs mt-1.2'>{value.email}</h2>
      <h3 className='text-xs text-center mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. In, ratione!</h3>
      <button className='px-2 bg-blue-500 rounded-md mt-4 text-white'>Remove it</button>
    </div>
  )
}

export default Card
