import React from 'react';
import './GifList.css';
import GifCard from '../GifCard';

function GifList({ gifs }) {
  console.log("Gifs en GifList:", gifs); // <-- Agrega este log
  if (!gifs || gifs.length === 0) {
    return <p className='no-results'>No hay gifs para mostrar</p>;
  }

  return (
    <div className="gif-list">
      {gifs.map(gif => (
        <GifCard key={gif.id} gif={gif} />
      ))}
    </div>
  );
}

export default GifList;
