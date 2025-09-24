import React from 'react'
import { stepsData } from '../assets/assets'

const Steps = () => {
  return (
    <div className='flex flex-col items-center justify-center my-32'>
      <h1 className='text-black-500 inline-flex text-xl sm-text-0xl font-bold text-center gap-2 bg-white px-28 py-3 rounded-full border hover:scale-105 border-neutral-400 transition-all duration-700'>How Ai image works</h1>
      <p className='text-lg text-gray-600 mb-8'> Transform text to images</p>
      <div className='space-y-4 w-100 max-w-'>
        {stepsData.map((item,index)=>(
          <div key={index} className='flex items-center gap-4 p-5 px-8 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg'>
            <img width={40} src={item.icon} alt="" />
            <h2 className='text-xl font-medium'>{item.title}</h2>
            <p className='text-black-500'>{item.description}</p>
          </div>
        ))}
      </div>
    </div>

  )
}

export default Steps
