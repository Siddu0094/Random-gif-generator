import React, { useState } from 'react'
import Spinner from './Spinner'
import useGif from '../hooks/useGif'

const Tag = () => {
  const [tag, setTag] = useState('car')
  const { gif, fetchdata, loading } = useGif() // hook without initial tag
  const [disabled, setDisabled] = useState(false);

  // Called when Generate button is clicked
  const clickHandler = async () => {
    if (disabled) return; // prevent repeated clicks
    setDisabled(true);
    await fetchdata(tag); // pass the current tag to fetchdata
    setTimeout(() => setDisabled(false), 2000); // 2s cooldown
  };

  const changeHandler = (e) => {
    setTag(e.target.value);
  };

  return (
    <div className='w-1/3 bg-blue-500 rounded-lg border border-black flex flex-col items-center gap-y-4 mt-3 p-4 min-h-[450px]'>
      <h1 className='text-xl mt-1 underline uppercase font-semibold'>Random gif: {tag}</h1>

      {loading ? (
        <Spinner />
      ) : (
        <img 
          src={gif} 
          className='w-[180px] h-[150px] rounded-md object-contain' 
          alt="" 
        />
      )}

      <input 
        type="text" 
        className='w-10/12 font-bold rounded-lg outline-none text-center text-lg p-1 bg-white' 
        value={tag} 
        onChange={changeHandler}
      />

      <button 
        className='w-10/12 font-bold rounded-lg opacity-80 text-lg p-2 bg-white' 
        onClick={clickHandler} 
        disabled={disabled}
      >
        Generate
      </button>
    </div>
  )
}

export default Tag
