import React from 'react'
import { fetchPhotos } from './api/mediaApi';

const App = () => {
  const handleClick = () => {
    fetchPhotos("cat"); 
  }
  return (
    <div>
      <button onClick={handleClick}>Search</button>
    </div>
  )
}

export default App