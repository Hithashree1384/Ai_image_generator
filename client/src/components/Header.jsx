import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import {useNavigate} from 'react-router-dom'
 import {AppContext} from '../context/AppContext'

const Header = () => {
   const {user,setShowLogin}=useContext(AppContext)
   const navigate=useNavigate()

   const onClickHandler=()=>{
     if(user){
       navigate('/result')
     }else{
       setShowLogin(true)
     }
   }
  return (
    <div className='flex flex-col justify-center items-center text-center my-20'>
      <div className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border hover:scale-105 border-neutral-500 transition-all duration-700'> 
        <p>Transform ideas into visuals</p>
        <img src={assets.star_icon} alt="" />
        
      </div>
      <h1 className='text-4xl max-w-[300px] sm:text-5xl sm:max-w-[590px] mx-auto mt-10 text-center'> Turn your words into <span className='text-blue-600 font-bold'>art</span></h1>
      <p className='text-center max-w-xl mx-auto mt-5'>Turn ideas, thoughts, and prompts into compelling images instantly. Just write it down, and our AI instantly creates the image you imagined.</p>
      <button onClick={onClickHandler}className='sm:text-lg text-white bg-blue-600 w-auto mt-8 px-12 py-2 flex items-center gap-2 rounded-full'>Generate Image
      <img src={assets.star_group} className='h-6' alt="" /></button>
      <div className='flex flex-wrap justify-center mt-16 gap-3'>
  {Array(6)
    .fill('')
    .map((_, index) => (
      <img
        key={index}
        src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
        alt="" className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10'
        width={70}
      />
    ))}
</div>
<p className='mt-2 text-neutral-600'>Generated images </p>
</div>

  )
}

export default Header
