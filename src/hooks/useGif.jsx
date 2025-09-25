

import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API_KEY=process.env.REACT_APP_GIPHY_API_KEY

const useGif = (tag) => {
  const[gif,setgif]=useState("")
  const [loading,setloading]=useState(false)

  async function fetchdata(tag) {
  setloading(true);
  try {
    const { data } = await axios.get(
      tag
        ? `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`
        : `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    );
    setgif(data.data.images.downsized_large.url);
  } catch (error) {
    if (error.response?.status === 429) {
      alert("API rate limit exceeded! Please wait for some time before generating more GIFs.");
    } else {
      console.error("Error fetching GIF:", error);
    }
  } finally {
    setloading(false);
  }
}

useEffect(()=>{
   
  },[])

  return {gif,loading,fetchdata}

  
  
}

export default useGif

