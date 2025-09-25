import useGif from '../hooks/useGif'
import Spinner from './Spinner'
import { useState } from 'react';

const Random = () => {
  const [disabled, setDisabled] = useState(false);
  const { loading, fetchdata, gif } = useGif();

  const clickHandler = async () => {
    if (disabled) return; // ignore repeated clicks
    setDisabled(true);
    await fetchdata(); // your API call
    setTimeout(() => setDisabled(false), 2000); // 2s cooldown
  };

  return (
    <div className='w-1/3 bg-green-500 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px] min-h-[400px]'>
      <h1 className='text-xl mt-[5px] underline uppercase font-semibold'>A random gif</h1>
      {loading ? (
        <Spinner />
      ) : (
        <img src={gif} width='230' alt="" className='max-h-[250px] object-contain' />
      )}
      <button
        className='w-10/12 font-bold mb-[5px] rounded-lg opacity-60 text-lg p-1 bg-white'
        onClick={clickHandler}
        disabled={disabled}
      >
        Generate
      </button>
    </div>
  )
}

export default Random
