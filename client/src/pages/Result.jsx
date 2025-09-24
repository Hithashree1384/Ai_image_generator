import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_2)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [ loading, setLoading ] = useState(false)
  const [input, setInput] = useState('')
  const {generateImage} =useContext(AppContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true)


    if (input) {
        const image=await generateImage(input)
        if(image){
        setIsImageLoaded(true)
        setImage(image)
        }
      
    }
    setLoading(false)
  }
  return (

    <form onSubmit={onSubmitHandler} className='flex flex-col min-h-[90vh] justify-center items-center'>
      <div>
        <div className='relative'>
          
            <img src={image} alt="" className='max-w-sm rounded' />
            <span className={`absolute bottom-0 left-0 h-1 bg-red-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`}></span>
          </div>
          <p className={!loading ? 'hidden' : ''}>Generating image......</p>
        </div>

        {!isImageLoaded &&
          <div className='flex w-full max-w-xl bg-neutral-200 text-black text-sm p-0.5 mt-10 rounded-full'>
            <input onChange={e => setInput(e.target.value)} value={input} type='text' placeholder='Describe your idea, and our AI will generate it!' className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder:color' />
            <button type='submit' className='bg-pink-700 px-10 sm:px-16 py-3 cursor-pointer active:scale-95 hover:bg-red-600 rounded-full'>Generate</button>
          </div>
        }
        {isImageLoaded &&
          <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
            <p onClick={() => { setIsImageLoaded(false) }} className='bg-blue-900 border border-zinc-900 text-white px-8 py-3 rounded-full cursor-pointer hover:bg-blue-600 active:scale-95 '>Generate Another</p>
            <a href={image} download className='bg-blue-900 px-10 py-3 rounded-full active:scale-95 cursor-pointer hover:bg-blue-600'>Download</a>
          </div>}



    </form>

  )
}

export default Result
