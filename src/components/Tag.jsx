import React, { useState } from 'react'
import Spinner from './Spinner'
import useGif from '../hooks/useGif'

const Tag = () => {
  const[tag,settag]=useState('car')
  const{gif,fetchdata,loading}=useGif(tag)
  const [disabled, setDisabled] = useState(false);

const clickHandler = async () => {
  if (disabled) return; // ignore repeated clicks
  setDisabled(true);
  await fetchdata(); // your API call
  setTimeout(() => setDisabled(false), 2000); // 2s cooldown
};
  
  function changehandler(e){
    settag(e.target.value)
  }
  
  return (

    <div className='w-1/3  h-[300px] bg-blue-500 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[3px]'>

      <h1 className='text-xl mt-[5px] underline uppercase font-semibold'> Random gif  {tag}</h1>
      {loading?<Spinner/>:<img src={gif} className='w-[150px] h-[100px] rounded-md object-cover' alt="" />}
      <input type="text" className='w-10/12  font-bold mb-[2px] rounded-lg  outline-none text-center  text-lg p-1   bg-white' value={tag} onChange={changehandler}/>
     <button className='w-10/12 font-bold mb-[5px] rounded-lg opacity-60 text-lg p-1   bg-white' onClick={clickHandler}>Generate</button> 
    </div>
  )
}

export default Tag

