import React from 'react'
import { useForm } from 'react-hook-form'

const Form = ({handelsubmitform}) => {

  const {register,handleSubmit} = useForm()
  return (
    <div className='flex mt-5'>
      <form className='flex items-center gap-4 ' onSubmit={handleSubmit((data)=>{handelsubmitform(data)})}>
        <input {...register('name')} className='bg-white text-black rounded-md px-2 outline-none' type="name" placeholder='name' />
        <input {...register('email')} className='bg-white text-black rounded-md px-2 outline-none' type="email" placeholder='email' />
        <input {...register('image')} className='bg-white text-black rounded-md px-2 outline-none' type="url" placeholder='image' />
        <input className='px-2 bg-blue-500 rounded-full text-center' type="submit" />
      </form>
    </div>
  )
}

export default Form
